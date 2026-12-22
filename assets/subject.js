/* Движок страницы предмета: навигация по заданиям, рендер теории/прототипов,
   графики функций (div.plot[data-plot]) и формулы KaTeX. Данные: window.SUBJECT, window.TASKS */
(function () {
  'use strict';
  var S = window.SUBJECT;
  var TASKS = (window.TASKS || []).slice().sort(function (a, b) { return a.n - b.n; });
  var KEY = S.storageKey;
  var nav = document.getElementById('task-nav');
  var main = document.getElementById('content');
  var sidebar = document.getElementById('sidebar');

  function loadDone() {
    try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) { return new Set(); }
  }
  var done = loadDone();
  function saveDone() { try { localStorage.setItem(KEY, JSON.stringify(Array.from(done))); } catch (e) {} }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pointsWord(n) { return n === 1 ? 'балл' : (n >= 2 && n <= 4 ? 'балла' : 'баллов'); }

  /* ---------- sidebar ---------- */
  function renderNav(current) {
    var h = '<div class="side-head"><b>' + esc(S.title) + '</b><small>' + esc(S.subtitle) + '</small></div>';
    h += '<a class="nav-item' + (current === 0 ? ' active' : '') + '" href="#overview"><span class="num">i</span><span class="t">Структура экзамена</span></a>';
    var lastPart = null;
    TASKS.forEach(function (t) {
      if (t.part !== lastPart) {
        h += '<div class="side-group">Часть ' + t.part + (t.part === 1 ? ' · краткий ответ' : ' · развёрнутый ответ') + '</div>';
        lastPart = t.part;
      }
      h += '<a class="nav-item' + (current === t.n ? ' active' : '') + '" href="#task-' + t.n + '">' +
        '<span class="num">' + t.n + '</span><span class="t">' + esc(t.title) + '</span>' +
        (done.has(t.n) ? '<span class="check">✓</span>' : '') + '</a>';
    });
    var pct = Math.round(done.size / TASKS.length * 100);
    h += '<div class="side-progress">Изучено ' + done.size + ' из ' + TASKS.length + '<div class="bar"><i style="width:' + pct + '%"></i></div></div>';
    nav.innerHTML = h;
  }

  /* ---------- views ---------- */
  function overview() {
    var rows = TASKS.map(function (t) {
      return '<tr class="link-row" data-go="' + t.n + '"><td><b>' + t.n + '</b></td><td>' + esc(t.title) +
        '<br><small class="lead">' + esc(t.topic) + '</small></td><td>' + (t.part === 1 ? 'краткий' : 'развёрнутый') +
        '</td><td>' + t.points + '</td><td>' + t.prototypes.length + '</td><td>' + (done.has(t.n) ? '✓' : '') + '</td></tr>';
    }).join('');
    return '<div class="task-head"><div class="task-badge">i</div><div class="grow"><h1>' + esc(S.title) + '</h1>' +
      '<div class="chips"><span class="tag">' + esc(S.subtitle) + '</span></div></div></div>' +
      '<section class="block">' + S.overview + '</section>' +
      '<section class="block"><h2>Все задания</h2><div class="table-wrap"><table><thead><tr><th>№</th><th>Тема</th><th>Ответ</th><th>Баллы</th><th>Прототипов</th><th>Изучено</th></tr></thead><tbody>' +
      rows + '</tbody></table></div></section>';
  }

  function taskView(t) {
    var i = TASKS.indexOf(t);
    var prev = TASKS[i - 1], next = TASKS[i + 1];
    var protos = t.prototypes.map(function (p, k) {
      return '<article class="proto" id="p' + t.n + '-' + (k + 1) + '"><div class="proto-head"><span class="pn">' + t.n + '.' + (k + 1) +
        '</span><h3>' + p.title + '</h3></div><div class="problem">' + p.problem + '</div>' +
        '<details class="solution"><summary>Решение</summary><div class="sol-body">' + p.solution +
        '<div class="answer">' + p.answer + '</div></div></details></article>';
    }).join('');
    var isDone = done.has(t.n);
    return '<div class="task-head"><div class="task-badge">' + t.n + '</div><div class="grow"><h1>' + esc(t.title) + '</h1>' +
      '<div class="chips"><span class="tag">Часть ' + t.part + '</span><span class="tag">' + t.points + ' ' + pointsWord(t.points) +
      '</span><span class="tag">' + t.prototypes.length + ' прототипов</span></div></div>' +
      '<button class="done-btn' + (isDone ? ' on' : '') + '" id="done-btn" type="button">' + (isDone ? '✓ Изучено' : 'Отметить как изученное') + '</button></div>' +
      '<section class="block"><h2>📘 Теория</h2>' + t.theory + '</section>' +
      '<section class="block"><h2>🧩 Прототипы и решения</h2><p class="lead">Попробуйте решить сами, затем откройте решение.</p>' + protos + '</section>' +
      '<div class="pager">' +
      (prev ? '<a href="#task-' + prev.n + '"><small>← Задание ' + prev.n + '</small>' + esc(prev.title) + '</a>' : '<a href="#overview"><small>←</small>Структура экзамена</a>') +
      (next ? '<a class="next" href="#task-' + next.n + '"><small>Задание ' + next.n + ' →</small>' + esc(next.title) + '</a>' : '<span style="flex:1"></span>') +
      '</div>';
  }

  /* ---------- plots ---------- */
  function compile(expr) {
    /* выражения пишутся автором сайта в файлах данных */
    return new Function('x', 'with (Math) { return (' + expr + '); }');
  }
  function renderPlot(el) {
    var c;
    try { c = JSON.parse(el.getAttribute('data-plot')); } catch (e) { return; }
    var x0 = c.x[0], x1 = c.x[1], y0 = c.y[0], y1 = c.y[1], u = c.unit || 26;
    var W = (x1 - x0) * u, H = (y1 - y0) * u;
    var sx = function (x) { return ((x - x0) * u).toFixed(2); };
    var sy = function (y) { return ((y1 - y) * u).toFixed(2); };
    var o = [];
    for (var gx = Math.ceil(x0); gx <= x1; gx++) o.push('<line class="g" x1="' + sx(gx) + '" y1="0" x2="' + sx(gx) + '" y2="' + H + '"/>');
    for (var gy = Math.ceil(y0); gy <= y1; gy++) o.push('<line class="g" x1="0" y1="' + sy(gy) + '" x2="' + W + '" y2="' + sy(gy) + '"/>');
    var ox = (x0 <= 0 && x1 >= 0) ? sx(0) : null, oy = (y0 <= 0 && y1 >= 0) ? sy(0) : null;
    if (oy !== null) {
      o.push('<line class="ax" x1="0" y1="' + oy + '" x2="' + W + '" y2="' + oy + '"/>');
      o.push('<path class="ax" fill="none" d="M' + (W - 8) + ' ' + (oy - 4) + ' L' + W + ' ' + oy + ' L' + (W - 8) + ' ' + (+oy + 4) + '"/>');
      o.push('<text x="' + (W - 10) + '" y="' + (oy - 8) + '" class="lbl">' + esc(c.xlab || 'x') + '</text>');
    }
    if (ox !== null) {
      o.push('<line class="ax" x1="' + ox + '" y1="0" x2="' + ox + '" y2="' + H + '"/>');
      o.push('<path class="ax" fill="none" d="M' + (ox - 4) + ' 8 L' + ox + ' 0 L' + (+ox + 4) + ' 8"/>');
      o.push('<text x="' + (+ox + 8) + '" y="12" class="lbl">' + esc(c.ylab || 'y') + '</text>');
    }
    if (ox !== null && oy !== null) {
      o.push('<text x="' + (+ox - 11) + '" y="' + (+oy + 14) + '">0</text>');
      if (c.xone !== false) o.push('<text x="' + (+sx(1) - 3) + '" y="' + (+oy + 14) + '">1</text>');
      (c.xticks || []).forEach(function (t) {
        o.push('<line class="ax" x1="' + sx(t[0]) + '" y1="' + (oy - 4) + '" x2="' + sx(t[0]) + '" y2="' + (+oy + 4) + '"/>');
        o.push('<text x="' + (+sx(t[0]) - 8) + '" y="' + (+oy + 16) + '">' + esc(t[1]) + '</text>');
      });
      o.push('<text x="' + (+ox - 11) + '" y="' + (+sy(1) + 4) + '">1</text>');
    }
    (c.fns || []).forEach(function (fn, idx) {
      var f = compile(fn.f || fn), d = '', pen = false, py = null, N = 600;
      var lo = fn.from !== undefined ? fn.from : x0, hi = fn.to !== undefined ? fn.to : x1;
      for (var k = 0; k <= N; k++) {
        var x = lo + (hi - lo) * k / N, y;
        try { y = f(x); } catch (e) { y = NaN; }
        var ok = isFinite(y) && y > y0 - 2 && y < y1 + 2;
        if (ok && pen && py !== null && Math.abs(y - py) > (y1 - y0)) pen = false;
        if (ok) { d += (pen ? 'L' : 'M') + sx(x) + ' ' + sy(y); pen = true; py = y; } else { pen = false; py = null; }
      }
      o.push('<path class="' + (fn.cls || (idx ? 'c2' : 'c1')) + '" d="' + d + '"/>');
    });
    (c.vlines || []).forEach(function (v) { o.push('<line class="c2 dash" x1="' + sx(v) + '" y1="0" x2="' + sx(v) + '" y2="' + H + '"/>'); });
    (c.pts || []).forEach(function (p) { o.push('<circle class="pt" cx="' + sx(p[0]) + '" cy="' + sy(p[1]) + '" r="3.6"/>'); });
    (c.holes || []).forEach(function (p) { o.push('<circle class="hole" cx="' + sx(p[0]) + '" cy="' + sy(p[1]) + '" r="4"/>'); });
    (c.labels || []).forEach(function (l) { o.push('<text class="lbl" x="' + sx(l[0]) + '" y="' + sy(l[1]) + '">' + esc(l[2]) + '</text>'); });
    el.innerHTML = '<svg viewBox="-2 -2 ' + (W + 4) + ' ' + (H + 4) + '" width="' + (W + 4) + '" role="img" aria-label="График">' +
      o.join('') + '</svg>';
  }

  function typeset() {
    main.querySelectorAll('.plot[data-plot]').forEach(renderPlot);
    if (window.renderMathInElement) {
      window.renderMathInElement(main, {
        delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
        throwOnError: false
      });
    }
  }

  /* ---------- routing ---------- */
  function route() {
    var m = location.hash.match(/^#task-(\d+)/);
    var t = m ? TASKS.filter(function (x) { return x.n === +m[1]; })[0] : null;
    renderNav(t ? t.n : 0);
    main.innerHTML = t ? taskView(t) : overview();
    document.title = (t ? 'Задание ' + t.n + '. ' + t.title + ' — ' : '') + S.title + ' — ЕГЭ 2027';
    typeset();
    sidebar.classList.remove('open');
    window.scrollTo(0, 0);
  }

  main.addEventListener('click', function (e) {
    var row = e.target.closest('tr[data-go]');
    if (row) { location.hash = '#task-' + row.getAttribute('data-go'); return; }
    if (e.target.id === 'done-btn') {
      var n = +location.hash.match(/^#task-(\d+)/)[1];
      if (done.has(n)) done.delete(n); else done.add(n);
      saveDone();
      e.target.classList.toggle('on', done.has(n));
      e.target.textContent = done.has(n) ? '✓ Изучено' : 'Отметить как изученное';
      renderNav(n);
    }
  });
  document.getElementById('menu-btn').addEventListener('click', function () { sidebar.classList.toggle('open'); });
  window.addEventListener('hashchange', route);
  route();
})();
