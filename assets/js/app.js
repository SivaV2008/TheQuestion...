/* ---- The Question :: shell, router and progress ----
   Progress is deliberately held in memory only. Refreshing the page starts
   the whole thing over from game one, which is why the six games are views
   in one document rather than six separate pages. */
(function (global) {

  var STAGES = [
    { id:'wordle',      n:1, name:'Five Letters',   desc:'Five letters. Six tries.',                   frag:'SAMARA' },
    { id:'connections', n:2, name:'Groups of Four', desc:'Sixteen tiles. Four groups.',                  frag:"THERE'S" },
    { id:'krillion',    n:3, name:'The Daily Dive', desc:'Seven prompts. Rarer answers sink deeper.',  frag:'SOMETHING' },
    { id:'hunt',        n:4, name:'Letter Chase',   desc:'Trace the hidden words. 90 seconds.',        frag:"I'VE BEEN" },
    { id:'strands',     n:5, name:'Loose Ends',     desc:'One theme. Six answers.',                    frag:'MEANING TO ASK PROPERLY' },
    { id:'question',    n:6, name:'The Question',   desc:'One last board.',                            frag:'???' }
  ];

  var DONE = [];          /* resets on refresh, by design */
  var seenIntro = false;
  var active = null;      /* { id, teardown } */

  var App = {
    STAGES: STAGES,
    games: {},

    isDone: function (id) { return DONE.indexOf(id) !== -1; },
    isOpen: function (id) {
      for (var i = 0; i < STAGES.length; i++) {
        if (STAGES[i].id === id) return true;
        if (DONE.indexOf(STAGES[i].id) === -1) return false;
      }
      return false;
    },
    complete: function (id) { if (DONE.indexOf(id) === -1) DONE.push(id); },
    doneCount: function () { return DONE.length; },
    reset: function () { DONE = []; seenIntro = false; App.show('intro'); },

    stage: function (id) {
      for (var i = 0; i < STAGES.length; i++) if (STAGES[i].id === id) return STAGES[i];
      return null;
    },
    next: function (id) {
      for (var i = 0; i < STAGES.length; i++) if (STAGES[i].id === id) return STAGES[i + 1] || null;
      return null;
    },
    firstUnfinished: function () {
      for (var i = 0; i < STAGES.length; i++) if (DONE.indexOf(STAGES[i].id) === -1) return STAGES[i];
      return null;
    },

    /* ---------------- router ---------------- */
    show: function (id) {
      if (App.games[id] && !App.isOpen(id)) id = 'hub';

      if (active && active.teardown) { try { active.teardown(); } catch (e) {} }
      active = null;

      var views = document.querySelectorAll('.view');
      for (var i = 0; i < views.length; i++) views[i].classList.remove('on');
      var el = document.getElementById('view-' + id);
      if (!el) return;
      el.classList.add('on');

      if (id === 'intro') seenIntro = true;
      if (id === 'hub') App.paintHub();

      if (App.games[id]) {
        el.innerHTML = '';
        var t = App.games[id](el);
        active = { id: id, teardown: typeof t === 'function' ? t : null };
      }

      var heads = el.querySelectorAll('.title, .bigtitle, .hub-head h2');
      for (var h = 0; h < heads.length; h++) App.letters(heads[h], 0.1 + h * 0.06);

      global.scrollTo(0, 0);
    },

    /* ---------------- the board ---------------- */
    paintHub: function () {
      document.getElementById('count').textContent = DONE.length + ' / 6';

      var sEl = document.getElementById('sentence');
      sEl.innerHTML = '';
      STAGES.forEach(function (s, i) {
        var d = document.createElement('div');
        var isDone = App.isDone(s.id);
        if (s.id === 'question') {
          d.className = 'frag ' + (isDone ? 'open' : 'final');
          d.textContent = isDone ? '\u2665' : '???';
        } else {
          d.className = 'frag ' + (isDone ? 'open' : 'locked');
          d.textContent = isDone ? s.frag : s.frag.replace(/[^ ]/g, '\u2022');
        }
        d.style.animationDelay = (i * 0.06) + 's';
        sEl.appendChild(d);
      });

      var wrap = document.getElementById('stages');
      wrap.innerHTML = '';
      STAGES.forEach(function (s, i) {
        var isDone = App.isDone(s.id), isOpen = App.isOpen(s.id);
        var el = document.createElement(isOpen ? 'button' : 'div');
        el.className = 'stage ' + (isDone ? 'done ' : '') + (isOpen ? 'open' : 'locked');
        el.style.animationDelay = (0.1 + i * 0.05) + 's';
        el.innerHTML =
          '<div class="num">' + (isDone ? '\u2713' : (isOpen ? s.n : '\uD83D\uDD12')) + '</div>' +
          '<div class="meta"><div class="nm">' + s.name + '</div>' +
          '<div class="ds">' + (isDone ? 'Unlocked \u201C' + s.frag + '\u201D'
               : (isOpen ? s.desc : 'Finish game ' + (s.n - 1) + ' first')) + '</div></div>' +
          '<div class="arrow">' + (isOpen ? '\u2192' : '') + '</div>';
        if (isOpen) el.addEventListener('click', function () { App.show(s.id); });
        if (s.id === 'question' && isOpen && !isDone) {
          el.style.borderColor = 'rgba(255,93,115,.5)';
          el.style.animation = 'riseIn .5s both, pulseGlow 2.2s 1s infinite';
          el.querySelector('.ds').textContent = 'Everything has been leading here.';
        }
        wrap.appendChild(el);
      });
    },

    /* ---------------- shared bits ---------------- */
    toast: function (msg, ms) {
      var t = document.querySelector('.toast');
      if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
      t.textContent = msg;
      t.classList.add('show');
      clearTimeout(t._h);
      t._h = setTimeout(function () { t.classList.remove('show'); }, ms || 1900);
    },

    /* split a heading into letters so it can type itself in */
    letters: function (el, base) {
      if (!el || el.dataset.lt) return;
      var txt = el.textContent;
      if (!txt) return;
      el.dataset.lt = '1';
      el.textContent = '';
      var b = base || 0;
      txt.split('').forEach(function (ch, i) {
        var sp = document.createElement('span');
        sp.className = 'lt';
        sp.textContent = ch;
        sp.style.animationDelay = (b + i * 0.032).toFixed(3) + 's';
        el.appendChild(sp);
      });
    },

    buzz: function (pattern) {
      if (navigator.vibrate) { try { navigator.vibrate(pattern); } catch (e) {} }
    },

    /* the moment after each game: reveal the word, offer the next door */
    unlock: function (id, note) {
      App.complete(id);
      var s = App.stage(id), nx = App.next(id);
      var veil = document.createElement('div');
      veil.className = 'veil';
      veil.innerHTML =
        '<div class="card">' +
          '<div class="label">Word ' + s.n + ' of 5 unlocked</div>' +
          '<div class="word">' + s.frag + '</div>' +
          (note ? '<p class="note">' + note + '</p>' : '') +
          '<div class="btn-row" style="justify-content:center">' +
            '<button class="btn primary" data-go="hub">Back to the board</button>' +
            (nx ? '<button class="btn ghost" data-go="' + nx.id + '">Next: ' + nx.name + '</button>' : '') +
          '</div>' +
        '</div>';
      document.body.appendChild(veil);
      requestAnimationFrame(function () { veil.classList.add('show'); });
      App.buzz([18, 60, 18]);

      veil.addEventListener('click', function (e) {
        var b = e.target.closest('[data-go]');
        if (!b) return;
        veil.remove();
        App.show(b.getAttribute('data-go'));
      });
    }
  };

  /* ---------------- boot ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('begin').addEventListener('click', function () {
      var s = App.firstUnfinished();
      App.show(s ? s.id : 'hub');
    });
    document.getElementById('howAgain').addEventListener('click', function () { App.show('intro'); });

    /* back to the board from inside a game */
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-back]');
      if (b) { e.preventDefault(); App.show('hub'); }
    });

    /* hidden reset: tap the title chip five times quickly */
    var taps = 0, timer = null;
    document.getElementById('titleTap').addEventListener('click', function () {
      taps++;
      clearTimeout(timer);
      timer = setTimeout(function () { taps = 0; }, 900);
      if (taps >= 5) { taps = 0; App.reset(); }
    });

    App.show('intro');
  });

  global.App = App;
})(window);
