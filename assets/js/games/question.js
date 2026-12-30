/* ---- Game 6: The Question ---- */
App.games.question = function (root) {

  var D = {"theme": "The only question that matters", "rows": 9, "cols": 6, "grid": ["YREVFR", "MGLREO", "EYILLF", "OBAWIR", "UPSLIA", "LAWERE", "ETRANA", "OGEYDM", "ETHSSA"], "spangram": "WILLYOUBEMYGIRLFRIEND", "words": ["TOGETHER", "FOREVER", "SAMARA", "PLEASE", "ALWAYS"], "paths": {"WILLYOUBEMYGIRLFRIEND": [[3, 3], [3, 4], [2, 3], [1, 2], [2, 1], [3, 0], [4, 0], [3, 1], [2, 0], [1, 0], [0, 0], [1, 1], [2, 2], [1, 3], [2, 4], [2, 5], [3, 5], [4, 4], [5, 5], [6, 4], [7, 4]], "TOGETHER": [[6, 1], [7, 0], [7, 1], [8, 0], [8, 1], [8, 2], [7, 2], [6, 2]], "FOREVER": [[0, 4], [1, 5], [0, 5], [1, 4], [0, 3], [0, 2], [0, 1]], "SAMARA": [[8, 4], [8, 5], [7, 5], [6, 5], [5, 4], [4, 5]], "PLEASE": [[4, 1], [5, 0], [6, 0], [5, 1], [4, 2], [5, 3]], "ALWAYS": [[3, 2], [4, 3], [5, 2], [6, 3], [7, 3], [8, 3]]}};   /* <- board, theme words and their paths */

  var NOTES = {
    SAMARA:'Your name, obviously. It was always going to be in here.',
    ALWAYS:'Always.',
    FOREVER:'Forever. No notes.',
    TOGETHER:'Together. Best duo in the world, remember.',
    PLEASE:'Please. Genuinely, please.'
  };

  root.innerHTML =
    '<div class="wrap" id="q-play">' +
      '<div class="topbar">' +
        '<button class="back" data-back>\u2190 Board</button>' +
        '<div class="chip" style="border-color:rgba(255,93,115,.45);color:var(--rose)">Game 6 of 6</div>' +
      '</div>' +
      '<div class="sentence-sofar">' +
        '<span>SAMARA</span><span>THERE\u2019S</span><span>SOMETHING</span>' +
        '<span>I\u2019VE BEEN</span><span>MEANING TO ASK</span><span class="last">???</span>' +
      '</div>' +
      '<p class="eyebrow" style="color:var(--rose)">The Question</p>' +
      '<h1 class="title">Last board.</h1>' +
      '<p class="clue">Five answers, and one long one that runs the whole width of the grid. ' +
        'Find that one and you have the rest of the sentence.</p>' +
      '<div class="themecard">' +
        '<div class="lbl">Today\u2019s theme</div>' +
        '<div class="th" id="q-theme"></div>' +
      '</div>' +
      '<div class="sboard" id="q-board"></div>' +
      '<div class="scur" id="q-cur"></div>' +
      '<div class="progressline" id="q-prog">0 of 6 found</div>' +
      '<div class="wordlist" id="q-list"></div>' +
      '<div class="btn-row" style="justify-content:center">' +
        '<button class="btn ghost" id="q-hint">Nudge me</button>' +
      '</div>' +
    '</div>' +
    '<div id="reveal"><div class="rinner" id="q-inner">' +
      '<h1 class="qline" id="q-line"></h1>' +
      '<p class="rsub">Five games of your own jokes, your own places, your own name. ' +
        'This was always where it was going.</p>' +
      '<div class="answers">' +
        '<button id="yes">YES</button>' +
        '<button id="maybe">Can I think about it?</button>' +
      '</div>' +
    '</div></div>';

  root.querySelector('#q-theme').textContent = D.theme;
  var list = root.querySelector('#q-list'), prog = root.querySelector('#q-prog');
  var reveal = root.querySelector('#reveal');
  var maybe = root.querySelector('#maybe');
  var dead = false;

  var S = Strands.build({
    mount: root.querySelector('#q-board'),
    current: root.querySelector('#q-cur'),
    rows: D.rows, cols: D.cols, grid: D.grid,
    words: D.words, spangram: D.spangram, paths: D.paths,

    onWord: function (w, kind, n, total) {
      if (kind === 'span') return;
      var chip = document.createElement('div');
      chip.className = 'wchip';
      chip.textContent = w;
      list.appendChild(chip);
      prog.textContent = n + ' of ' + total + ' found';
      App.toast(NOTES[w] || w, 2400);
    },
    onMiss: function (m) { if (m === 4) App.toast('The long one touches both edges.', 2400); },
    onMsg: function (m) { App.toast(m, 1200); },
    onSpangram: function () { setTimeout(openReveal, 1150); }
  });

  root.querySelector('#q-hint').addEventListener('click', function () {
    var w = S.hint();
    if (w) App.toast('That one is ' + w.length + ' letters.', 2000);
  });

  /* ---------------- the reveal ---------------- */
  function openReveal() {
    if (dead) return;
    App.complete('question');
    var words = ['Will', 'you', 'be', 'my', 'girlfriend?'];
    var q = root.querySelector('#q-line');
    q.innerHTML = '';
    words.forEach(function (w, i) {
      var s = document.createElement('span');
      s.textContent = w;
      if (i >= 3) s.className = 'hot';
      s.style.animationDelay = (0.35 + i * 0.26) + 's';
      q.appendChild(s);
    });
    reveal.classList.add('on');
    root.querySelector('#q-play').style.display = 'none';
    window.scrollTo(0, 0);
    rain(16, 3200);
    App.buzz([20, 70, 20, 70, 30]);
  }

  function rain(n, life) {
    var glyphs = ['\u2665', '\u2661', '\u2764'];
    for (var i = 0; i < n; i++) {
      (function (i) {
        setTimeout(function () {
          if (dead) return;
          var h = document.createElement('div');
          h.className = 'heart';
          h.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
          h.style.left = (Math.random() * 96) + 'vw';
          h.style.fontSize = (13 + Math.random() * 22) + 'px';
          h.style.color = ['#ff5d73', '#ffc46b', '#ff8a5c', '#ff9fb0'][Math.floor(Math.random() * 4)];
          h.style.animationDuration = (3.4 + Math.random() * 2.6) + 's';
          reveal.appendChild(h);
          setTimeout(function () { h.remove(); }, 6400);
        }, i * (life / n));
      })(i);
    }
  }

  /* ---- the button that will not be caught, at first ---- */
  var dodges = 0, MAXD = 5, caught = false, lastDodge = 0;
  var TAUNT = ['Nope.', 'It moved. Weird.', 'Try again.', 'This button is unwell.', 'Fine. One honest click.'];

  function dodge(e) {
    if (caught || dodges >= MAXD) return false;
    var now = Date.now();
    /* pointerenter and pointerdown both fire for one touch — only dodge once */
    if (now - lastDodge < 260) { if (e) e.preventDefault(); return true; }
    lastDodge = now;
    if (e) { e.preventDefault(); e.stopPropagation(); }

    /* it starts inside an animated box, which would anchor position:fixed to
       that box instead of the screen — so move it to the body on first run */
    if (maybe.parentNode !== document.body) {
      var r = maybe.getBoundingClientRect();
      document.body.appendChild(maybe);
      maybe.classList.add('loose');
      maybe.style.left = r.left + 'px';
      maybe.style.top = r.top + 'px';
    }

    var w = maybe.offsetWidth || 170, h = maybe.offsetHeight || 42, pad = 12;
    var maxX = Math.max(pad, window.innerWidth - w - pad);
    var maxY = Math.max(pad, window.innerHeight - h - pad);
    var x, y, tries = 0;
    var yb = root.querySelector('#yes').getBoundingClientRect();
    do {
      x = pad + Math.random() * (maxX - pad);
      y = pad + Math.random() * (maxY - pad);
      tries++;
    } while (tries < 30 && x < yb.right + 12 && x + w > yb.left - 12 &&
                           y < yb.bottom + 12 && y + h > yb.top - 12);

    x = Math.min(Math.max(pad, x), maxX);
    y = Math.min(Math.max(pad, y), maxY);
    maybe.style.left = x + 'px';
    maybe.style.top = y + 'px';

    dodges++;
    maybe.textContent = TAUNT[Math.min(dodges, TAUNT.length) - 1];
    if (dodges >= MAXD) { caught = true; maybe.textContent = 'Can I think about it?'; }
    App.buzz(10);
    return true;
  }

  function onResize() {
    if (maybe.parentNode !== document.body) return;
    var w = maybe.offsetWidth, h = maybe.offsetHeight, pad = 12;
    maybe.style.left = Math.min(parseFloat(maybe.style.left) || pad, Math.max(pad, window.innerWidth - w - pad)) + 'px';
    maybe.style.top = Math.min(parseFloat(maybe.style.top) || pad, Math.max(pad, window.innerHeight - h - pad)) + 'px';
  }
  window.addEventListener('resize', onResize);

  maybe.addEventListener('pointerenter', function (e) { dodge(e); });
  maybe.addEventListener('pointerdown', function (e) { dodge(e); });
  maybe.addEventListener('touchstart', function (e) { if (dodge(e)) e.preventDefault(); }, { passive: false });
  maybe.addEventListener('click', function (e) {
    if (!caught) { dodge(e); return; }
    softLanding();
  });

  function softLanding() {
    rain(10, 1200);
    if (maybe.parentNode === document.body) maybe.remove();
    root.querySelector('#q-inner').innerHTML =
      '<div class="final">' +
        '<h2>Take all the time you want.</h2>' +
        '<p>Genuinely. No timer on this one, no mistakes counter, nothing runs out.' +
        ' I am not going anywhere and neither is the question.</p>' +
        '<div class="btn-row" style="justify-content:center;margin-top:26px">' +
          '<button class="btn primary" id="yes2">\u2026okay, yes</button>' +
        '</div>' +
        '<div class="sig">The best duo in the world</div>' +
      '</div>';
    root.querySelector('#yes2').addEventListener('click', said);
  }

  function said() {
    rain(60, 2600);
    setTimeout(function () { rain(40, 2600); }, 1400);
    if (maybe.parentNode === document.body) maybe.remove();
    root.querySelector('#q-inner').innerHTML =
      '<div class="final">' +
        '<h2>YES.</h2>' +
        '<p>Six games and you did not miss a single reference, because every answer in there' +
        ' was yours to begin with.</p>' +
        '<p style="margin-top:14px">Now come tell me in person. I will act surprised.</p>' +
        '<div class="sig">Samara &amp; Siva \u00B7 best duo in the world</div>' +
      '</div>';
    App.buzz([25, 80, 25, 80, 25, 80, 60]);
  }

  root.querySelector('#yes').addEventListener('click', said);

  return function teardown() {
    dead = true;
    S.destroy();
    window.removeEventListener('resize', onResize);
    if (maybe.parentNode === document.body) maybe.remove();
  };
};
