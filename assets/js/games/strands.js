/* ---- Game 5: Loose Ends ---- */
App.games.strands = function (root) {

  var D = {"theme": "The case for Samara", "rows": 9, "cols": 6, "grid": ["CIEFAB", "TDENIL", "NESAEL", "UUNGRE", "OMANTS", "RRBIAS", "NEILST", "EELPON", "GLBAPU"], "spangram": "UNDENIABLE", "words": ["UNSTOPPABLE", "BRILLIANT", "MAGNETIC", "FEARLESS", "GENEROUS"], "paths": {"UNDENIABLE": [[3, 0], [2, 0], [1, 1], [0, 2], [1, 3], [1, 4], [0, 4], [0, 5], [1, 5], [2, 4]], "UNSTOPPABLE": [[8, 5], [7, 5], [6, 4], [6, 5], [7, 4], [8, 4], [7, 3], [8, 3], [8, 2], [8, 1], [7, 0]], "BRILLIANT": [[5, 2], [5, 1], [6, 2], [7, 2], [6, 3], [5, 3], [5, 4], [4, 3], [4, 4]], "MAGNETIC": [[4, 1], [4, 2], [3, 3], [3, 2], [2, 1], [1, 0], [0, 1], [0, 0]], "FEARLESS": [[0, 3], [1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 5]], "GENEROUS": [[8, 0], [7, 1], [6, 0], [6, 1], [5, 0], [4, 0], [3, 1], [2, 2]]}};   /* <- board, theme words and their paths */

  var NOTES = {
    UNSTOPPABLE:'Unstoppable. Ask anyone who has tried to talk you out of something.',
    BRILLIANT:'Brilliant. Insufferably so.',
    MAGNETIC:'Magnetic. Rooms reorganise around you.',
    FEARLESS:'Fearless. You have never once looked nervous.',
    GENEROUS:'Generous. Even to people who do not deserve it.',
    UNDENIABLE:'UNDENIABLE. That was the whole point.'
  };

  root.innerHTML =
    '<div class="wrap puzzle">' +
      '<div class="topbar">' +
        '<button class="back" data-back>\u2190 Board</button>' +
        '<div class="chip">Game 5 of 6</div>' +
      '</div>' +
      '<p class="eyebrow">Loose Ends</p>' +
      '<h1 class="title">Six answers.</h1>' +
      '<p class="clue">Drag through touching letters, or tap them one at a time. ' +
        'One answer is longer than the rest and runs edge to edge.</p>' +
      '<div class="themecard">' +
        '<div class="lbl">Today\u2019s theme</div>' +
        '<div class="th" id="s-theme"></div>' +
      '</div>' +
      '<div class="sboard" id="s-board"></div>' +
      '<div class="scur" id="s-cur"></div>' +
      '<div class="progressline" id="s-prog">0 of 6 found</div>' +
      '<div class="wordlist" id="s-list"></div>' +
      '<div class="btn-row" style="justify-content:center">' +
        '<button class="btn ghost" id="s-hint">Nudge me</button>' +
      '</div>' +
      '<p class="hintnote">The nudge lights the letters one at a time \u2014 watch it closely and it gives you the order, not just the letters.</p>' +
    '</div>';

  root.querySelector('#s-theme').textContent = D.theme;
  var list = root.querySelector('#s-list'), prog = root.querySelector('#s-prog');
  var dead = false;

  var S = Strands.build({
    mount: root.querySelector('#s-board'),
    current: root.querySelector('#s-cur'),
    rows: D.rows, cols: D.cols, grid: D.grid,
    words: D.words, spangram: D.spangram, paths: D.paths,

    onWord: function (w, kind, n, total) {
      var chip = document.createElement('div');
      chip.className = 'wchip' + (kind === 'span' ? ' span' : '');
      chip.textContent = w;
      list.appendChild(chip);
      prog.textContent = n + ' of ' + total + ' found';
      App.toast(NOTES[w] || w, 2600);
    },
    onMiss: function (m) { if (m === 3) App.toast('Try "nudge me" if you want a push.', 2200); },
    onMsg: function (m) { App.toast(m, 1200); },
    onDone: function () {
      setTimeout(function () {
        if (dead) return;
        App.unlock('strands', 'Six for six. That is the case, and it has never once been close.');
      }, 1100);
    }
  });

  root.querySelector('#s-hint').addEventListener('click', function () {
    var w = S.hint();
    if (w) App.toast('That one is ' + w.length + ' letters.', 2000);
  });

  return function teardown() { dead = true; S.destroy(); };
};
