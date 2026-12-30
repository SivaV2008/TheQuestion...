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
      best:'Mongolian phonk.',
      a:[ {k:['mongolian phonk','mongolian','phonk','throat singing'],d:3,
            m:'Mongolian phonk. Full trench.'},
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
      best:'Biceps.',
      a:[ {k:['biceps','bicep','arms','arm','muscles','muscle','gym','lifting','strength','buff','strong'],d:3,
            m:'Biceps. Finally. In writing.'},
          {k:['height','tall','driving','eating','sleeping','nothing','none','not much'],d:2,
            m:'Generous of you. There is a specific word though.'} ] },

    { q:'Name what the two of us are, factually, the best in the world at.',
      best:'Being a duo.',
      a:[ {k:['duo','best duo','being a duo','best duo in the world','partners','team','teamwork'],d:3,
            m:'Best duo in the world. Factual.'},
          {k:['us','chaos','friends','talking','arguing','laughing','hanging out','everything','yapping'],d:2,
            m:'Right idea. There is one word for it.'} ] }
  ];

  var EGG = ['middle finger','ijbu','the finger'];
  var ZONES = [
    { min:0, name:'Surface' }, { min:5, name:'Shallows' }, { min:9, name:'Twilight' },
    { min:13, name:'Midnight' }, { min:17, name:'Abyss' }, { min:20, name:'The Trench' }
  ];

  root.innerHTML =
    '<div class="dive" id="k-dive">' +
      '<div class="ocean" id="k-ocean"></div>' +
      '<div class="surface" id="k-surface">' +
        '<svg class="boat" viewBox="0 0 120 60" aria-hidden="true">' +
          '<rect x="54" y="6" width="3" height="26" fill="#1d2b3a"/>' +
          '<path d="M57 8 h18 l-6 6 l6 6 h-18 z" fill="#ff5d73"/>' +
          '<path d="M30 34 h58 l-6 10 h-46 z" fill="#16222f"/>' +
          '<rect x="46" y="24" width="22" height="10" fill="#16222f"/>' +
          '<rect x="50" y="27" width="5" height="5" fill="#7fe3ff"/>' +
          '<rect x="59" y="27" width="5" height="5" fill="#7fe3ff"/>' +
          '<path d="M24 44 h72 l-10 10 h-52 z" fill="#0d1620"/>' +
        '</svg>' +
      '</div>' +
      '<div class="shoal" id="k-shoal"></div>' +
      '<div class="gauge" id="k-gauge"></div>' +
      '<div class="diver" id="k-diver">' +
        '<svg viewBox="0 0 44 32" width="44" height="32" aria-hidden="true">' +
          '<ellipse cx="20" cy="17" rx="13" ry="7.6" fill="#8fe8ff"/>' +
          '<ellipse cx="20" cy="17" rx="13" ry="7.6" fill="none" stroke="#e4faff" stroke-width="1.4"/>' +
          '<circle cx="15" cy="17" r="3" fill="#06243c"/>' +
          '<circle cx="14" cy="16" r="1" fill="#bdefff"/>' +
          '<path d="M17 9.4 h6 v-4 h-6 z" fill="#8fe8ff" stroke="#e4faff" stroke-width="1.2"/>' +
          '<path d="M33 17 l7 -5 v10 z" fill="#4fc4e8"/>' +
        '</svg>' +
      '</div>' +
      '<div class="scan"></div>' +

      '<div class="dhud">' +
        '<div class="hudbox"><span>DEPTH</span><b id="k-depth">0m</b></div>' +
        '<div class="pipwrap"><div class="pips" id="k-pips"></div>' +
          '<div class="piplbl" id="k-num">PROMPT 1 OF 7</div></div>' +
        '<div class="hudbox score"><span>SCORE</span><b id="k-score">0</b></div>' +
      '</div>' +

      '<div class="qcard" id="k-card">' +
        '<div class="qtag">THE DAILY DIVE</div>' +
        '<h2 class="qtext" id="k-q"></h2>' +
        '<div class="qhint">\u25BC rarer answers sink deeper \u25BC</div>' +
      '</div>' +

      '<p class="fb" id="k-fb"></p>' +

      '<div class="answerbar">' +
        '<input type="text" id="k-ans" autocomplete="off" autocapitalize="off" autocorrect="off" ' +
               'spellcheck="false" placeholder="type one answer\u2026">' +
        '<button id="k-go">DIVE</button>' +
      '</div>' +
      '<div class="btn-row" style="justify-content:center;margin-top:10px">' +
        '<button class="btn ghost" id="k-skip" style="display:none">skip this one</button>' +
      '</div>' +

      '<div class="startveil" id="k-start">' +
        '<div class="startinner">' +
          '<div class="bigtitle">THE DAILY DIVE</div>' +
          '<div class="subtitle">7 prompts \u00B7 rarer answers sink deeper</div>' +
          '<button class="descend" id="k-begin">\u25BC BEGIN DESCENT \u25BC</button>' +
        '</div>' +
      '</div>' +

      '<div class="backrow"><button class="back" data-back>\u2190 Board</button></div>' +
    '</div>';

  var i = 0, points = 0, tries = 0, busy = false, dead = false;
  var num = root.querySelector('#k-num'), qtext = root.querySelector('#k-q'),
      ans = root.querySelector('#k-ans'), fb = root.querySelector('#k-fb'),
      go = root.querySelector('#k-go'), skip = root.querySelector('#k-skip'),
      diver = root.querySelector('#k-diver'), dive = root.querySelector('#k-dive'),
      scoreEl = root.querySelector('#k-score'), pips = root.querySelector('#k-pips'),
      gauge = root.querySelector('#k-gauge'), shoal = root.querySelector('#k-shoal');

  /* depth ticks down the right edge */
  for (var t = 0; t <= 10; t++) {
    var tk = document.createElement('div');
    tk.className = 'tick' + (t % 2 ? ' minor' : '');
    tk.style.top = (t * 10) + '%';
    if (t % 2 === 0) tk.setAttribute('data-m', '-' + (t * 600) + 'm');
    gauge.appendChild(tk);
  }

  /* drifting fish */
  for (var f = 0; f < 14; f++) {
    var fish = document.createElement('div');
    fish.className = 'fish' + (Math.random() < 0.5 ? ' rev' : '');
    fish.style.top = (12 + Math.random() * 78) + '%';
    fish.style.animationDuration = (14 + Math.random() * 20) + 's';
    fish.style.animationDelay = (-Math.random() * 28) + 's';
    var fw = 14 + Math.random() * 20;
    fish.style.width = fw + 'px';
    fish.style.height = (fw * 0.42) + 'px';
    shoal.appendChild(fish);
  }

  /* one pip per prompt */
  for (var pz = 0; pz < PROMPTS.length; pz++) {
    var pip = document.createElement('span');
    pip.className = 'pip';
    pips.appendChild(pip);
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
          var size = 3 + Math.random() * 7;
          el.className = 'bubble';
          el.style.width = el.style.height = size + 'px';
          el.style.left = (46 + Math.random() * 8) + '%';
          el.style.top = (parseFloat(diver.style.top || '14') + 1) + '%';
          el.style.animationDuration = (1.5 + Math.random() * 1.5) + 's';
          dive.appendChild(el);
          setTimeout(function () { el.remove(); }, 3200);
        }, b * 110);
      })(b);
    }
  }

  function render() {
    num.textContent = 'PROMPT ' + (i + 1) + ' OF ' + PROMPTS.length;
    for (var n = 0; n < pips.children.length; n++) {
      pips.children[n].classList.toggle('on', n < i);
      pips.children[n].classList.toggle('now', n === i);
    }
    qtext.textContent = PROMPTS[i].q;
    qtext.classList.remove('swap');
    void qtext.offsetWidth;
    qtext.classList.add('swap');
    ans.value = '';
    fb.textContent = '';
    fb.classList.remove('deep');
    tries = 0;
    skip.style.display = 'none';
    go.textContent = 'DIVE';
    try { ans.focus({ preventScroll: true }); } catch (e) {}
  }

  function updateDepth() {
    var frac = Math.min(points, 21) / 21;
    dive.style.setProperty('--d', frac.toFixed(3));
    diver.style.top = (13 + frac * 62) + '%';
    root.querySelector('#k-depth').textContent = Math.round(points * 254) + 'm';
    scoreEl.textContent = points * 100;

    var el = root.querySelector('#k-depth');
    var target = Math.round(points * 254);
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

  var answered = [];
  function logRow(text, d) { answered.push({ a: text, d: d }); }

  function advance(answerText, d, msg) {
    busy = true;
    points += d;
    updateDepth();
    logRow(answerText || '(let it go)', d);
    fb.innerHTML = msg;
    fb.classList.toggle('deep', d >= 3);
    go.textContent = (i === PROMPTS.length - 1) ? 'SURFACE' : 'NEXT \u2192';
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
      '<div class="backrow" style="position:static;margin-bottom:12px">' +
        '<button class="back" data-back>\u2190 Board</button></div>' +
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

    root.innerHTML = '<div class="wrap">' + html + '</div>';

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

  root.querySelector('#k-begin').addEventListener('click', function () {
    var v = root.querySelector('#k-start');
    v.classList.add('gone');
    setTimeout(function () { if (v.parentNode) v.remove(); }, 600);
    try { ans.focus({ preventScroll: true }); } catch (e) {}
  });

  render();
  updateDepth();

  return function teardown() { dead = true; busy = true; };
};
