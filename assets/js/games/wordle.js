/* ---- Game 1: First Word ---- */
App.games.wordle = function (root) {

  var ANSWER = 'SAMMY';          /* <- the answer lives here */
  var ROWS = 6, COLS = 5;

  root.innerHTML =
    '<div class="wrap">' +
      '<div class="topbar">' +
        '<button class="back" data-back>\u2190 Board</button>' +
        '<div class="chip">Game 1 of 6</div>' +
      '</div>' +
      '<p class="eyebrow">First Word</p>' +
      '<h1 class="title">Five letters.</h1>' +
      '<p class="clue">Something I call you that nobody else gets to.</p>' +
      '<div class="board" id="w-board"></div>' +
      '<p class="hint" id="w-hint"></p>' +
      '<div class="kb" id="w-kb"></div>' +
    '</div>';

  var row = 0, col = 0, over = false, grid = [];
  var board = root.querySelector('#w-board');
  var hintEl = root.querySelector('#w-hint');

  for (var r = 0; r < ROWS; r++) {
    var rowEl = document.createElement('div');
    rowEl.className = 'row';
    var cells = [];
    for (var c = 0; c < COLS; c++) {
      var t = document.createElement('div');
      t.className = 'tile';
      rowEl.appendChild(t);
      cells.push(t);
    }
    board.appendChild(rowEl);
    grid.push(cells);
  }

  var LAYOUT = ['QWERTYUIOP', 'ASDFGHJKL', '\u21B5ZXCVBNM\u232B'];
  var keyEls = {};
  var kb = root.querySelector('#w-kb');
  LAYOUT.forEach(function (line) {
    var rowEl = document.createElement('div');
    rowEl.className = 'kbrow';
    line.split('').forEach(function (ch) {
      var k = document.createElement('div');
      k.className = 'key' + (ch === '\u21B5' || ch === '\u232B' ? ' wide' : '');
      k.textContent = ch === '\u21B5' ? 'ENTER' : ch;
      k.addEventListener('click', function () {
        if (ch === '\u21B5') submit(); else if (ch === '\u232B') back(); else put(ch);
      });
      rowEl.appendChild(k);
      if (ch !== '\u21B5' && ch !== '\u232B') keyEls[ch] = k;
    });
    kb.appendChild(rowEl);
  });

  function put(ch) {
    if (over || col >= COLS) return;
    var t = grid[row][col];
    t.textContent = ch;
    t.classList.add('filled');
    col++;
  }
  function back() {
    if (over || col === 0) return;
    col--;
    grid[row][col].textContent = '';
    grid[row][col].classList.remove('filled');
  }

  function score(guess) {
    var res = new Array(COLS).fill('x'), pool = {}, i, j;
    for (i = 0; i < COLS; i++) {
      if (guess[i] === ANSWER[i]) res[i] = 'g';
      else pool[ANSWER[i]] = (pool[ANSWER[i]] || 0) + 1;
    }
    for (j = 0; j < COLS; j++) {
      if (res[j] === 'g') continue;
      if (pool[guess[j]]) { res[j] = 'y'; pool[guess[j]]--; }
    }
    return res;
  }

  function submit() {
    if (over) return;
    if (col < COLS) {
      board.children[row].classList.add('shake');
      setTimeout(function () { board.children[row].classList.remove('shake'); }, 560);
      App.toast('Needs all five letters');
      return;
    }
    var guess = grid[row].map(function (t) { return t.textContent; }).join('');
    var res = score(guess);
    var rowRef = row, wasWin = (guess === ANSWER);

    grid[rowRef].forEach(function (t, i) {
      setTimeout(function () {
        t.classList.add('flip');
        setTimeout(function () {
          t.classList.add(res[i]);
          var k = keyEls[guess[i]];
          if (k) {
            var rank = { x: 0, y: 1, g: 2 };
            var cur = k.classList.contains('g') ? 'g' : k.classList.contains('y') ? 'y'
                    : k.classList.contains('x') ? 'x' : null;
            if (!cur || rank[res[i]] > rank[cur]) {
              k.classList.remove('g', 'y', 'x');
              k.classList.add(res[i]);
            }
          }
        }, 290);
      }, i * 170);
    });

    var settle = COLS * 170 + 620;
    row++; col = 0;

    if (wasWin) {
      over = true;
      setTimeout(function () {
        grid[rowRef].forEach(function (t, i) {
          setTimeout(function () { t.classList.add('win'); }, i * 90);
        });
      }, settle);
      setTimeout(function () {
        App.unlock('wordle', 'That is the only name in the puzzle that matters. Five more games to go.');
      }, settle + 900);
      return;
    }

    if (row >= ROWS) {
      over = true;
      setTimeout(function () {
        hintEl.innerHTML = 'It was <b>SAMMY</b>. Obviously.';
        App.unlock('wordle', 'Close enough. It was always going to be your name.');
      }, settle);
      return;
    }

    if (row === 2) setTimeout(function () { hintEl.textContent = 'Hint: it starts with the same letter you do.'; }, settle);
    if (row === 4) setTimeout(function () { hintEl.textContent = 'Hint: it is literally what I call you.'; }, settle);
  }

  function onKey(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Enter') { e.preventDefault(); submit(); }
    else if (e.key === 'Backspace') { e.preventDefault(); back(); }
    else if (/^[a-zA-Z]$/.test(e.key)) put(e.key.toUpperCase());
  }
  document.addEventListener('keydown', onKey);

  return function teardown() {
    document.removeEventListener('keydown', onKey);
    over = true;
  };
};
