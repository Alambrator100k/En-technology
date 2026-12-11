/* ==========================================================================
   ألعاب تعليمية خفيفة: توصيل · ترتيب · تصنيف · سرعة
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var KEY = 'en_games_best';
  var best = {};
  try { best = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { best = {}; }
  function saveBest(id, score) {
    if (!best[id] || score > best[id]) {
      best[id] = score;
      try { localStorage.setItem(KEY, JSON.stringify(best)); } catch (e) {}
      return true;
    }
    return false;
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  /* ---------------- ١. لعبة التوصيل ---------------- */
  var matchState = null;
  function startMatch(host) {
    var pool = (window.EN_GLOSSARY || []).filter(function (g) { return g.ar; });
    var picks = shuffle(pool).slice(0, 6);
    var left = picks.map(function (g) { return { id: g.w, text: g.w, ar: g.ar }; });
    var right = shuffle(picks.map(function (g) { return { id: g.w, text: g.ar }; }));
    matchState = { left: left, right: right, sel: null, done: 0, moves: 0, start: Date.now(), timer: null };

    host.innerHTML =
      '<div class="game-bar">' +
      '<span class="game-stat">المتبقي: <b id="mLeft">6</b></span>' +
      '<span class="game-stat">محاولات: <b id="mMoves">0</b></span>' +
      '<span class="game-stat">الوقت: <b id="mTime">0</b>ث</span>' +
      '<button class="btn small" id="mRestart">جولة جديدة</button>' +
      '</div>' +
      '<div class="match-grid">' +
      '<div class="match-col" id="mColA"></div>' +
      '<div class="match-col" id="mColB"></div>' +
      '</div>' +
      '<p class="game-hint">اضغط الكلمة الإنجليزية، وبعدها معناها. لو صح، الاتنين بيتقفلوا.</p>';

    var colA = $('#mColA'), colB = $('#mColB');
    left.forEach(function (it) {
      var b = document.createElement('button');
      b.className = 'match-item';
      b.type = 'button';
      b.setAttribute('data-id', it.id);
      b.innerHTML = '<span class="en">' + esc(it.text) + '</span>';
      b.addEventListener('click', function () { pick(it.id, b); });
      colA.appendChild(b);
    });
    right.forEach(function (it) {
      var b = document.createElement('button');
      b.className = 'match-item';
      b.type = 'button';
      b.setAttribute('data-id', it.id);
      b.innerHTML = '<span>' + esc(it.text) + '</span>';
      b.addEventListener('click', function () { pick(it.id, b); });
      colB.appendChild(b);
    });

    function pick(id, btn) {
      if (btn.classList.contains('locked')) return;
      if (!matchState.sel) {
        $$('.match-item.sel', host).forEach(function (x) { x.classList.remove('sel'); });
        matchState.sel = id;
        btn.classList.add('sel');
        return;
      }
      if (matchState.sel === id) {
        var other = $$('.match-item.sel', host)[0];
        if (other === btn) { btn.classList.remove('sel'); matchState.sel = null; return; }
        matchState.moves++;
        $('#mMoves').textContent = matchState.moves;
        $$('.match-item[data-id="' + id + '"]', host).forEach(function (x) { x.classList.add('locked', 'good'); });
        btn.classList.add('locked');
        $$('.match-item.sel', host).forEach(function (x) { x.classList.remove('sel'); });
        matchState.sel = null;
        matchState.done++;
        $('#mLeft').textContent = 6 - matchState.done;
        if (matchState.done === 6) finishMatch(host);
      } else {
        var wrong = $$('.match-item.sel', host)[0];
        matchState.moves++;
        $('#mMoves').textContent = matchState.moves;
        [btn, wrong].forEach(function (x) {
          if (!x) return;
          x.classList.add('bad');
          setTimeout(function () { x.classList.remove('bad', 'sel'); }, 380);
        });
        matchState.sel = null;
      }
    }
    matchState.timer = setInterval(function () {
      var t = $('#mTime');
      if (!t) { clearInterval(matchState.timer); return; }
      t.textContent = Math.round((Date.now() - matchState.start) / 1000);
    }, 1000);
    $('#mRestart').addEventListener('click', function () { clearInterval(matchState.timer); startMatch(host); });
  }
  function finishMatch(host) {
    clearInterval(matchState.timer);
    var secs = Math.round((Date.now() - matchState.start) / 1000);
    var score = Math.max(10, 120 - secs - matchState.moves * 2);
    var rec = saveBest('match', score);
    var p = document.createElement('div');
    p.className = 'game-result';
    p.innerHTML = '<b>خلصت الجولة!</b> الوقت ' + secs + ' ثانية · المحاولات ' + matchState.moves +
      ' · نقاطك ' + score + (rec ? ' <span class="score-pill high">رقم قياسي جديد</span>' : '') +
      '<br><span class="game-hint">جرّب تخلص أسرع وبمحاولات أقل.</span>';
    host.appendChild(p);
  }

  /* ---------------- ٢. لعبة ترتيب الجملة ---------------- */
  var orderState = null;
  function orderPool() {
    var pool = [];
    var drills = window.EN_DRILL || {};
    Object.keys(drills).forEach(function (k) {
      drills[k].forEach(function (d) {
        if (d.t === 'order') pool.push(d);
      });
    });
    return pool;
  }
  function startOrder(host) {
    var pool = orderPool();
    if (!pool.length) { host.innerHTML = '<p class="empty">مفيش جمل جاهزة.</p>'; return; }
    var item = shuffle(pool)[0];
    var words = item.words.slice();
    orderState = { answer: item.a.split(' '), chosen: [], round: 0, score: 0 };

    host.innerHTML =
      '<div class="game-bar">' +
      '<span class="game-stat">الجملة: <b id="oRound">1</b></span>' +
      '<span class="game-stat">صح: <b id="oScore">0</b></span>' +
      '<button class="btn small" id="oCheck">تحقق</button>' +
      '<button class="btn small" id="oSkip">جملة تانية</button>' +
      '</div>' +
      '<div class="order-slot" id="oSlot"><span class="order-ph">اضغط الكلمات بالترتيب…</span></div>' +
      '<div class="order-words" id="oWords"></div>' +
      '<p class="game-hint" id="oMsg">رتّب الكلمات لتكوين جملة صحيحة. اضغط كلمة في السطر ده عشان ترجعها.</p>';

    var slot = $('#oSlot'), wordsHost = $('#oWords');
    shuffle(words).forEach(function (w) {
      var b = document.createElement('button');
      b.className = 'word-chip';
      b.type = 'button';
      b.textContent = w;
      b.addEventListener('click', function () {
        if (b.classList.contains('used')) return;
        b.classList.add('used');
        orderState.chosen.push({ w: w, el: b });
        renderSlot();
      });
      wordsHost.appendChild(b);
    });

    function renderSlot() {
      slot.innerHTML = '';
      if (!orderState.chosen.length) {
        slot.innerHTML = '<span class="order-ph">اضغط الكلمات بالترتيب…</span>';
        return;
      }
      orderState.chosen.forEach(function (c, i) {
        var b = document.createElement('button');
        b.className = 'word-chip in-slot';
        b.type = 'button';
        b.textContent = c.w;
        b.addEventListener('click', function () {
          c.el.classList.remove('used');
          orderState.chosen.splice(i, 1);
          renderSlot();
        });
        slot.appendChild(b);
      });
    }
    $('#oCheck').addEventListener('click', function () {
      var built = orderState.chosen.map(function (c) { return c.w; }).join(' ');
      var ok = built.replace(/\s+/g, ' ').trim() === orderState.answer.join(' ');
      var msg = $('#oMsg');
      if (ok) {
        orderState.score++;
        $('#oScore').textContent = orderState.score;
        msg.innerHTML = '<b style="color:var(--ok)">صح!</b> ' + (item.why || '');
        saveBest('order', orderState.score);
        setTimeout(function () { startOrder(host); }, 1400);
      } else {
        msg.innerHTML = '<b style="color:var(--bad)">مش صح لسه.</b> شوف ترتيب الكلمات تاني، أو اضغط «جملة تانية».';
      }
    });
    $('#oSkip').addEventListener('click', function () { startOrder(host); });
  }

  /* ---------------- ٣. لعبة التصنيف ---------------- */
  var SORTS = [
    { title: 'صنّف الكلمة: اسم ولا فعل ولا صفة ولا ظرف؟',
      buckets: ['اسم', 'فعل', 'صفة', 'ظرف'],
      items: [['courage', 'اسم'], ['soldiers', 'اسم'], ['machine', 'اسم'], ['showed', 'فعل'], ['taught', 'فعل'], ['repair', 'فعل'],
              ['great', 'صفة'], ['brave', 'صفة'], ['careful', 'صفة'], ['quickly', 'ظرف'], ['always', 'ظرف'], ['together', 'ظرف']] },
    { title: 'صنّف: مُحدِّد ولا ضمير ولا حرف جر؟',
      buckets: ['مُحدِّد', 'ضمير', 'حرف جر'],
      items: [['the', 'مُحدِّد'], ['their', 'مُحدِّد'], ['every', 'مُحدِّد'], ['this', 'مُحدِّد'],
              ['they', 'ضمير'], ['them', 'ضمير'], ['theirs', 'ضمير'], ['who', 'ضمير'],
              ['in', 'حرف جر'], ['on', 'حرف جر'], ['of', 'حرف جر'], ['for', 'حرف جر']] },
    { title: 'صنّف الزمن: بسيط ولا مستمر؟',
      buckets: ['مضارع بسيط', 'مضارع مستمر', 'ماضي بسيط', 'ماضي مستمر'],
      items: [['boils', 'مضارع بسيط'], ['works', 'مضارع بسيط'], ['is raining', 'مضارع مستمر'], ['are building', 'مضارع مستمر'],
              ['went', 'ماضي بسيط'], ['studied', 'ماضي بسيط'], ['was walking', 'ماضي مستمر'], ['were playing', 'ماضي مستمر']] }
  ];
  function startSort(host, idx) {
    var set = SORTS[idx % SORTS.length];
    var items = shuffle(set.items);
    var placed = 0;
    host.innerHTML =
      '<div class="game-bar">' +
      '<span class="game-stat">' + esc(set.title) + '</span>' +
      '<span class="game-stat">صح: <b id="sScore">0</b> / ' + set.items.length + '</span>' +
      '<button class="btn small" id="sNew">مجموعة تانية</button>' +
      '</div>' +
      '<div class="sort-words" id="sWords"></div>' +
      '<div class="sort-buckets" id="sBuckets"></div>' +
      '<p class="game-hint" id="sMsg">اضغط الكلمة، وبعدها اضغط الخانة الصح.</p>';

    var sel = null;
    var wordsHost = $('#sWords'), bucketHost = $('#sBuckets');
    items.forEach(function (it) {
      var b = document.createElement('button');
      b.className = 'word-chip';
      b.type = 'button';
      b.textContent = it[0];
      b.setAttribute('data-cat', it[1]);
      b.addEventListener('click', function () {
        if (b.classList.contains('used')) return;
        $$('.word-chip.sel', wordsHost).forEach(function (x) { x.classList.remove('sel'); });
        b.classList.add('sel');
        sel = b;
      });
      wordsHost.appendChild(b);
    });
    set.buckets.forEach(function (cat) {
      var d = document.createElement('button');
      d.className = 'bucket';
      d.type = 'button';
      d.innerHTML = '<b>' + esc(cat) + '</b><span class="bucket-items"></span>';
      d.addEventListener('click', function () {
        if (!sel) return;
        var msg = $('#sMsg');
        if (sel.getAttribute('data-cat') === cat) {
          var span = d.querySelector('.bucket-items');
          var chip = document.createElement('span');
          chip.className = 'mini-chip';
          chip.textContent = sel.textContent;
          span.appendChild(chip);
          sel.classList.remove('sel');
          sel.classList.add('used');
          sel = null;
          placed++;
          $('#sScore').textContent = placed;
          if (placed === set.items.length) {
            msg.innerHTML = '<b style="color:var(--ok)">خلصت المجموعة كلها صح.</b> جرّب المجموعة التانية.';
            saveBest('sort', placed);
          }
        } else {
          d.classList.add('bad');
          setTimeout(function () { d.classList.remove('bad'); }, 380);
          msg.innerHTML = '<b style="color:var(--bad)">مش الخانة دي.</b> فكّر: الكلمة دي بتشتغل إيه في الجملة؟';
        }
      });
      bucketHost.appendChild(d);
    });
    $('#sNew').addEventListener('click', function () { startSort(host, idx + 1); });
  }

  /* ---------------- ٤. تحدي السرعة ---------------- */
  function startSpeed(host) {
    var pool = [];
    Object.keys(window.EN_QUIZ || {}).forEach(function (k) {
      (window.EN_QUIZ[k] || []).forEach(function (q) { if (q.t === undefined) pool.push(q); });
    });
    if (!pool.length) { host.innerHTML = '<p class="empty">مفيش أسئلة جاهزة.</p>'; return; }
    var qs = shuffle(pool).slice(0, 20);
    var i = 0, score = 0, left = 60, timer = null, alive = true;

    host.innerHTML =
      '<div class="game-bar">' +
      '<span class="game-stat">الوقت: <b id="spTime">60</b>ث</span>' +
      '<span class="game-stat">صح: <b id="spScore">0</b></span>' +
      '<span class="game-stat">سؤال <b id="spNum">1</b></span>' +
      '<button class="btn small" id="spStart">ابدأ من جديد</button>' +
      '</div>' +
      '<div class="qcard" id="spCard"></div>';

    function tick() {
      left--;
      var el = $('#spTime');
      if (el) el.textContent = left;
      if (left <= 0) { clearInterval(timer); end(); }
    }
    function end() {
      alive = false;
      clearInterval(timer);
      var rec = saveBest('speed', score);
      $('#spCard').innerHTML = '<div class="game-result"><b>انتهى الوقت!</b> جبت ' + score + ' صح' +
        (rec ? ' <span class="score-pill high">رقم قياسي جديد</span>' : '') + '.<br><span class="game-hint">جرّب تاني وحاول تعدّي رقمك.</span></div>';
    }
    function paint() {
      if (!alive) return;
      if (i >= qs.length) { end(); return; }
      var q = qs[i];
      var card = $('#spCard');
      $('#spNum').textContent = i + 1;
      card.innerHTML = '<div class="qnum">' + (q.src || '') + '</div><div class="qtext">' + q.q + '</div><div class="opts"></div>';
      var opts = card.querySelector('.opts');
      q.o.forEach(function (text, k) {
        var b = document.createElement('button');
        b.className = 'opt';
        b.type = 'button';
        b.innerHTML = '<span class="key">' + 'ABCD'[k] + '</span><span class="txt">' + text + '</span>';
        b.addEventListener('click', function () {
          if (!alive) return;
          if (k === q.a) { score++; $('#spScore').textContent = score; }
          b.classList.add(k === q.a ? 'correct' : 'wrong');
          $$('.opt', card).forEach(function (o, kk) { o.disabled = true; if (kk === q.a) o.classList.add('correct'); });
          i++;
          setTimeout(paint, 420);
        });
        opts.appendChild(b);
      });
    }
    $('#spStart').addEventListener('click', function () { startSpeed(host); });
    paint();
    timer = setInterval(tick, 1000);
  }

  /* ---------------- الواجهة ---------------- */
  var GAMES = [
    { id: 'match', name: 'لعبة التوصيل', desc: 'وصّل الكلمة الإنجليزية بمعناها بأسرع وقت.', icon: 'M9 3h6M10 3v5.5L4.6 18a2 2 0 0 0 1.7 3h11.4a2 2 0 0 0 1.7-3L14 8.5V3M7.5 14h9', run: startMatch },
    { id: 'order', name: 'رتّب الجملة', desc: 'اضغط الكلمات بالترتيب لتكوين جملة صح.', icon: 'M4 6h16M4 12h10M4 18h7', run: startOrder },
    { id: 'sort', name: 'صنّف الكلمة', desc: 'اسم ولا فعل ولا صفة؟ حدد خانة كل كلمة.', icon: 'M3 6h7v7H3zM14 6h7v7h-7zM3 15h7v7H3zM14 15h7v7h-7z', run: function (h) { startSort(h, 0); } },
    { id: 'speed', name: 'تحدي السرعة', desc: 'دقيقة واحدة، أقصى عدد إجابات صح.', icon: 'M12 2v4M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 10l4 3', run: startSpeed }
  ];

  window.initGames = function () {
    var tabs = document.getElementById('gameTabs');
    var host = document.getElementById('gameHost');
    if (!tabs || !host) return;
    var active = 'match';
    function paint() {
      tabs.innerHTML = GAMES.map(function (g) {
        return '<button class="game-tab' + (g.id === active ? ' on' : '') + '" data-id="' + g.id + '">' +
          '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + g.icon + '"/></svg>' +
          '<span><b>' + g.name + '</b><em>' + g.desc + '</em></span></button>';
      }).join('');
      $$('.game-tab', tabs).forEach(function (b) {
        b.addEventListener('click', function () {
          active = b.getAttribute('data-id');
          paint();
        });
      });
      var g = GAMES.filter(function (x) { return x.id === active; })[0];
      host.innerHTML = '';
      if (g) g.run(host);
    }
    paint();
  };
})();

/* ==========================================================================
   منصة الإنجليزي — تطبيق الواجهة
   ========================================================================== */
(function () {
  'use strict';

  var LS = {
    prog: 'en_prog',
    last: 'en_last',
    theme: 'en_theme',
    fs: 'en_fs',
    motion: 'en_motion',
    font: 'en_font',
    quiz: 'en_quiz',
    best: 'en_best'
  };
  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  var LESSONS = window.EN_LESSONS || [];
  var VIEWS = window.EN_VIEWS || {};
  var QUIZ = window.EN_QUIZ || {};
  var EXAM = window.EN_EXAM || [];
  var GLOSS = window.EN_GLOSSARY || [];
  var MISTAKES = window.EN_MISTAKES || [];
  var FAQ = window.EN_FAQ || [];
  var DRILL = window.EN_DRILL || {};

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var progress = store.get(LS.prog, []);
  function isDone(n) { return progress.indexOf(Number(n)) !== -1; }
  function setDone(n, on) {
    n = Number(n);
    var i = progress.indexOf(n);
    if (on && i === -1) progress.push(n);
    if (!on && i !== -1) progress.splice(i, 1);
    store.set(LS.prog, progress);
    paintProgress();
  }
  function byNum(n) { return LESSONS.filter(function (l) { return l.n === Number(n); })[0]; }

  /* ---------- النطق ---------- */
  window.speakText = function (text) {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.9;
      var voices = window.speechSynthesis.getVoices() || [];
      var en = voices.filter(function (v) { return v.lang && v.lang.indexOf('en') === 0; })[0];
      if (en) u.voice = en;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  };
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = function () { window.speechSynthesis.getVoices(); };
  }

  /* ---------- المظهر ---------- */
  function isNightNow() {
    var h = new Date().getHours();
    return h >= 18 || h < 6;
  }
  function applyTheme() {
    var pref = store.get(LS.theme, 'auto');
    var mode = pref === 'auto' ? (isNightNow() ? 'dark' : 'light') : pref;
    document.documentElement.setAttribute('data-theme', mode);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#10161b' : '#f5f4ef');
    $$('#segTheme button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-theme') === pref); });
  }
  function applyFontSize() {
    var fs = store.get(LS.fs, 16);
    document.documentElement.style.setProperty('--fs', fs + 'px');
    $$('#segFs button').forEach(function (b) { b.classList.toggle('on', Number(b.getAttribute('data-fs')) === Number(fs)); });
  }
  var FONTS = {
    segoe: "'Segoe UI', Tahoma, sans-serif",
    tahoma: 'Tahoma, sans-serif',
    arial: 'Arial, Helvetica, sans-serif',
    verdana: 'Verdana, Tahoma, sans-serif',
    naskh: "'Noto Naskh Arabic', 'Traditional Arabic', serif",
    trad: "'Traditional Arabic', 'Times New Roman', serif",
    majalla: "'Sakkal Majalla', Tahoma, sans-serif",
    dubai: "Dubai, 'Segoe UI', Tahoma, sans-serif",
    mono: "'Courier New', monospace",
    system: "system-ui, -apple-system, 'Segoe UI', sans-serif"
  };
  function applyFont() {
    var f = store.get(LS.font, 'default');
    var root = document.documentElement;
    if (FONTS[f]) root.style.setProperty('--font-ar', FONTS[f]);
    else root.style.removeProperty('--font-ar');
    $$('#segFont button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-font') === f); });
  }
  function applyMotion() {
    var m = store.get(LS.motion, 'on');
    document.documentElement.setAttribute('data-motion', m === 'off' ? 'off' : 'on');
    $$('#segMotion button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-motion') === m); });
  }

  /* ---------- شريط التقدم ---------- */
  function paintProgress() {
    var total = LESSONS.length || 1;
    var done = progress.filter(function (n) { return byNum(n); }).length;
    var pct = Math.round((done / total) * 100);
    var txt = $('#miniProgressText'), pctEl = $('#miniProgressPct'), ring = $('#ringPath');
    if (txt) txt.textContent = done + ' من ' + total;
    if (pctEl) pctEl.textContent = pct + '%';
    if (ring) {
      var c = 2 * Math.PI * 16;
      ring.setAttribute('stroke-dasharray', c.toFixed(1));
      ring.setAttribute('stroke-dashoffset', (c * (1 - done / total)).toFixed(1));
    }
    $$('.nav-link[data-lesson]').forEach(function (a) {
      a.classList.toggle('done', isDone(a.getAttribute('data-lesson')));
    });
    $$('.lesson-card[data-lesson]').forEach(function (a) {
      a.classList.toggle('done', isDone(a.getAttribute('data-lesson')));
    });
    var btn = $('#continueBtn');
    if (btn) {
      var next = LESSONS.filter(function (l) { return !isDone(l.n); })[0] || LESSONS[0];
      if (next) {
        btn.setAttribute('href', '#/lesson/' + next.n);
        btn.textContent = done === 0 ? 'ابدأ من أول درس' : (done === total ? 'راجع من الأول' : 'كمّل من الدرس ' + next.n);
      }
    }
  }

  /* ---------- بناء القوائم ---------- */
  function navLink(l) {
    var a = document.createElement('a');
    a.className = 'nav-link';
    a.href = '#/lesson/' + l.n;
    a.setAttribute('data-lesson', l.n);
    a.innerHTML = '<span class="n">' + (l.n < 10 ? '0' + l.n : l.n) + '</span><span>' + l.short + '</span><span class="done-dot"></span>';
    return a;
  }
  function card(l) {
    var a = document.createElement('a');
    a.className = 'lesson-card';
    a.href = '#/lesson/' + l.n;
    a.setAttribute('data-lesson', l.n);
    a.innerHTML =
      '<span class="idx">' + (l.n < 10 ? '0' + l.n : l.n) + '</span>' +
      '<span class="body"><h3>' + l.title + '<span class="lvl">' + l.level + '</span></h3>' +
      '<span class="desc">' + l.desc + '</span></span>' +
      '<span class="tail"><span>' + l.time + '</span></span>';
    return a;
  }
  function buildNav() {
    var f = $('#navFoundation'), g = $('#navGrammar'), hf = $('#homeFoundation'), hg = $('#homeGrammar');
    LESSONS.forEach(function (l) {
      var host = l.sec === 'found' ? f : g;
      if (host) host.appendChild(navLink(l));
      var cardHost = l.sec === 'found' ? hf : hg;
      if (cardHost) cardHost.appendChild(card(l));
    });
    var bankCount = 0;
    LESSONS.forEach(function (l) { bankCount += (QUIZ[l.n] || []).length; });
    if ($('#cntBank')) $('#cntBank').textContent = bankCount;
    if ($('#cntQuiz')) $('#cntQuiz').textContent = EXAM.length;
    if ($('#cntGloss')) $('#cntGloss').textContent = GLOSS.length;
    if ($('#cntMist')) $('#cntMist').textContent = MISTAKES.length;
    if ($('#cntFaq')) $('#cntFaq').textContent = FAQ.length;
    if ($('#heroLessons')) $('#heroLessons').textContent = LESSONS.length;
    if ($('#heroQuestions')) $('#heroQuestions').textContent = bankCount;
    if ($('#stLessons')) $('#stLessons').textContent = LESSONS.length;
    if ($('#stQuestions')) $('#stQuestions').textContent = bankCount;
    if ($('#stGloss')) $('#stGloss').textContent = GLOSS.length;
    var figCount = 0;
    Object.keys(VIEWS).forEach(function (k) {
      var m = String(VIEWS[k]).match(/class="fig"/g);
      if (m) figCount += m.length;
    });
    if ($('#stFigs')) $('#stFigs').textContent = figCount;
    var f = LESSONS.filter(function (l) { return l.sec === 'found'; }).length;
    var g = LESSONS.length - f;
    if ($('#trkFound')) $('#trkFound').textContent = f;
    if ($('#trkGrammar')) $('#trkGrammar').textContent = g;
  }

  /* ---------- التوجيه ---------- */
  function parseHash() {
    var h = location.hash.replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean);
    if (!parts.length) return { route: 'home' };
    if (parts[0] === 'lesson') return { route: 'lesson', n: Number(parts[1]) || 1 };
    return { route: parts[0] };
  }
  function setActiveNav(route, n) {
    $$('.nav-link').forEach(function (a) {
      var on = false;
      if (route === 'lesson') on = a.getAttribute('data-lesson') === String(n);
      else on = a.getAttribute('data-route') === route;
      a.classList.toggle('active', on);
    });
  }
  function setCrumbs(route, n) {
    var c = $('#crumbs');
    if (!c) return;
    var parts = ['<a href="#/">الرئيسية</a>'];
    if (route === 'lesson') {
      var l = byNum(n);
      if (l) parts.push('<span class="sep">/</span><span>' + (l.sec === 'found' ? 'تأسيس' : 'شرح المحاضرات') + '</span>');
      if (l) parts.push('<span class="sep">/</span><b>' + l.short + '</b>');
    } else if (route !== 'home') {
      var names = { bank: 'بنك الأسئلة', quiz: 'اختبر نفسك', games: 'ألعاب تعليمية', glossary: 'المصطلحات', mistakes: 'أخطاء شائعة', faq: 'أسئلة شائعة' };
      if (names[route]) parts.push('<span class="sep">/</span><b>' + names[route] + '</b>');
    }
    c.innerHTML = parts.join(' ');
  }
  function showView(name) {
    $$('.view').forEach(function (v) { v.classList.toggle('active', v.getAttribute('data-view') === name); });
  }

  var current = { route: null, n: null };
  function route() {
    var r = parseHash();
    current = r;
    if (r.route === 'lesson') { showLesson(r.n); }
    else if (r.route === 'bank') { showView('bank'); renderBank(); }
    else if (r.route === 'quiz') { showView('quiz'); renderExam(); }
    else if (r.route === 'games') { showView('games'); if (window.initGames) window.initGames(); }
    else if (r.route === 'glossary') { showView('glossary'); renderGlossary(); }
    else if (r.route === 'mistakes') { showView('mistakes'); renderMistakes(); }
    else if (r.route === 'faq') { showView('faq'); renderFaq(); }
    else { showView('home'); }
    setActiveNav(r.route, r.n);
    setCrumbs(r.route, r.n);
    closeNav();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ---------- الدرس ---------- */
  function showLesson(n) {
    var l = byNum(n);
    if (!l) { location.hash = '#/'; return; }
    showView('lesson');
    var host = $('#lessonBody');
    var body = VIEWS[n] || '<p class="empty">الدرس ده لسه مش موجود.</p>';
    var qs = QUIZ[n] || [];
    host.innerHTML =
      '<div class="lesson-head">' +
      '<span class="kicker">' + (l.sec === 'found' ? 'قسم تأسيس' : 'قسم شرح المحاضرات') + ' · الدرس ' + l.n + '</span>' +
      '<h1>' + l.title + '</h1>' +
      '<span class="en-title">' + l.en + '</span>' +
      '<div class="tags"><span class="tag lvl">' + l.level + '</span><span class="tag">' + l.time + '</span>' +
      '<span class="tag">' + qs.length + ' سؤال في آخر الدرس</span></div>' +
      '</div>' +
      body +
      '<div class="drills" id="lessonDrills"></div>' +
      '<div class="lquiz" id="lessonQuiz"></div>' +
      '<div class="lesson-nav" id="lessonNav"></div>';

    buildToc();
    renderDrills(n);
    renderLessonQuiz(n);
    renderLessonNav(n);
    store.set(LS.last, n);
    wireSpeak(host);
    wireFigures(host);
    initReveal();
  }

  function buildToc() {
    var toc = $('#lessonToc');
    if (!toc) return;
    var hs = $$('#lessonBody h2');
    if (!hs.length) { toc.innerHTML = ''; return; }
    var html = '<div class="toc-title">محتويات الدرس</div><ol>';
    hs.forEach(function (h, i) {
      if (!h.id) h.id = 'sec-' + (i + 1);
      html += '<li><a href="#' + h.id + '" data-toc="' + h.id + '">' + h.textContent + '</a></li>';
    });
    toc.innerHTML = html + '</ol>';
    $$('#lessonToc a').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var t = document.getElementById(a.getAttribute('data-toc'));
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function renderLessonNav(n) {
    var host = $('#lessonNav');
    if (!host) return;
    var prev = byNum(n - 1), next = byNum(n + 1);
    var html = '';
    if (prev) html += '<a href="#/lesson/' + prev.n + '"><span>الدرس السابق</span><b>' + prev.short + '</b></a>';
    if (next) html += '<a class="next" href="#/lesson/' + next.n + '"><span>الدرس اللي بعده</span><b>' + next.short + '</b></a>';
    host.innerHTML = html;
  }

  /* ---------- اختبار الدرس ---------- */
  var quizState = store.get(LS.quiz, {});

  function renderLessonQuiz(n) {
    var host = $('#lessonQuiz');
    if (!host) return;
    var qs = QUIZ[n] || [];
    if (!qs.length) { host.innerHTML = ''; return; }
    var saved = quizState[n] || {};
    host.innerHTML =
      '<div class="lquiz-head"><h2>اختبر نفسك في الدرس ده</h2>' +
      '<span class="lquiz-progress" id="lqProg"></span></div>' +
      '<p class="hint" style="color:var(--muted);font-size:13px">' + qs.length + ' أسئلة على الدرس ده بالظبط. اختار الإجابة وبتشوف التصحيح والسبب فورًا.</p>' +
      '<div id="lqCards"></div>' +
      '<div class="lquiz-foot">' +
      '<span id="lqScore"></span>' +
      '<button class="btn small" id="lqReset">أعد الأسئلة</button>' +
      '<button class="btn small" id="lqDone">علّم الدرس كمكتمل</button>' +
      '</div>';

    var cards = $('#lqCards');
    qs.forEach(function (q, i) {
      var card = document.createElement('div');
      card.className = 'qcard';
      card.innerHTML = '<div class="qnum">سؤال ' + (i + 1) + ' من ' + qs.length + '</div>' +
        '<div class="qtext">' + q.q + '</div>' +
        '<div class="opts"></div><div class="qwhy" hidden></div>';
      var opts = card.querySelector('.opts');
      q.o.forEach(function (text, k) {
        var b = document.createElement('button');
        b.className = 'opt';
        b.type = 'button';
        b.innerHTML = '<span class="key">' + 'ABCD'[k] + '</span><span class="txt">' + text + '</span>';
        b.addEventListener('click', function () { answer(n, i, k, card); });
        opts.appendChild(b);
      });
      cards.appendChild(card);
      if (saved[i] !== undefined) paintAnswer(card, q, saved[i]);
    });

    paintLqScore(n);
    $('#lqReset').addEventListener('click', function () {
      quizState[n] = {};
      store.set(LS.quiz, quizState);
      renderLessonQuiz(n);
    });
    $('#lqDone').addEventListener('click', function () {
      var on = !isDone(n);
      setDone(n, on);
      this.textContent = on ? 'الدرس مكتمل ✓' : 'علّم الدرس كمكتمل';
    });
    var btn = $('#lqDone');
    if (btn) btn.textContent = isDone(n) ? 'الدرس مكتمل ✓' : 'علّم الدرس كمكتمل';
    wireSpeak(host);
  }

  function answer(n, i, k, card) {
    var q = (QUIZ[n] || [])[i];
    if (!q) return;
    if (!quizState[n]) quizState[n] = {};
    if (quizState[n][i] !== undefined) return;
    quizState[n][i] = k;
    store.set(LS.quiz, quizState);
    paintAnswer(card, q, k);
    paintLqScore(n);
    var qs = QUIZ[n] || [];
    var answered = Object.keys(quizState[n] || {}).length;
    if (answered >= qs.length) {
      var right = qs.filter(function (qq, idx) { return quizState[n][idx] === qq.a; }).length;
      if (right >= Math.ceil(qs.length * 0.7)) setDone(n, true);
      var btn = $('#lqDone');
      if (btn) btn.textContent = isDone(n) ? 'الدرس مكتمل ✓' : 'علّم الدرس كمكتمل';
    }
  }

  function paintAnswer(card, q, picked) {
    var opts = $$('.opt', card);
    opts.forEach(function (b, k) {
      b.disabled = true;
      if (k === q.a) b.classList.add('correct');
      else if (k === picked) b.classList.add('wrong');
    });
    var why = card.querySelector('.qwhy');
    if (why) {
      why.hidden = false;
      why.innerHTML = (picked === q.a ? '<b>صح.</b> ' : '<b>الإجابة الصح: ' + 'ABCD'[q.a] + '.</b> ') + (q.why || '');
    }
  }

  function paintLqScore(n) {
    var qs = QUIZ[n] || [];
    var saved = quizState[n] || {};
    var answered = Object.keys(saved).length;
    var right = qs.filter(function (qq, idx) { return saved[idx] === qq.a; }).length;
    var prog = $('#lqProg'), score = $('#lqScore');
    if (prog) prog.textContent = 'جاوبت ' + answered + ' من ' + qs.length;
    if (score) {
      if (!answered) { score.innerHTML = ''; return; }
      var cls = right / qs.length >= 0.8 ? 'high' : (right / qs.length >= 0.5 ? 'mid' : 'low');
      score.innerHTML = '<span class="score-pill ' + cls + '">' + right + ' صح من ' + qs.length + '</span>';
    }
  }

  /* ---------- بنك الأسئلة ---------- */
  var bankFilter = 'all';
  function renderBank() {
    var filters = $('#bankFilters'), list = $('#bankList');
    if (!filters || !list) return;
    if (!filters.dataset.built) {
      var html = '<button class="pill on" data-f="all">كل الأسئلة</button>';
      LESSONS.forEach(function (l) {
        html += '<button class="pill" data-f="' + l.n + '">' + l.n + '. ' + l.short + '</button>';
      });
      filters.innerHTML = html;
      filters.dataset.built = '1';
      filters.addEventListener('click', function (e) {
        var b = e.target.closest('.pill');
        if (!b) return;
        bankFilter = b.getAttribute('data-f');
        $$('.pill', filters).forEach(function (p) { p.classList.toggle('on', p === b); });
        renderBank();
      });
    }
    var out = '', count = 0;
    LESSONS.forEach(function (l) {
      if (bankFilter !== 'all' && String(l.n) !== String(bankFilter)) return;
      (QUIZ[l.n] || []).forEach(function (q, i) {
        count++;
        out += '<details class="bank-item"><summary><span class="src">' + l.n + '.' + (i + 1) + '</span>' +
          '<span class="qt">' + q.q + '</span></summary>' +
          '<div class="ans"><b>الإجابة: ' + q.o[q.a] + '</b><br>' + (q.why || '') + '</div></details>';
      });
    });
    list.innerHTML = out || '<p class="empty">مفيش أسئلة في القسم ده.</p>';
    if (bankFilter === 'all') {
      var note = document.createElement('p');
      note.className = 'hint';
      note.style.cssText = 'color:var(--muted);font-size:13px;margin-bottom:12px';
      note.textContent = count + ' سؤال في ' + LESSONS.length + ' درس.';
      list.insertBefore(note, list.firstChild);
    }
  }

  /* ---------- الامتحان الشامل ---------- */
  var examState = { picks: {}, order: null };
  function renderExam() {
    var host = $('#examHost');
    if (!host) return;
    if (!EXAM.length) { host.innerHTML = '<p class="empty">الامتحان لسه مش جاهز.</p>'; return; }
    var best = store.get(LS.best, null);
    host.innerHTML =
      '<div class="btn-row" style="margin-bottom:14px">' +
      '<span class="score-pill" id="examScore">0 من ' + EXAM.length + '</span>' +
      (best !== null ? '<span class="score-pill high">أحسن درجة: ' + best + ' من ' + EXAM.length + '</span>' : '') +
      '<button class="btn small" id="examSubmit">صحّح الامتحان</button>' +
      '<button class="btn small" id="examReset">امتحان جديد</button>' +
      '</div>' +
      '<div id="examCards"></div>';
    var cards = $('#examCards');
    EXAM.forEach(function (q, i) {
      var card = document.createElement('div');
      card.className = 'qcard';
      card.innerHTML = '<div class="qnum">سؤال ' + (i + 1) + ' · ' + (q.src || '') + '</div>' +
        '<div class="qtext">' + q.q + '</div><div class="opts"></div><div class="qwhy" hidden></div>';
      var opts = card.querySelector('.opts');
      q.o.forEach(function (text, k) {
        var b = document.createElement('button');
        b.className = 'opt';
        b.type = 'button';
        b.innerHTML = '<span class="key">' + 'ABCD'[k] + '</span><span class="txt">' + text + '</span>';
        b.addEventListener('click', function () {
          if (card.dataset.checked) return;
          examState.picks[i] = k;
          $$('.opt', card).forEach(function (o, kk) { o.style.borderColor = kk === k ? 'var(--accent)' : ''; });
          $('#examScore').textContent = Object.keys(examState.picks).length + ' من ' + EXAM.length;
        });
        opts.appendChild(b);
      });
      cards.appendChild(card);
    });
    $('#examSubmit').addEventListener('click', function () {
      var right = 0;
      $$('#examCards .qcard').forEach(function (card, i) {
        card.dataset.checked = '1';
        var q = EXAM[i];
        paintAnswer(card, q, examState.picks[i]);
        if (examState.picks[i] === q.a) right++;
      });
      var el = $('#examScore');
      el.textContent = 'درجتك: ' + right + ' من ' + EXAM.length;
      el.className = 'score-pill ' + (right / EXAM.length >= 0.8 ? 'high' : (right / EXAM.length >= 0.5 ? 'mid' : 'low'));
      var prev = store.get(LS.best, 0) || 0;
      if (right > prev) store.set(LS.best, right);
    });
    $('#examReset').addEventListener('click', function () {
      examState = { picks: {}, order: null };
      renderExam();
    });
    wireSpeak(host);
  }

  /* ---------- المصطلحات ---------- */
  var glossFilter = 'all';
  function renderGlossary() {
    var filters = $('#glossFilters'), grid = $('#glossGrid');
    if (!grid) return;
    if (filters && !filters.dataset.built) {
      var cats = [];
      GLOSS.forEach(function (g) { if (cats.indexOf(g.cat) === -1) cats.push(g.cat); });
      var html = '<button class="pill on" data-f="all">الكل</button>';
      cats.forEach(function (c) { html += '<button class="pill" data-f="' + c + '">' + c + '</button>'; });
      filters.innerHTML = html;
      filters.dataset.built = '1';
      filters.addEventListener('click', function (e) {
        var b = e.target.closest('.pill');
        if (!b) return;
        glossFilter = b.getAttribute('data-f');
        $$('.pill', filters).forEach(function (p) { p.classList.toggle('on', p === b); });
        renderGlossary();
      });
    }
    var out = '';
    GLOSS.forEach(function (g) {
      if (glossFilter !== 'all' && g.cat !== glossFilter) return;
      out += '<div class="gloss-card"><div class="word"><b>' + g.w + '</b>' +
        '<span style="font-family:var(--font-ar);font-size:12.5px;color:var(--muted)">' + (g.p || '') + '</span>' +
        '<button class="speak-btn" data-say="' + g.w.replace(/"/g, '&quot;') + '" aria-label="اسمع النطق">' +
        '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4.7 6.6 8H3v8h3.6L11 19.3z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg></button>' +
        '</div><div class="ar">' + g.ar + '</div>' +
        (g.ex ? '<div class="ex ex">' + g.ex + '</div>' : '') + '</div>';
    });
    grid.innerHTML = out || '<p class="empty">مفيش مصطلحات في القسم ده.</p>';
    wireSpeak(grid);
  }

  /* ---------- أخطاء شائعة ---------- */
  function renderMistakes() {
    var host = $('#mistakesList');
    if (!host) return;
    var out = '';
    MISTAKES.forEach(function (m, i) {
      out += '<div class="qcard"><div class="qnum">غلطة ' + (i + 1) + ' · ' + (m.src || '') + '</div>' +
        '<div class="qtext">' + m.title + '</div>' +
        '<p class="ex bad-en">✗ ' + m.bad + '</p>' +
        '<p class="ex good-en">✓ ' + m.good + '</p>' +
        '<div class="qwhy">' + m.why + '</div></div>';
    });
    host.innerHTML = out || '<p class="empty">لسه مفيش حاجة هنا.</p>';
    wireSpeak(host);
  }

  /* ---------- أسئلة شائعة ---------- */
  function renderFaq() {
    var host = $('#faqList');
    if (!host) return;
    var out = '';
    FAQ.forEach(function (f) {
      out += '<details class="faq-item"><summary>' +
        '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>' +
        f.q + '</summary><div class="body">' + f.a + '</div></details>';
    });
    host.innerHTML = out || '<p class="empty">لسه مفيش حاجة هنا.</p>';
    wireSpeak(host);
  }

  /* ---------- البحث ---------- */
  var searchIndex = [];
  function buildSearchIndex() {
    LESSONS.forEach(function (l) {
      searchIndex.push({ t: l.title, s: 'الدرس ' + l.n + ' · ' + (l.sec === 'found' ? 'تأسيس' : 'شرح المحاضرات'), u: '#/lesson/' + l.n, body: l.title + ' ' + l.desc + ' ' + l.en });
      var html = VIEWS[l.n] || '';
      var tmp = document.createElement('div');
      tmp.innerHTML = html;
      $$('h2, h3', tmp).forEach(function (h) {
        var id = h.id || '';
        searchIndex.push({ t: h.textContent, s: 'في الدرس ' + l.n + ' · ' + l.short, u: '#/lesson/' + l.n, body: h.textContent });
      });
      var text = (tmp.textContent || '').replace(/\s+/g, ' ').trim();
      if (text) {
        // شظايا نصية للبحث داخل الشرح
        var chunks = text.match(/.{1,140}/g) || [];
        chunks.forEach(function (c) { searchIndex.push({ t: c.slice(0, 70), s: 'شرح الدرس ' + l.n, u: '#/lesson/' + l.n, body: c }); });
      }
    });
    GLOSS.forEach(function (g) {
      searchIndex.push({ t: g.w, s: 'مصطلح · ' + g.ar, u: '#/glossary', body: g.w + ' ' + g.ar + ' ' + (g.ex || '') });
    });
    FAQ.forEach(function (f) {
      searchIndex.push({ t: f.q, s: 'سؤال شائع', u: '#/faq', body: f.q + ' ' + (f.a || '').replace(/<[^>]+>/g, ' ') });
    });
  }
  function norm(s) { return (s || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه'); }
  function openPalette() {
    $('#paletteBack').classList.add('open');
    var inp = $('#paletteInput');
    inp.value = '';
    renderPalette('');
    setTimeout(function () { inp.focus(); }, 30);
  }
  function closePalette() { $('#paletteBack').classList.remove('open'); }
  function renderPalette(q) {
    var host = $('#paletteResults');
    if (!host) return;
    var nq = norm(q).trim();
    if (!nq) {
      host.innerHTML = '<div class="palette-empty">اكتب كلمة أو اسم درس. جرّب: present, أقسام الكلام, المقارنة.</div>';
      return;
    }
    var hits = searchIndex.filter(function (it) { return norm(it.body).indexOf(nq) !== -1; }).slice(0, 14);
    if (!hits.length) { host.innerHTML = '<div class="palette-empty">مفيش نتيجة للكلمة دي.</div>'; return; }
    host.innerHTML = hits.map(function (h) {
      return '<a class="palette-item" href="' + h.u + '"><b>' + h.t + '</b><span>' + h.s + '</span></a>';
    }).join('');
    $$('.palette-item', host).forEach(function (a) {
      a.addEventListener('click', function () { closePalette(); });
    });
  }

  /* ---------- النطق داخل المحتوى ---------- */
  function wireSpeak(root) {
    $$('[data-say]', root).forEach(function (b) {
      if (b.dataset.wired) return;
      b.dataset.wired = '1';
      b.addEventListener('click', function (e) {
        e.preventDefault();
        window.speakText(b.getAttribute('data-say'));
      });
    });
  }
  function wireFigures(root) {
    $$('.fig', root).forEach(function (f, i) {
      if (f.dataset.wired) return;
      f.dataset.wired = '1';
    });
  }

  /* ---------- قائمة الموبايل ---------- */
  function openNav() {
    $('#sidebar').classList.add('open');
    $('#navOverlay').classList.add('open');
    var b = $('#menuBtn'); if (b) b.setAttribute('aria-expanded', 'true');
  }
  function closeNav() {
    $('#sidebar').classList.remove('open');
    $('#navOverlay').classList.remove('open');
    var b = $('#menuBtn'); if (b) b.setAttribute('aria-expanded', 'false');
  }

  /* ---------- شريط القراءة ---------- */
  function updateReadBar() {
    var bar = $('#readBar');
    if (!bar) return;
    if (current.route !== 'lesson') { bar.style.width = '0'; return; }
    var doc = document.documentElement;
    var total = doc.scrollHeight - window.innerHeight;
    var pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
    bar.style.width = pct + '%';
  }
  function updateTocActive() {
    var links = $$('#lessonToc a');
    if (!links.length) return;
    var best = null;
    links.forEach(function (a) {
      var t = document.getElementById(a.getAttribute('data-toc'));
      if (t && t.getBoundingClientRect().top < 140) best = a;
    });
    links.forEach(function (a) { a.classList.toggle('active', a === best); });
  }


  /* ---------- تدريبات متنوعة ---------- */
  function normAns(s) {
    return String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?]/g, '').replace(/\s+/g, ' ').trim();
  }
  function renderDrills(n) {
    var host = $('#lessonDrills');
    if (!host) return;
    var items = DRILL[n] || [];
    if (!items.length) { host.innerHTML = ''; return; }
    var html = '<h2 id="drills-head">تدريبات متنوعة</h2>' +
      '<p class="drill-intro">نفس القواعد بس بأشكال مختلفة: توصيل، وتكميل، وترتيب. حلّها كلها قبل ما تروح للأسئلة.</p>';
    host.innerHTML = html + items.map(function (it, i) {
      return '<div class="drill" data-i="' + i + '"></div>';
    }).join('');
    items.forEach(function (it, i) {
      var el = host.querySelector('.drill[data-i="' + i + '"]');
      if (it.t === 'match') drillMatch(el, it);
      else if (it.t === 'fill') drillFill(el, it);
      else if (it.t === 'order') drillOrder(el, it);
    });
    buildToc();
  }

  function drillMatch(el, it) {
    var pairs = it.pairs || [];
    var left = pairs.map(function (p) { return p[0]; });
    var right = shuffle(pairs.map(function (p) { return p[1]; }));
    var sel = null, done = 0;
    el.innerHTML = '<div class="drill-q"><span class="drill-tag">توصيل</span>' + it.q + '</div>' +
      '<div class="match-grid"><div class="match-col"></div><div class="match-col"></div></div>';
    var cols = el.querySelectorAll('.match-col');
    left.forEach(function (t, i) {
      var b = document.createElement('button');
      b.className = 'match-item';
      b.type = 'button';
      b.textContent = t;
      b.dataset.k = i;
      b.addEventListener('click', function () {
        if (b.classList.contains('locked')) return;
        Array.prototype.forEach.call(cols[0].children, function (x) { x.classList.remove('sel'); });
        b.classList.add('sel');
        sel = b;
      });
      cols[0].appendChild(b);
    });
    right.forEach(function (t, j) {
      var b = document.createElement('button');
      b.className = 'match-item';
      b.type = 'button';
      b.textContent = t;
      b.dataset.k = j;
      b.addEventListener('click', function () {
        if (b.classList.contains('locked')) return;
        if (!sel) { b.classList.add('sel'); setTimeout(function () { b.classList.remove('sel'); }, 500); return; }
        var li = Number(sel.dataset.k);
        var okPair = pairs[li][1] === t;
        if (okPair) {
          sel.classList.add('locked', 'good');
          b.classList.add('locked', 'good');
          sel.classList.remove('sel');
          sel = null;
          done++;
          if (done === pairs.length) el.classList.add('solved');
        } else {
          [sel, b].forEach(function (x) {
            x.classList.add('bad');
            setTimeout(function () { x.classList.remove('bad', 'sel'); }, 400);
          });
          sel = null;
        }
      });
      cols[1].appendChild(b);
    });
  }

  function drillFill(el, it) {
    var accepted = (it.a || []).map(normAns);
    el.innerHTML = '<div class="drill-q"><span class="drill-tag">كمّل</span>' + it.q + '</div>' +
      '<div class="fill-row"><input class="fill-input" type="text" autocomplete="off" spellcheck="false" placeholder="' + (it.hint || 'اكتب الإجابة') + '">' +
      '<button class="btn small fill-check" type="button">تحقق</button></div>' +
      '<div class="qwhy" hidden></div>';
    var input = el.querySelector('.fill-input');
    var why = el.querySelector('.qwhy');
    function check() {
      var v = normAns(input.value);
      if (!v) return;
      why.hidden = false;
      if (accepted.indexOf(v) !== -1) {
        input.classList.add('good');
        input.classList.remove('bad');
        why.innerHTML = '<b>صح.</b> ' + (it.why || '');
        el.classList.add('solved');
      } else {
        input.classList.add('bad');
        why.innerHTML = '<b>مش دقيق.</b> ' + (it.why || '') + ' <span class="hint">جرّب تاني.</span>';
      }
    }
    el.querySelector('.fill-check').addEventListener('click', check);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
  }

  function drillOrder(el, it) {
    var answer = (it.a || '').split(' ').filter(Boolean);
    var words = shuffle(it.words || []);
    var chosen = [];
    el.innerHTML = '<div class="drill-q"><span class="drill-tag">رتّب</span>' + it.q + '</div>' +
      '<div class="order-slot"><span class="order-ph">اضغط الكلمات بالترتيب…</span></div>' +
      '<div class="order-words"></div>' +
      '<div class="btn-row" style="margin-top:10px"><button class="btn small order-check" type="button">تحقق</button></div>' +
      '<div class="qwhy" hidden></div>';
    var slot = el.querySelector('.order-slot');
    var pool = el.querySelector('.order-words');
    var why = el.querySelector('.qwhy');
    function paintSlot() {
      slot.innerHTML = '';
      if (!chosen.length) { slot.innerHTML = '<span class="order-ph">اضغط الكلمات بالترتيب…</span>'; return; }
      chosen.forEach(function (c, i) {
        var b = document.createElement('button');
        b.className = 'word-chip in-slot';
        b.type = 'button';
        b.textContent = c.w;
        b.addEventListener('click', function () {
          c.el.classList.remove('used');
          chosen.splice(i, 1);
          paintSlot();
        });
        slot.appendChild(b);
      });
    }
    words.forEach(function (w) {
      var b = document.createElement('button');
      b.className = 'word-chip';
      b.type = 'button';
      b.textContent = w;
      b.addEventListener('click', function () {
        if (b.classList.contains('used')) return;
        b.classList.add('used');
        chosen.push({ w: w, el: b });
        paintSlot();
      });
      pool.appendChild(b);
    });
    el.querySelector('.order-check').addEventListener('click', function () {
      var built = chosen.map(function (c) { return c.w; }).join(' ');
      why.hidden = false;
      if (normAns(built) === normAns(answer.join(' '))) {
        why.innerHTML = '<b>صح.</b> ' + (it.why || '');
        el.classList.add('solved');
      } else {
        why.innerHTML = '<b>مش صح لسه.</b> ' + (it.why || '') + ' <span class="hint">اضغط الكلمات في السطر عشان ترجعها وجرّب تاني.</span>';
      }
    });
  }

  /* ---------- ظهور هادئ للعناصر ---------- */
  function initReveal() {
    if (!('IntersectionObserver' in window)) return;
    if (store.get(LS.motion, 'on') === 'off') return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    var count = 0;
    $$('.fig, .lesson-body h2, .drill, .qcard, .track-card').forEach(function (el) {
      if (count++ > 60) return;
      if (el.classList.contains('in')) return;
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- التهيئة ---------- */
  function init() {
    buildNav();
    paintProgress();
    applyTheme();
    applyFontSize();
    applyFont();
    applyMotion();
    buildSearchIndex();

    window.addEventListener('hashchange', route);
    route();

    $('#menuBtn').addEventListener('click', function () {
      if ($('#sidebar').classList.contains('open')) closeNav(); else openNav();
    });
    $('#navOverlay').addEventListener('click', closeNav);
    var closeBtn = $('#closeNavBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeNav);
    $('#sidebar').addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && $('#sidebar').classList.contains('open')) closeNav();
    });

    $('#settingsBtn').addEventListener('click', function () {
      $('#settingsSheet').classList.add('open');
      $('#sheetBack').classList.add('open');
    });
    function closeSettings() {
      $('#settingsSheet').classList.remove('open');
      $('#sheetBack').classList.remove('open');
    }
    $('#closeSettings').addEventListener('click', closeSettings);
    $('#sheetBack').addEventListener('click', closeSettings);

    $('#segTheme').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      store.set(LS.theme, b.getAttribute('data-theme')); applyTheme();
    });
    $('#segFs').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      store.set(LS.fs, Number(b.getAttribute('data-fs'))); applyFontSize();
    });
    $('#segFont').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      store.set(LS.font, b.getAttribute('data-font')); applyFont();
    });
    $('#segMotion').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      store.set(LS.motion, b.getAttribute('data-motion')); applyMotion();
    });
    $('#resetProgress').addEventListener('click', function () {
      if (!confirm('تمسح كل تقدمك وإجاباتك؟ مش هينفع ترجعها.')) return;
      store.del(LS.prog); store.del(LS.quiz); store.del(LS.best); store.del(LS.last);
      progress = []; quizState = {}; paintProgress();
      alert('اتمسح. ابدأ من جديد.');
    });

    $('#searchTrigger').addEventListener('click', openPalette);
    $('#paletteBack').addEventListener('click', function (e) {
      if (e.target === $('#paletteBack')) closePalette();
    });
    $('#paletteInput').addEventListener('input', function (e) { renderPalette(e.target.value); });

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
      if (e.key === 'Escape') { closePalette(); closeSettings(); closeNav(); }
    });

    window.addEventListener('scroll', function () {
      updateReadBar();
      updateTocActive();
    }, { passive: true });

    // تلقائي: يقلب مع ساعة الجهاز
    setInterval(function () {
      if (store.get(LS.theme, 'auto') === 'auto') applyTheme();
    }, 60000);

    // أوفلاين
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
