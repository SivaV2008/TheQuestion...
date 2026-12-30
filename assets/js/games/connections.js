/* ---- Game 2: Common Threads ---- */
App.games.connections = function (root) {

  /* <- the four groups live here */
  var GROUPS = [
    { cat:'Every place we have ever been', lvl:0,
      words:['MOVIES','PARK','LIBRARY','BLEACHERS'],
      note:'Five locations in the entire history of us. Tragic.' },
    { cat:'Four words I would use for you', lvl:1,
      words:['RELENTLESS','CHARISMATIC','LEADER','BENEVOLENT'],
      note:'Picked carefully. Ask me to defend any of them.' },
    { cat:'Only makes sense to us', lvl:2,
      words:['CONVOLUTED','MAXTON','PHONK','DUO'],
      reveal:{ DUO:'DUO (best)' },
      note:'Four words that would get us committed in front of anyone else.' },
    { cat:'MIDDLE ___', lvl:3,
      words:['FINGER','SCHOOL','NAME','GROUND'],
      reveal:{ SCHOOL:'SCHOOL (your friends)', NAME:'NAME (none)',
               GROUND:'GROUND (because we always compromise)' },
      note:'You know exactly which one of these is the real category. IJBU.' }
  ];

  root.innerHTML =
    '<div class="wrap puzzle">' +
      '<div class="topbar">' +
        '<button class="back" data-back>\u2190 Board</button>' +
        '<div class="chip">Game 2 of 6</div>' +
      '</div>' +
      '<p class="eyebrow">Groups of Four</p>' +
      '<h1 class="title">Create four groups of four.</h1>' +
      '<div id="c-solved" style="margin-top:18px"></div>' +
      '<div class="grid" id="c-grid"></div>' +
      '<div class="lives" id="c-lives"></div>' +
      '<div class="controls">' +
        '<button class="btn ghost" id="c-shuffle">Shuffle</button>' +
        '<button class="btn ghost" id="c-clear">Deselect</button>' +
        '<button class="btn primary" id="c-submit" disabled>Submit</button>' +
      '</div>' +
    '</div>';

  var solvedWrap = root.querySelector('#c-solved');
  var gridEl = root.querySelector('#c-grid');
  var livesEl = root.querySelector('#c-lives');
  var btnSubmit = root.querySelector('#c-submit');

  var pool = [], selected = [], solved = [], mistakes = 0, locked = false, dead = false;
  var MAX = 4;

  GROUPS.forEach(function (g) { g.words.forEach(function (w) { pool.push({ w: w, g: g }); }); });

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i];
      a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  shuffle(pool);

  function paintLives() {
    livesEl.innerHTML = '<span>Mistakes left</span>';
    for (var i = 0; i < MAX; i++) {
      var p = document.createElement('span');
      p.className = 'pip' + (i < mistakes ? ' gone' : '');
      livesEl.appendChild(p);
    }
  }

  function paintGrid() {
    gridEl.innerHTML = '';
    pool.forEach(function (item) {
      var el = document.createElement('div');
      el.className = 'cell' + (selected.indexOf(item) !== -1 ? ' sel' : '');
      el.textContent = item.w;
      el.addEventListener('click', function () {
        if (locked) return;
        var i = selected.indexOf(item);
        if (i !== -1) selected.splice(i, 1);
        else if (selected.length < 4) selected.push(item);
        else return;
        paintGrid();
      });
      gridEl.appendChild(el);
    });
    btnSubmit.disabled = selected.length !== 4;
  }

  function bandFor(g) {
    var b = document.createElement('div');
    b.className = 'solved c' + g.lvl;
    b.innerHTML = '<div class="cat">' + g.cat + '</div>' +
                  '<div class="mem">' + g.words.map(function(w){
                    return (g.reveal && g.reveal[w]) ? g.reveal[w] : w;
                  }).join('  \u00B7  ') + '</div>';
    return b;
  }

  function revealGroup(g, cb) {
    locked = true;
    var cells = Array.prototype.slice.call(gridEl.children)
      .filter(function (el) { return g.words.indexOf(el.textContent) !== -1; });
    cells.forEach(function (el, i) { setTimeout(function () { el.classList.add('bump'); }, i * 90); });
    setTimeout(function () {
      if (dead) return;
      pool = pool.filter(function (it) { return it.g !== g; });
      solved.push(g);
      solvedWrap.appendChild(bandFor(g));
      selected = [];
      paintGrid();
      App.toast(g.note, 3200);
      locked = false;
      if (cb) cb();
    }, 620);
  }

  function finish(won) {
    locked = true;
    setTimeout(function () {
      if (dead) return;
      App.unlock('connections', won
        ? 'All sixteen, and not one of them was random.'
        : 'The board beat you. The categories were still all about you.');
    }, 700);
  }

  function revealRest() {
    var remaining = GROUPS.filter(function (g) { return solved.indexOf(g) === -1; });
    (function step(i) {
      if (dead) return;
      if (i >= remaining.length) { finish(false); return; }
      revealGroup(remaining[i], function () { setTimeout(function () { step(i + 1); }, 420); });
    })(0);
  }

  btnSubmit.addEventListener('click', function () {
    if (locked || selected.length !== 4) return;
    var g = selected[0].g;
    var all = selected.every(function (it) { return it.g === g; });

    if (all) {
      revealGroup(g, function () { if (solved.length === 4) finish(true); });
      return;
    }

    var counts = {};
    selected.forEach(function (it) { counts[it.g.cat] = (counts[it.g.cat] || 0) + 1; });
    var best = Math.max.apply(null, Object.keys(counts).map(function (k) { return counts[k]; }));

    mistakes++;
    paintLives();
    gridEl.classList.add('shake');
    setTimeout(function () { gridEl.classList.remove('shake'); }, 560);
    App.buzz(60);
    App.toast(best === 3 ? 'One away\u2026' : 'Not these four.');

    if (mistakes >= MAX) {
      locked = true;
      setTimeout(function () {
        if (dead) return;
        App.toast('Out of mistakes. Here they are.', 2400);
        selected = [];
        paintGrid();
        setTimeout(revealRest, 900);
      }, 700);
    }
  });

  root.querySelector('#c-shuffle').addEventListener('click', function () {
    if (locked) return;
    shuffle(pool); paintGrid();
  });
  root.querySelector('#c-clear').addEventListener('click', function () {
    if (locked) return;
    selected = []; paintGrid();
  });

  paintLives();
  paintGrid();

  return function teardown() { dead = true; locked = true; };
};
