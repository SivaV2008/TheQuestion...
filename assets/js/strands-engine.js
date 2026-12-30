/* ---- shared engine for the two traced boards ---- */
(function (global) {

  function build(cfg) {
    var rows = cfg.rows, cols = cfg.cols;
    var letters = cfg.grid.map(function (r) { return r.split(''); });
    var THEME = cfg.words.slice();
    var SPAN = cfg.spangram;
    var ALL = THEME.concat([SPAN]);
    var PATHS = cfg.paths;

    var host = cfg.mount;
    host.innerHTML =
      '<svg class="sv"></svg>' +
      '<div class="sgrid"></div>';
    var gridEl = host.querySelector('.sgrid');
    var sv = host.querySelector('.sv');
    gridEl.style.gridTemplateColumns = 'repeat(' + cols + ',1fr)';

    var cells = [];
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var el = document.createElement('div');
        el.className = 'scell';
        el.textContent = letters[r][c];
        el.dataset.r = r; el.dataset.c = c;
        gridEl.appendChild(el);
        cells.push(el);
      }
    }
    var at = function (r, c) { return cells[r * cols + c]; };

    var path = [], down = false, found = {}, misses = 0, done = false, live = null;

    /* pixel space, 1 unit = 1 css px, so the band is never squashed */
    function syncBox() {
      var w = gridEl.clientWidth, h = gridEl.clientHeight;
      if (!w || !h) return false;
      sv.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      return true;
    }
    function band() {
      var w = gridEl.clientWidth || 300;
      return Math.max(9, (w / cols) * 0.34);
    }
    function centerOf(el) {
      var b = el.getBoundingClientRect(), g = gridEl.getBoundingClientRect();
      return { x: b.left + b.width / 2 - g.left,
               y: b.top + b.height / 2 - g.top };
    }
    function polyline(pts, cls, width) {
      var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', 'M' + pts.map(function (q) { return q.x + ' ' + q.y; }).join(' L'));
      p.setAttribute('fill', 'none');
      p.setAttribute('stroke-width', width || '3');
      p.setAttribute('stroke-linecap', 'round');
      p.setAttribute('stroke-linejoin', 'round');
      p.setAttribute('class', cls);
      return p;
    }
    function drawLive() {
      if (live) { live.remove(); live = null; }
      if (path.length < 2) return;
      live = polyline(path.map(function (p) { return centerOf(at(p[0], p[1])); }), 'ln live', band() * 0.8);
      sv.appendChild(live);
    }
    function drawFound(word, cellPath, kind, animate) {
      var p = polyline(cellPath.map(function (q) { return centerOf(at(q[0], q[1])); }), 'ln ' + kind, band());
      sv.appendChild(p);
      if (animate === false) return;
      var len = p.getTotalLength ? p.getTotalLength() : 200;
      p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
      requestAnimationFrame(function () {
        p.style.transition = 'stroke-dashoffset .7s ease';
        p.style.strokeDashoffset = 0;
      });
    }

    function word() { return path.map(function (p) { return letters[p[0]][p[1]]; }).join(''); }
    function updateCur() { if (cfg.current) cfg.current.textContent = word(); }

    function add(el) {
      if (!el || !el.classList || !el.classList.contains('scell') || el.classList.contains('locked')) return;
      var r = +el.dataset.r, c = +el.dataset.c;
      if (path.length) {
        var last = path[path.length - 1];
        if (last[0] === r && last[1] === c) return;
        if (path.length > 1) {
          var prev = path[path.length - 2];
          if (prev[0] === r && prev[1] === c) {
            at(last[0], last[1]).classList.remove('on');
            path.pop(); updateCur(); drawLive(); return;
          }
        }
        for (var i = 0; i < path.length; i++) if (path[i][0] === r && path[i][1] === c) return;
        if (Math.abs(last[0] - r) > 1 || Math.abs(last[1] - c) > 1) return;
      }
      path.push([r, c]);
      el.classList.add('on');
      updateCur(); drawLive();
      App.buzz(7);
    }

    function clearPath() {
      path.forEach(function (p) { at(p[0], p[1]).classList.remove('on'); });
      path = []; if (live) { live.remove(); live = null; }
      updateCur();
    }
    function lock(cellPath, kind) {
      cellPath.forEach(function (q) {
        var el = at(q[0], q[1]);
        el.classList.remove('on');
        el.classList.add('locked', kind);
      });
    }
    function remaining() { return ALL.filter(function (w) { return !found[w]; }); }

    function accept(w) {
      found[w] = true;
      var kind = (w === SPAN) ? 'span' : 'theme';
      lock(PATHS[w], kind);
      drawFound(w, PATHS[w], kind);
      clearPath();
      if (cfg.onWord) cfg.onWord(w, kind, Object.keys(found).length, ALL.length);
      App.buzz(kind === 'span' ? [16, 60, 16, 60, 16] : [14, 50, 14]);
      if (w === SPAN && cfg.onSpangram) { done = true; cfg.onSpangram(); return; }
      if (remaining().length === 0 && cfg.onDone) { done = true; cfg.onDone(); }
    }

    function end() {
      if (done || !path.length) { clearPath(); return; }
      var w = word(), rev = w.split('').reverse().join('');
      var hit = null;
      if (ALL.indexOf(w) !== -1 && !found[w]) hit = w;
      else if (ALL.indexOf(rev) !== -1 && !found[rev]) hit = rev;

      if (hit) { accept(hit); return; }
      if (found[w] || found[rev]) { if (cfg.onMsg) cfg.onMsg('Already found.'); clearPath(); return; }

      if (w.length >= 3) {
        misses++;
        var snap = path.slice();
        snap.forEach(function (p) { at(p[0], p[1]).classList.add('miss'); });
        setTimeout(function () {
          snap.forEach(function (p) { at(p[0], p[1]).classList.remove('miss'); });
        }, 420);
        gridEl.classList.add('shake');
        setTimeout(function () { gridEl.classList.remove('shake'); }, 500);
        if (cfg.onMiss) cfg.onMiss(misses);
      }
      clearPath();
    }

    function from(e) {
      var t = e.touches ? e.touches[0] : e;
      return document.elementFromPoint(t.clientX, t.clientY);
    }

    /* drag across letters, or tap them one at a time */
    var dragCount = 0, tapTimer = null;
    function playable(el) {
      return el && el.classList && el.classList.contains('scell') && !el.classList.contains('locked');
    }
    host.addEventListener('pointerdown', function (e) {
      if (done) return;
      var el = from(e);
      down = true; dragCount = 0;
      clearTimeout(tapTimer);
      var before = path.length;
      add(el);
      if (path.length === before && playable(el)) { clearPath(); add(el); }
      e.preventDefault();
    });
    host.addEventListener('pointermove', function (e) {
      if (!down || done) return;
      var before = path.length;
      add(from(e));
      if (path.length !== before) dragCount++;
      e.preventDefault();
    });
    function onUp() {
      if (!down) return;
      down = false;
      if (dragCount > 0) end();
      else { clearTimeout(tapTimer); tapTimer = setTimeout(end, 1200); }
    }
    function onCancel() { if (down) { down = false; clearPath(); } }
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);

    function onResize() {
      syncBox();
      sv.innerHTML = ''; live = null;
      Object.keys(found).forEach(function (w) {
        drawFound(w, PATHS[w], w === SPAN ? 'span' : 'theme', false);
      });
      drawLive();
    }
    window.addEventListener('resize', onResize);

    /* the grid has no measured size until it has been laid out once */
    syncBox();
    requestAnimationFrame(function () { syncBox(); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { onResize(); });
    }

    return {
      remaining: remaining,
      found: function () { return Object.keys(found); },
      hint: function () {
        var left = remaining().filter(function (w) { return w !== SPAN; });
        if (!left.length) left = remaining();
        if (!left.length) return null;
        var w = left[0];
        PATHS[w].forEach(function (q, i) {
          var el = at(q[0], q[1]);
          setTimeout(function () {
            el.classList.add('hintglow');
            setTimeout(function () { el.classList.remove('hintglow'); }, 1900);
          }, i * 70);
        });
        return w;
      },
      destroy: function () {
        done = true;
        clearTimeout(tapTimer);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onCancel);
        window.removeEventListener('resize', onResize);
      }
    };
  }

  global.Strands = { build: build };
})(window);
