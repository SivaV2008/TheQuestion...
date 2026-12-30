/* ---- Game 4: Letter Chase ---- */
App.games.hunt = function (root) {

  var DATA = {"rows": 4, "cols": 4, "grid": ["YTSG", "MEAO", "MBRC", "ASDE"], "targets": ["SAMMY", "ACED", "BEST", "GOAT"], "bonus": ["ACE", "ACRE", "AGO", "ARC", "ARE", "ATE", "BAG", "BAGS", "BAR", "BARE", "BARS", "BASE", "BAT", "BATS", "BEAR", "BEARD", "BEAST", "BEAT", "BET", "BETS", "BRAG", "BRED", "CAB", "CAR", "CARD", "CARE", "CARS", "CASE", "CAST", "CAT", "CATS", "COAST", "COAT", "CORD", "CORE", "COST", "CRAB", "CRATE", "CREST", "DRAB", "DRAG", "EAR", "EAST", "EAT", "EATS", "ERA", "ERASE", "GARB", "GAS", "GATE", "MEAT", "MERE", "OAR", "OAT", "RACE", "RAG", "RAT", "RATE", "RED", "REST", "ROAST", "ROSE", "SAME", "SAT", "SEA", "SEAT", "SET", "SOAR", "SORE", "STAB", "STAR", "STARE", "STEM", "TAG", "TAR", "TEA", "TEAR", "YEAR", "YEAST", "YES", "YET"]};   /* <- grid, target words and the bonus dictionary */

  var ROWS = DATA.rows, COLS = DATA.cols;
  var letters = DATA.grid.map(function (r) { return r.split(''); });
  var TARGETS = DATA.targets;
  var BONUS = {}; DATA.bonus.forEach(function (w) { BONUS[w] = 1; });

  var NOTE = {
    SAMMY: 'SAMMY. Of course it was in there.',
    ACED:  'ACED. Both of those SATs, casually.',
    BEST:  'BEST. Not up for debate.',
    GOAT:  'GOAT. You, obviously.'
  };

  root.innerHTML =
    '<div class="wrap hunt">' +
      '<div class="topbar">' +
        '<button class="back" data-back>\u2190 Board</button>' +
        '<div class="chip">Game 4 of 6</div>' +
      '</div>' +
      '<p class="eyebrow">Letter Chase</p>' +
      '<h1 class="title">Trace the words.</h1>' +
      '<p class="clue">Four of them are hiding in there. All four are about you.</p>' +
      '<div class="hud">' +
        '<div class="box"><div class="lbl">Time</div><div class="val" id="h-time">90</div></div>' +
        '<div class="box"><div class="lbl">Found</div><div class="val" id="h-count">0 / 4</div></div>' +
        '<div class="box"><div class="lbl">Score</div><div class="val" id="h-score">0</div></div>' +
      '</div>' +
      '<div class="targets" id="h-targets"></div>' +
      '<div class="boardwrap" id="h-wrap">' +
        '<svg class="trail" id="h-trail" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>' +
        '<div class="hgrid" id="h-grid"></div>' +
        '<div class="overlay-start" id="h-start">' +
          '<div>' +
            '<p class="eyebrow" style="margin-bottom:10px">90 seconds</p>' +
            '<p style="font-size:14px;color:#cfd5ef;line-height:1.6;max-width:260px;margin:0 auto 18px">' +
              'Drag across touching letters to spell a word, or tap them one at a time. ' +
              'Any direction, including diagonals. Extra real words score bonus points.</p>' +
            '<button class="btn primary" id="h-begin">Start the clock</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="current" id="h-cur"></div>' +
      '<div class="found" id="h-found"></div>' +
    '</div>';

  var hgrid = root.querySelector('#h-grid'), trail = root.querySelector('#h-trail'),
      curEl = root.querySelector('#h-cur'), foundEl = root.querySelector('#h-found'),
      timeEl = root.querySelector('#h-time'), countEl = root.querySelector('#h-count'),
      scoreEl = root.querySelector('#h-score'), tgtEl = root.querySelector('#h-targets'),
      bw = root.querySelector('#h-wrap');

  var cells = [], path = [], found = {}, gotTargets = 0, score = 0;
  var running = false, left = 90, timer = null, ended = false, dead = false;

  for (var r = 0; r < ROWS; r++) {
    for (var c = 0; c < COLS; c++) {
      var el = document.createElement('div');
      el.className = 'hcell';
      el.textContent = letters[r][c];
      el.dataset.r = r; el.dataset.c = c;
      hgrid.appendChild(el);
      cells.push(el);
    }
  }
  function at(r, c) { return cells[r * COLS + c]; }

  function paintTargets() {
    tgtEl.innerHTML = '';
    TARGETS.forEach(function (w) {
      var d = document.createElement('div');
      var got = !!found[w];
      d.className = 'tgt' + (got ? ' got' : '');
      d.textContent = got ? w : w.replace(/./g, '\u00B7');
      tgtEl.appendChild(d);
    });
  }
  paintTargets();

  function centerOf(el) {
    var b = el.getBoundingClientRect(), w = hgrid.getBoundingClientRect();
    return { x: (b.left + b.width / 2 - w.left) / w.width * 100,
             y: (b.top + b.height / 2 - w.top) / w.height * 100 };
  }
  function drawTrail(color) {
    trail.innerHTML = '';
    if (path.length < 2) return;
    var pts = path.map(function (p) { return centerOf(at(p[0], p[1])); });
    var line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    line.setAttribute('d', 'M' + pts.map(function (p) { return p.x + ' ' + p.y; }).join(' L'));
    line.setAttribute('fill', 'none');
    line.setAttribute('stroke', color || '#9b7bff');
    line.setAttribute('stroke-width', '3.2');
    line.setAttribute('stroke-linecap', 'round');
    line.setAttribute('stroke-linejoin', 'round');
    line.setAttribute('vector-effect', 'non-scaling-stroke');
    line.setAttribute('opacity', '.85');
    trail.appendChild(line);
  }

  function word() { return path.map(function (p) { return letters[p[0]][p[1]]; }).join(''); }

  function addCell(el) {
    if (!el || !el.classList.contains('hcell')) return;
    var r = +el.dataset.r, c = +el.dataset.c;
    if (path.length) {
      var last = path[path.length - 1];
      if (last[0] === r && last[1] === c) return;
      if (path.length > 1) {
        var prev = path[path.length - 2];
        if (prev[0] === r && prev[1] === c) {
          at(last[0], last[1]).classList.remove('on');
          path.pop(); curEl.textContent = word(); drawTrail(); return;
        }
      }
      for (var i = 0; i < path.length; i++) if (path[i][0] === r && path[i][1] === c) return;
      if (Math.abs(last[0] - r) > 1 || Math.abs(last[1] - c) > 1) return;
    }
    path.push([r, c]);
    el.classList.add('on');
    curEl.textContent = word();
    drawTrail();
    App.buzz(8);
  }

  function clearPath() {
    path.forEach(function (p) { at(p[0], p[1]).classList.remove('on', 'good', 'bad'); });
    path = []; trail.innerHTML = '';
    curEl.textContent = ''; curEl.className = 'current';
  }

  function pointsFor(n) { return n <= 3 ? 100 : n === 4 ? 400 : n === 5 ? 800 : n === 6 ? 1400 : 2200; }

  function endPath() {
    if (!running || !path.length) { clearPath(); return; }
    var w = word();
    var isTarget = TARGETS.indexOf(w) !== -1, isBonus = !!BONUS[w];

    if ((isTarget || isBonus) && !found[w]) {
      found[w] = true;
      var pts = pointsFor(w.length) * (isTarget ? 3 : 1);
      score += pts;
      scoreEl.textContent = score;
      curEl.className = 'current good';
      path.forEach(function (p) { at(p[0], p[1]).classList.add('good'); });
      drawTrail('#5ec98a');

      var chip = document.createElement('div');
      chip.className = 'fw';
      chip.textContent = w + ' +' + pts;
      if (isTarget) { chip.style.background = 'rgba(94,201,138,.18)'; chip.style.borderColor = 'rgba(94,201,138,.45)'; }
      foundEl.appendChild(chip);

      if (isTarget) {
        gotTargets++;
        countEl.textContent = gotTargets + ' / 4';
        paintTargets();
        App.toast(NOTE[w] || w, 2400);
        App.buzz([14, 50, 14]);
        if (gotTargets === TARGETS.length) setTimeout(function () { finish(true); }, 700);
      } else {
        App.toast(w + '  +' + pts, 1100);
      }
      setTimeout(clearPath, 420);
      return;
    }

    if (found[w]) {
      curEl.className = 'current bad';
      App.toast('Already found that one');
    } else if (w.length >= 3) {
      curEl.className = 'current bad';
      path.forEach(function (p) { at(p[0], p[1]).classList.add('bad'); });
      drawTrail('#ff5d73');
    }
    setTimeout(clearPath, 330);
  }

  /* drag across letters, or tap them one at a time */
  var down = false, dragCount = 0, tapTimer = null;
  function from(e) {
    var t = e.touches ? e.touches[0] : e;
    return document.elementFromPoint(t.clientX, t.clientY);
  }
  bw.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var el = from(e);
    down = true; dragCount = 0;
    clearTimeout(tapTimer);
    var before = path.length;
    addCell(el);
    if (path.length === before && el && el.classList.contains('hcell')) { clearPath(); addCell(el); }
    e.preventDefault();
  });
  bw.addEventListener('pointermove', function (e) {
    if (!down || !running) return;
    var before = path.length;
    addCell(from(e));
    if (path.length !== before) dragCount++;
    e.preventDefault();
  });
  function onUp() {
    if (!down) return;
    down = false;
    if (dragCount > 0) endPath();
    else { clearTimeout(tapTimer); tapTimer = setTimeout(endPath, 1100); }
  }
  function onCancel() { if (down) { down = false; clearPath(); } }
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onCancel);

  function finish(won) {
    if (ended) return;
    ended = true; running = false;
    clearInterval(timer);
    clearPath();
    var note = won
      ? 'All four, with ' + left + ' seconds spare and ' + score + ' points. Showoff.'
      : 'Time. You still walked off with ' + score + ' points and ' + gotTargets + ' of the four.';
    setTimeout(function () {
      if (dead) return;
      var html = '<div class="wrap">' +
        '<div class="topbar"><button class="back" data-back>\u2190 Board</button>' +
        '<span class="chip">Game 4 of 6</span></div>' +
        '<div class="recap hunt-recap">' +
        '<p class="eyebrow" style="text-align:center">' + score + ' points \u00B7 ' +
          gotTargets + ' of 4 found</p>' +
        '<p class="recapline"></p>' +
        '<p class="eyebrow" style="margin:22px 0 10px">The four that were hiding in there</p>' +
        '<ul class="recaplist">';
      TARGETS.forEach(function () { html += '<li><span class="ra"></span><span class="rq"></span></li>'; });
      html += '</ul><div class="btn-row" style="justify-content:center">' +
              '<button class="btn primary" id="h-done">Keep going \u2192</button></div></div></div>';
      root.innerHTML = html;
      root.querySelector('.recapline').textContent = note;
      var items = root.querySelectorAll('.recaplist li');
      TARGETS.forEach(function (w, n) {
        items[n].querySelector('.ra').textContent = w;
        items[n].querySelector('.rq').textContent = NOTE[w] || '';
      });
      root.querySelector('#h-done').addEventListener('click', function () { App.unlock('hunt', note); });
      window.scrollTo(0, 0);
    }, 600);
  }


  root.querySelector('#h-begin').addEventListener('click', function () {
    root.querySelector('#h-start').remove();
    running = true;
    timer = setInterval(function () {
      left--;
      timeEl.textContent = left;
      if (left <= 10) timeEl.classList.add('warn');
      if (left <= 0) finish(false);
    }, 1000);
  });

  return function teardown() {
    dead = true; running = false; ended = true;
    clearInterval(timer);
    clearTimeout(tapTimer);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onCancel);
  };
};
