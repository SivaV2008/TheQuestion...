/* ---- Game 3: The Daily Dive ---- */
App.games.krillion = function (root) {

  /* <- prompts live here. k = accepted answers, d = depth 1-3, m = the reply */
  /* k = accepted answers, d = depth 1-3, m = the reply.
     best = the answer revealed at the end. Lists are deliberately wide:
     almost anything sensible scores, the inside jokes hit the trench. */
  var PROMPTS = [
    { q:'Name something Samara is flatly better at than me.',
      best:'Fortnite. Obviously Fortnite.',
      a:[ {k:['fortnite','fortnight','fort nite','aim','building','clutch','clutching','gaming','games','video games','shooting'],d:3,
            m:'The deepest answer available. You have the clips. I have excuses.'},
          {k:['everything','all of it','most things','anything','literally everything'],d:3,
            m:'Rude. Accurate. Straight to the bottom.'},
          {k:['arguing','argue','debating','debate','winning arguments','yapping','talking'],d:2,
            m:'You have never once conceded. Not once.'},
          {k:['school','grades','studying','study','sat','tests','test','academics','exams','homework'],d:2,
            m:'Obviously.'},
          {k:['leading','leadership','leader','organizing','planning','running things'],d:2,
            m:'Certified.'},
          {k:['singing','dancing','memory','roasting','cooking','driving','sleeping','math','reading','writing'],d:2,
            m:'I will allow it. You are better at that too.'} ] },

    { q:'Name a word that has been used far too seriously between us.',
      best:'Convoluted.',
      a:[ {k:['convoluted','convulated','convaluted'],d:3,
            m:'CONVOLUTED. There it is. Instantly the trench.'},
          {k:['big words','vocabulary','sat words','fancy words','complicated','confusing','random words'],d:2,
            m:'Right family. One word in particular.'} ] },

    { q:'Name a fictional man you would leave me for, no hesitation.',
      best:'James, from Maxton Hall.',
      a:[ {k:['james','beaufort','james beaufort','maxton','maxton hall','maxon'],d:3,
            m:'James. From Maxton Hall. I am right here.'},
          {k:['book boyfriend','fictional guy','a character','someone fictional','an actor','actor'],d:2,
            m:'Be braver. You know his name.'} ] },

    { q:'Name the best genre of music (for you).',
      best:'Mongolian phonk. No notes.',
      a:[ {k:['mongolian phonk','mongolian','phonk','throat singing'],d:3,
            m:'Mongolian phonk. Full trench. No notes.'},
          {k:['rap','hip hop','hiphop','drill','trap','r&b','rnb','r and b','pop','kpop','k pop','edm',
              'house','techno','afrobeats','afrobeat','country','rock','indie','classical','jazz','lofi',
              'lo fi','bollywood','desi','punjabi','tamil','telugu','hindi','sad songs','slowed','reverb',
              'metal','alt','alternative','soul','funk','disco','reggaeton','amapiano'],d:2,
            m:'Respectable. There is a stranger answer and you know it.'} ] },

    { q:'Name something you have tried to make me do on camera.',
      best:'The Brazilian TikTok dance.',
      a:[ {k:['brazilian tiktok dance','brazilian dance','brazilian','tiktok dance','tik tok dance','brazil'],d:3,
            m:'The Brazilian TikTok dance. I will never recover.'},
          {k:['dance','dancing','trend','tiktok','tik tok','reel','reels','video','pose','lip sync',
              'challenge','edit','photo','picture','selfie'],d:2,
            m:'Close. Be more specific. You know the one.'} ] },

    { q:'Name the one category where I am objectively superior.',
      best:'Biceps. Settled forever.',
      a:[ {k:['biceps','bicep','arms','arm','muscles','muscle','gym','lifting','strength','buff','strong'],d:3,
            m:'Biceps. Finally. Settled forever, in writing.'},
          {k:['height','tall','driving','eating','sleeping','nothing','none','not much'],d:2,
            m:'Generous of you. There is a specific word though.'} ] },

    { q:'Name what the two of us are, factually, the best in the world at.',
      best:'Being a duo. Undisputed.',
      a:[ {k:['duo','best duo','being a duo','best duo in the world','partners','team','teamwork'],d:3,
            m:'Best duo in the world. Factual. Undisputed.'},
          {k:['us','chaos','friends','talking','arguing','laughing','hanging out','everything','yapping'],d:2,
            m:'Right idea. There is one word for it.'} ] }
  ];

  var EGG = ['middle finger','ijbu','the finger'];
  var ZONES = [
    { min:0, name:'Surface' }, { min:5, name:'Shallows' }, { min:9, name:'Twilight' },
    { min:13, name:'Midnight' }, { min:17, name:'Abyss' }, { min:20, name:'The Trench' }
  ];

  root.innerHTML =
    '<div class="wrap">' +
      '<div class="topbar">' +
        '<button class="back" data-back>\u2190 Board</button>' +
        '<div class="chip">Game 3 of 6</div>' +
      '</div>' +
      '<p class="eyebrow" style="color:#5fb6dd">The Daily Dive</p>' +
      '<h1 class="title">Seven prompts.</h1>' +
      '<p class="clue">Obvious answers float. The ones only you would say sink you deeper.</p>' +
      '<div class="dive">' +
        '<div>' +
          '<div class="column" id="k-column">' +
            '<div class="sub" id="k-sub" style="top:8%">' +
              '<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">' +
                '<ellipse cx="15" cy="17" rx="11" ry="6.4" fill="#7fe3ff"/>' +
                '<ellipse cx="15" cy="17" rx="11" ry="6.4" fill="none" stroke="#d9f6ff" stroke-width="1"/>' +
                '<circle cx="12" cy="17" r="2.4" fill="#06243c"/>' +
                '<path d="M13 11.2 h4 v-3 h-4 z" fill="#7fe3ff" stroke="#d9f6ff" stroke-width="1"/>' +
                '<path d="M26 17 l5 -3.6 v7.2 z" fill="#4fc4e8"/>' +
              '</svg>' +
            '</div>' +
          '</div>' +
          '<div class="depthbox">' +
            '<div class="depthnum" id="k-depth">0m</div>' +
            '<div class="zonename" id="k-zone">Surface</div>' +
          '</div>' +
        '</div>' +
        '<div class="card-q">' +
          '<div class="qnum" id="k-num">Prompt 1 / 7</div>' +
          '<div class="qtext" id="k-q"></div>' +
          '<input type="text" id="k-ans" autocomplete="off" autocapitalize="off" autocorrect="off" ' +
                 'spellcheck="false" placeholder="type an answer\u2026">' +
          '<p class="fb" id="k-fb"></p>' +
          '<div class="btn-row" style="margin-top:4px">' +
            '<button class="btn primary" id="k-go" style="flex:1">Dive</button>' +
            '<button class="btn ghost" id="k-skip" style="display:none">Give up on this one</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="log" id="k-log"></div>' +
    '</div>';

  var i = 0, points = 0, tries = 0, busy = false, dead = false;
  var num = root.querySelector('#k-num'), qtext = root.querySelector('#k-q'),
      ans = root.querySelector('#k-ans'), fb = root.querySelector('#k-fb'),
      go = root.querySelector('#k-go'), skip = root.querySelector('#k-skip'),
      sub = root.querySelector('#k-sub'), log = root.querySelector('#k-log'),
      column = root.querySelector('#k-column');

  for (var z = 1; z < 6; z++) {
    var l = document.createElement('div');
    l.className = 'zoneline';
    l.style.top = (z * 16.5) + '%';
    column.appendChild(l);
  }

  function norm(s) {
    return (s || '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function match(input) {
    var n = norm(input);
    if (!n) return null;
    var best = null;
    PROMPTS[i].a.forEach(function (opt) {
      opt.k.forEach(function (k) {
        if (n === k || n.indexOf(k) !== -1 || (k.length > 5 && k.indexOf(n) !== -1 && n.length > 4)) {
          if (!best || opt.d > best.d) best = opt;
        }
      });
    });
    return best;
  }
  function zoneName(p) {
    var nm = ZONES[0].name;
    ZONES.forEach(function (z) { if (p >= z.min) nm = z.name; });
    return nm;
  }

  function bubbles(n) {
    for (var b = 0; b < n; b++) {
      (function (b) {
        setTimeout(function () {
          if (dead) return;
          var el = document.createElement('div');
          var size = 3 + Math.random() * 6;
          el.className = 'bubble';
          el.style.width = el.style.height = size + 'px';
          el.style.left = (18 + Math.random() * 64) + '%';
          el.style.top = (parseFloat(sub.style.top) + 3) + '%';
          el.style.animationDuration = (1.4 + Math.random() * 1.4) + 's';
          column.appendChild(el);
          setTimeout(function () { el.remove(); }, 3000);
        }, b * 110);
      })(b);
    }
  }

  function render() {
    num.textContent = 'Prompt ' + (i + 1) + ' / 7';
    qtext.textContent = PROMPTS[i].q;
    qtext.classList.remove('swap');
    void qtext.offsetWidth;
    qtext.classList.add('swap');
    ans.value = '';
    fb.textContent = '';
    fb.classList.remove('deep');
    tries = 0;
    skip.style.display = 'none';
    go.textContent = 'Dive';
    try { ans.focus({ preventScroll: true }); } catch (e) {}
  }

  function updateDepth() {
    var pct = 8 + Math.min(points, 21) / 21 * 84;
    sub.style.top = pct + '%';
    root.querySelector('#k-zone').textContent = zoneName(points);
    var target = Math.round(points * 254);
    var el = root.querySelector('#k-depth');
    var from = parseInt(el.textContent, 10) || 0;
    var t0 = performance.now();
    (function tick(now) {
      if (dead) return;
      var k = Math.min(1, (now - t0) / 800);
      el.textContent = Math.round(from + (target - from) * k) + 'm';
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
    bubbles(5);
  }

  function logRow(text, d) {
    var r = document.createElement('div');
    r.className = 'logrow' + (d >= 3 ? ' deep' : '');
    r.innerHTML = '<span class="a"></span><span class="d">' + (d * 254) + 'm</span>';
    r.querySelector('.a').textContent = text;
    log.appendChild(r);
  }

  function advance(answerText, d, msg) {
    busy = true;
    points += d;
    updateDepth();
    logRow(answerText || '(let it go)', d);
    fb.innerHTML = msg;
    fb.classList.toggle('deep', d >= 3);
    go.textContent = (i === PROMPTS.length - 1) ? 'Surface' : 'Next prompt \u2192';
    skip.style.display = 'none';
    if (d >= 3) App.buzz([12, 40, 12]);

    go.onclick = function () {
      i++;
      busy = false;
      go.onclick = submit;
      if (i >= PROMPTS.length) finish(); else render();
    };
  }

  function submit() {
    if (busy || dead) return;
    var raw = ans.value.trim();
    if (!raw) { ans.focus(); return; }

    if (EGG.indexOf(norm(raw)) !== -1) {
      App.toast('IJBU. +1 depth for sheer commitment.', 2600);
      points += 1; updateDepth();
      fb.innerHTML = '<b>Not the prompt.</b> Still accepting it. You know why.';
      ans.value = '';
      return;
    }

    var hit = match(raw);
    if (hit) { advance(raw, hit.d, hit.m); return; }

    tries++;
    if (tries >= 2) {
      /* never let her get stuck: the second answer always counts for something */
      advance(raw, 1, 'Not the one I had in mind, but the ocean takes it.');
      return;
    }
    bubbles(3);
    var card = root.querySelector('.card-q');
    card.classList.add('shake');
    setTimeout(function () { card.classList.remove('shake'); }, 560);
    fb.innerHTML = 'The current carries that one back up. One more try \u2014 anything counts.';
    ans.select();
  }

  skip.addEventListener('click', function () {
    advance('(let it go)', 1, 'Fine. The ocean keeps that one. Onward.');
  });

  function finish() {
    var line = points >= 20 ? 'You hit the trench. Every answer was one only you could have given.'
             : points >= 15 ? 'Deep enough that it is unmistakably you down there.'
             : 'You surfaced with ' + (points * 254) + ' metres behind you.';

    var html = '<div class="recap">' +
      '<p class="eyebrow" style="color:#5fb6dd;text-align:center">Final depth \u00B7 ' +
        (points * 254) + 'm \u00B7 ' + zoneName(points) + '</p>' +
      '<p class="recapline">' + line + '</p>' +
      '<p class="eyebrow" style="color:#5fb6dd;margin:22px 0 10px">The answers I was fishing for</p>' +
      '<ul class="recaplist">';
    PROMPTS.forEach(function (p) {
      html += '<li><span class="rq"></span><span class="ra"></span></li>';
    });
    html += '</ul><div class="btn-row" style="justify-content:center">' +
            '<button class="btn primary" id="k-done">Surface \u2192</button></div></div>';

    var dive = root.querySelector('.dive');
    dive.insertAdjacentHTML('afterend', html);
    dive.remove();
    root.querySelector('.log').remove();

    /* fill as text so nothing in the copy can break the markup */
    var items = root.querySelectorAll('.recaplist li');
    PROMPTS.forEach(function (p, n) {
      items[n].querySelector('.rq').textContent = p.q;
      items[n].querySelector('.ra').textContent = p.best;
    });

    root.querySelector('#k-done').addEventListener('click', function () {
      App.unlock('krillion', line);
    });
    window.scrollTo(0, 0);
  }

  go.onclick = submit;
  ans.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); go.onclick(); }
  });

  render();
  updateDepth();

  return function teardown() { dead = true; busy = true; };
};
