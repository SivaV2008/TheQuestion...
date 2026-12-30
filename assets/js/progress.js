/* ---- The Question :: shared progress + unlock flow ---- */
(function (global) {
  var KEY = 'thequestion.progress.v1';

  var STAGES = [
    { id:'wordle',      n:1, name:'First Word',    desc:'Five letters. Six tries.',            file:'wordle.html',      frag:'SAMARA' },
    { id:'connections', n:2, name:'Common Threads',desc:'Find four groups of four.',           file:'connections.html', frag:"THERE'S" },
    { id:'krillion',    n:3, name:'The Daily Dive',desc:'Seven prompts. Rarer answers sink deeper.', file:'krillion.html', frag:'SOMETHING' },
    { id:'hunt',        n:4, name:'Letter Chase',  desc:'Trace the hidden words. 90 seconds.', file:'hunt.html',        frag:"I'VE BEEN" },
    { id:'strands',     n:5, name:'Loose Ends',    desc:'One theme. Six answers.',             file:'strands.html',     frag:'MEANING TO ASK' },
    { id:'question',    n:6, name:'The Question',  desc:'One last board.',                     file:'question.html',    frag:'???' }
  ];

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return { done: [] };
      var o = JSON.parse(raw);
      return { done: Array.isArray(o.done) ? o.done : [] };
    } catch (e) { return { done: [] }; }
  }
  function write(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }

  var TQ = {
    STAGES: STAGES,
    state: read,
    isDone: function (id) { return read().done.indexOf(id) !== -1; },
    /* a stage is playable once every earlier stage is done */
    isOpen: function (id) {
      var st = read(), i = 0;
      for (; i < STAGES.length; i++) {
        if (STAGES[i].id === id) return true;
        if (st.done.indexOf(STAGES[i].id) === -1) return false;
      }
      return false;
    },
    complete: function (id) {
      var st = read();
      if (st.done.indexOf(id) === -1) { st.done.push(id); write(st); }
    },
    reset: function () { write({ done: [] }); },
    stage: function (id) {
      for (var i = 0; i < STAGES.length; i++) if (STAGES[i].id === id) return STAGES[i];
      return null;
    },
    next: function (id) {
      for (var i = 0; i < STAGES.length; i++) if (STAGES[i].id === id) return STAGES[i + 1] || null;
      return null;
    },

    /* guard: bounce back to the hub if she skipped ahead by URL */
    guard: function (id) {
      if (!TQ.isOpen(id)) { location.replace('../index.html'); return false; }
      return true;
    },

    toast: function (msg, ms) {
      var t = document.querySelector('.toast');
      if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
      t.textContent = msg;
      t.classList.add('show');
      clearTimeout(t._h);
      t._h = setTimeout(function () { t.classList.remove('show'); }, ms || 1900);
    },

    /* the big moment after each game: reveal the fragment, offer the next door */
    unlock: function (id, note) {
      TQ.complete(id);
      var s = TQ.stage(id), nx = TQ.next(id);
      var veil = document.createElement('div');
      veil.className = 'veil';
      veil.innerHTML =
        '<div class="card">' +
          '<div class="label">Word ' + s.n + ' of 5 unlocked</div>' +
          '<div class="word">' + s.frag + '</div>' +
          '<p class="note">' + (note || '') + '</p>' +
          '<div class="btn-row" style="justify-content:center">' +
            '<a class="btn primary" href="../index.html">' +
              (nx ? 'Back to the board' : 'Back to the board') + '</a>' +
            (nx ? '<a class="btn ghost" href="' + nx.file + '">Next: ' + nx.name + '</a>' : '') +
          '</div>' +
        '</div>';
      document.body.appendChild(veil);
      requestAnimationFrame(function () { veil.classList.add('show'); });
      if (navigator.vibrate) { try { navigator.vibrate([18, 60, 18]); } catch (e) {} }
    }
  };

  /* hidden reset for Siva: tap the page title 5 times fast */
  TQ.secretReset = function (el) {
    var taps = 0, timer = null;
    if (!el) return;
    el.addEventListener('click', function () {
      taps++;
      clearTimeout(timer);
      timer = setTimeout(function () { taps = 0; }, 900);
      if (taps >= 5) {
        taps = 0;
        if (confirm('Reset all progress?')) { TQ.reset(); location.reload(); }
      }
    });
  };

  global.TQ = TQ;
})(window);
