/* Mirror of the inline script in index.html. */
(function () {
  'use strict';
  var FILES = [
    { id: 'home', name: 'home.tsx', color: '#4fc3f7', badge: 'TSX', lang: 'TypeScript React', hint: 'Hero, roles, stats' },
    { id: 'about', name: 'about.html', color: '#e34c26', badge: '</>', lang: 'HTML', hint: 'Who Stephen is' },
    { id: 'projects', name: 'projects.js', color: '#f1e05a', badge: 'JS', lang: 'JavaScript', hint: 'MindLink and client work' },
    { id: 'skills', name: 'skills.json', color: '#dcdcaa', badge: '{}', lang: 'JSON', hint: 'Mobile, backend, data, IT support' },
    { id: 'experience', name: 'experience.ts', color: '#3178c6', badge: 'TS', lang: 'TypeScript', hint: 'Cly, freelance, support, degree' },
    { id: 'contact', name: 'contact.css', color: '#a074c4', badge: '#', lang: 'CSS', hint: 'Email, phone, GitHub' },
    { id: 'readme', name: 'README.md', color: '#9a9a9a', badge: 'M', lang: 'Markdown', hint: 'Short version and links' }
  ];
  var closed = {};
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var editor = document.getElementById('editor');
  var tabbar = document.getElementById('tabbar');
  var fileList = document.getElementById('file-list');
  var breadcrumb = document.getElementById('breadcrumb');
  var statusFile = document.getElementById('status-file');
  var current = 'home';
  var drawerFileList = document.getElementById('drawer-file-list');

  FILES.forEach(function (f) {
    var tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'tab';
    tab.dataset.file = f.id;
    tab.setAttribute('role', 'tab');
    tab.innerHTML = '<span class="badge" style="background:' + f.color + '">' + f.badge + '</span>' + f.name + '<span class="close" title="Close tab" aria-hidden="true">&#10005;</span>';
    tab.addEventListener('click', function (ev) {
      if (ev.target.classList.contains('close')) { closeTab(f.id); return; }
      openFile(f.id);
    });
    tabbar.appendChild(tab);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'file-btn';
    btn.dataset.file = f.id;
    btn.innerHTML = '<span class="badge" style="background:' + f.color + '">' + f.badge + '</span>' + f.name;
    btn.addEventListener('click', function () { openFile(f.id); });
    fileList.appendChild(btn);

    var dBtn = document.createElement('button');
    dBtn.type = 'button';
    dBtn.className = 'drawer-file';
    dBtn.dataset.file = f.id;
    dBtn.innerHTML = '<span class="badge" style="background:' + f.color + '">' + f.badge + '</span>' + f.name + '<span class="active-dot" aria-hidden="true"></span>';
    dBtn.addEventListener('click', function () { openFile(f.id); closeDrawer(); });
    if (drawerFileList) drawerFileList.appendChild(dBtn);
  });

  function closeTab(id) {
    if (id === 'home') return;
    closed[id] = true;
    tabbar.querySelectorAll('.tab').forEach(function (t) { if (t.dataset.file === id) t.style.display = 'none'; });
    if (current === id) openFile('home');
  }
  function openFile(id) {
    current = id;
    delete closed[id];
    tabbar.querySelectorAll('.tab').forEach(function (t) { if (t.dataset.file === id) t.style.display = ''; });
    var file = FILES.filter(function (f) { return f.id === id; })[0];
    FILES.forEach(function (f) {
      var pane = document.getElementById('pane-' + f.id);
      if (pane) pane.classList.toggle('active', f.id === id);
    });
    tabbar.querySelectorAll('.tab').forEach(function (t) {
      var on = t.dataset.file === id;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
    fileList.querySelectorAll('.file-btn').forEach(function (b) {
      b.classList.toggle('active', b.dataset.file === id);
    });
    if (drawerFileList) drawerFileList.querySelectorAll('.drawer-file').forEach(function (b) {
      b.classList.toggle('active', b.dataset.file === id);
    });
    var mobileFile = document.getElementById('mobile-file');
    if (mobileFile) mobileFile.textContent = file.name;
    breadcrumb.innerHTML = '&#128193; stephen-kimanzi &nbsp;&gt;&nbsp; &#128193; src &nbsp;&gt;&nbsp; <span class="badge" style="background:' + file.color + ';width:17px;height:17px;border-radius:3px;display:inline-flex;align-items:center;justify-content:center;font-size:8.5px;font-weight:700;color:#111;vertical-align:-3px">' + file.badge + '</span> <b>' + file.name + '</b>';
    statusFile.textContent = file.lang;
    editor.scrollTop = 0;
    observeReveals();
    buildGutter(); buildMinimap(); updatePos();
    if (window.history && history.replaceState) history.replaceState(null, '', '#' + id);
  }

  document.querySelectorAll('[data-goto]').forEach(function (el) {
    el.addEventListener('click', function () { openFile(el.dataset.goto); });
  });

  var observer = null;
  function observeReveals() {
    var items = document.querySelectorAll('#pane-' + current + ' .reveal:not(.in)');
    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); }
      });
    }, { root: editor, threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* Typewriter */
  var phrases = [
    'Building mobile apps',
    'Keeping systems running',
    'Building MindLink',
    'Supporting users in Thika and Nairobi'
  ];
  var tw = document.getElementById('typewriter');
  if (reduced) {
    tw.textContent = phrases[0];
  } else {
    var pi = 0, ci = 0, deleting = false;
    (function tick() {
      var phrase = phrases[pi];
      ci += deleting ? -1 : 1;
      tw.textContent = phrase.slice(0, ci);
      var wait = deleting ? 34 : 68;
      if (!deleting && ci === phrase.length) { wait = 1900; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; wait = 420; }
      setTimeout(tick, wait);
    })();
  }

  /* Live clock, Nairobi time */
  var clock = document.getElementById('clock');
  function updateClock() {
    try {
      clock.textContent = new Date().toLocaleTimeString('en-GB', {
        timeZone: 'Africa/Nairobi', hour: '2-digit', minute: '2-digit', second: '2-digit'
      }) + ' EAT';
    } catch (e) {
      clock.textContent = new Date().toLocaleTimeString('en-GB');
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* Contact form: compose in the visitor email app, nothing sent from page */
  var form = document.getElementById('contact-form');
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();
    var subject = encodeURIComponent('Portfolio enquiry from ' + name);
    var body = encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')');
    window.location.href = 'mailto:stephenkimanzi3022@gmail.com?subject=' + subject + '&body=' + body;
  });

  /* Ask about Stephen: preset and free text answers from portfolio facts */
  var QA = [
    { q: 'What does Stephen do?', a: 'He builds mobile apps with React Native and TypeScript, with Node.js backends. He also does IT support, four years of it. Right now he is an industrial intern at Cly Technologies and freelances for a US client.' },
    { q: 'Is he available?', a: 'Yes. He is open to remote software roles, or IT support roles around Thika and Nairobi. He can start immediately and is comfortable with rotating shifts.' },
    { q: 'What is MindLink?', a: 'His flagship project: a mental wellness app where Mia, an AI companion, answers using your logged mood, sleep and journal data. It is in development and not on the app stores yet. Code: github.com/ibeStephen/mindlink' },
    { q: 'How do I reach him?', a: 'Email stephenkimanzi3022@gmail.com or call +254 799 155 636. His code is at github.com/ibeStephen.' },
    { q: 'What has he built?', a: 'MindLink, Thika Prestige Motors inventory site with admin panel, The Vault nightclub site, Malkan Nutritive Herbs storefront with M-Pesa ordering, Smart Attendance RFID system, and Routine Builder. Open projects.js for details.' }
  ];
  var panel = document.getElementById('ask-panel');
  var askBody = document.getElementById('ask-body');
  var askChips = document.getElementById('ask-chips');
  function askSay(text, me) {
    var div = document.createElement('div');
    div.className = 'msg' + (me ? ' me' : '');
    var span = document.createElement('span');
    span.textContent = text;
    div.appendChild(span);
    askBody.appendChild(div);
    askBody.scrollTop = askBody.scrollHeight;
  }
  function answerFor(text) {
    var t = text.toLowerCase();
    if (/mindlink|mia|wellness/.test(t)) return QA[2].a;
    if (/availab|start|hire|job|role|shift|remote|relocat/.test(t)) return QA[1].a + ' Email stephenkimanzi3022@gmail.com to talk.';
    if (/contact|email|phone|reach|call|whatsapp/.test(t)) return QA[3].a;
    if (/project|built|build|work|portfolio|app/.test(t)) return QA[4].a;
    if (/skill|stack|tech|react|node|support|cabling|network|printer/.test(t)) return 'Mobile: React Native, Expo, TypeScript. Backend: Node, Express, PHP, REST APIs. Data: MongoDB, PostgreSQL, MySQL, Supabase, Firebase. IT support: desktop setup, troubleshooting, printers, Wi-Fi and LAN, structured cabling, backups, user training. Full list in skills.json.';
    if (/education|degree|university|study|gretsa|school/.test(t)) return 'BSc Computer Science, Gretsa University in Thika. He was Secretary General of the Developer Club there, and Cisco and HarvardX courses are in progress.';
    if (/experience|cly|intern|freelance|client/.test(t)) return 'Industrial intern at Cly Technologies, freelance React Native developer for a US client, and four years of practical IT support. Timeline is in experience.ts.';
    if (/where|location|based|thika|nairobi|kenya/.test(t)) return 'Based in Thika, Kenya (EAT, UTC+3). Available on site around Thika, Kiambu and Nairobi, and remote for software roles.';
    if (/resume|cv/.test(t)) return 'There is a printable resume linked in the explorer as resume.pdf, and on the home page. It opens resume.html, which you can print to PDF.';
    if (/salary|pay|rate|cost/.test(t)) return 'That is a conversation for Stephen directly. Email stephenkimanzi3022@gmail.com with the role details.';
    if (/hello|hi|hey/.test(t)) return 'Hello. Ask me about his skills, projects, availability or how to reach him.';
    return 'I only know what is on this portfolio. Try asking about skills, MindLink, projects, experience, availability or contact details. For anything else, email stephenkimanzi3022@gmail.com.';
  }
  QA.forEach(function (item) {
    var chip = document.createElement('button');
    chip.type = 'button';
    chip.textContent = item.q;
    chip.addEventListener('click', function () { askSay(item.q, true); setTimeout(function () { askSay(item.a); }, 250); });
    askChips.appendChild(chip);
  });
  function toggleAsk(force) {
    var open = typeof force === 'boolean' ? force : !panel.classList.contains('open');
    panel.classList.toggle('open', open);
    if (open) document.getElementById('ask-input').focus();
  }
  var askOpen = document.getElementById('ask-open');
  if (askOpen) askOpen.addEventListener('click', function () { toggleAsk(); });
  document.getElementById('ask-close').addEventListener('click', function () { toggleAsk(false); });
  document.getElementById('ask-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var input = document.getElementById('ask-input');
    var text = input.value.trim();
    if (!text) return;
    askSay(text, true);
    input.value = '';
    setTimeout(function () { askSay(answerFor(text)); }, 300);
  });

  /* Keyboard: Ctrl/Cmd + number keys switch files, like editor tabs */
  document.addEventListener('keydown', function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && /^[1-7]$/.test(ev.key)) {
      ev.preventDefault();
      openFile(FILES[Number(ev.key) - 1].id);
    }
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'p') { ev.preventDefault(); openPalette(); }
    if (ev.ctrlKey && ev.key === '`') { ev.preventDefault(); toggleTerminal(); }
    if ((ev.ctrlKey || ev.metaKey) && ev.shiftKey && ev.key.toLowerCase() === 'f') { ev.preventDefault(); showPanel('search'); }
    if ((ev.ctrlKey || ev.metaKey) && ev.shiftKey && ev.key.toLowerCase() === 'e') { ev.preventDefault(); showPanel('explorer'); }
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'b') { ev.preventDefault(); toggleSidebar(); }
    if (ev.key === 'Escape') { panel.classList.remove('open'); closePalette(); closeDrawer(); }
  });


  /* Gutter, minimap, position */
  var gutter = document.getElementById('gutter');
  var minimap = document.getElementById('minimap');
  var minimapView = document.getElementById('minimap-view');
  function buildGutter() {
    var h = editor.scrollHeight;
    var lines = Math.max(30, Math.ceil(h / 24));
    var html = '';
    for (var i = 1; i <= lines; i++) html += '<div>' + i + '</div>';
    gutter.innerHTML = html;
    gutter.scrollTop = editor.scrollTop;
  }
  function buildMinimap() {
    minimap.querySelectorAll('.bar').forEach(function (b) { b.remove(); });
    var seed = current.length * 7;
    for (var i = 0; i < 64; i++) {
      var bar = document.createElement('div');
      bar.className = 'bar' + (i % 13 === 0 ? ' pink' : i % 7 === 0 ? ' cyan' : '');
      bar.style.width = (28 + ((seed + i * 37) % 62)) + '%';
      minimap.appendChild(bar);
    }
    updateMinimap();
  }
  function updateMinimap() {
    var total = Math.max(1, editor.scrollHeight - editor.clientHeight);
    var frac = editor.scrollTop / total;
    var viewH = Math.max(28, minimap.clientHeight * editor.clientHeight / Math.max(1, editor.scrollHeight));
    minimapView.style.height = viewH + 'px';
    minimapView.style.top = (frac * (minimap.clientHeight - viewH)) + 'px';
  }
  function updatePos() {
    var el = document.getElementById('status-pos');
    if (el) el.textContent = 'Ln ' + (1 + Math.floor(editor.scrollTop / 24)) + ', Col 1';
  }
  editor.addEventListener('scroll', function () {
    gutter.scrollTop = editor.scrollTop;
    updateMinimap(); updatePos();
  });
  minimap.addEventListener('click', function (ev) {
    var rect = minimap.getBoundingClientRect();
    var frac = (ev.clientY - rect.top) / rect.height;
    editor.scrollTo({ top: frac * (editor.scrollHeight - editor.clientHeight), behavior: reduced ? 'auto' : 'smooth' });
  });

  /* Side panels */
  function showPanel(name) {
    document.querySelectorAll('.side-panel').forEach(function (pn) {
      pn.classList.toggle('active', pn.id === 'panel-' + name);
    });
    document.querySelectorAll('.rail button[data-panel]').forEach(function (b) {
      b.classList.toggle('active', b.dataset.panel === name);
    });
    if (name === 'search') document.getElementById('search-input').focus();
  }
  document.querySelectorAll('.rail button[data-panel]').forEach(function (b) {
    b.addEventListener('click', function () { showPanel(b.dataset.panel); });
  });
  document.getElementById('rail-ask').addEventListener('click', function () { toggleAsk(); });
  document.querySelectorAll('[data-run]').forEach(function (a) {
    a.addEventListener('click', function (ev) { ev.preventDefault(); openFile(a.dataset.run); });
  });

  /* Explorer src collapse */
  var srcToggle = document.getElementById('src-toggle');
  function toggleSrc() {
    var open = srcToggle.getAttribute('aria-expanded') !== 'false';
    srcToggle.setAttribute('aria-expanded', open ? 'false' : 'true');
    srcToggle.innerHTML = (open ? '&#9656;' : '&#9662;') + ' src';
    fileList.style.display = open ? 'none' : '';
  }
  srcToggle.addEventListener('click', toggleSrc);
  srcToggle.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggleSrc(); } });

  /* Search panel */
  var SEARCH_INDEX = [
    ['MindLink', 'projects', 'AI wellness app, Mia, GPT-4o, ten screens'],
    ['Thika Prestige Motors', 'projects', 'Vehicle inventory site and admin panel'],
    ['The Vault', 'projects', 'Nightclub site built at Cly Technologies'],
    ['Malkan Nutritive Herbs', 'projects', 'Storefront with M-Pesa Daraja ordering'],
    ['Smart Attendance', 'projects', 'RFID attendance system'],
    ['Routine Builder', 'projects', 'React Native habit tracker'],
    ['React Native and Expo', 'skills', 'Mobile development, TypeScript'],
    ['Node and Express APIs', 'skills', 'Backends, JWT, MongoDB Atlas'],
    ['Structured cabling', 'skills', 'IT support, LAN, Wi-Fi, printers'],
    ['Cly Technologies internship', 'experience', 'Client websites, PHP and MySQL'],
    ['Freelance for a US client', 'experience', 'Remote React Native work'],
    ['Gretsa University', 'experience', 'BSc Computer Science, Developer Club'],
    ['Availability', 'contact', 'Can start immediately, shifts welcome'],
    ['Email and phone', 'contact', 'stephenkimanzi3022@gmail.com']
  ];
  var searchInput = document.getElementById('search-input');
  var searchResults = document.getElementById('search-results');
  searchInput.addEventListener('input', function () {
    var q = searchInput.value.trim().toLowerCase();
    searchResults.innerHTML = '';
    if (!q) { searchResults.innerHTML = '<p>Type to search projects, skills and experience.</p>'; return; }
    var hits = SEARCH_INDEX.filter(function (r) { return (r[0] + ' ' + r[2]).toLowerCase().indexOf(q) > -1; });
    if (!hits.length) { searchResults.innerHTML = '<p>No results for that. Try MindLink or support.</p>'; return; }
    hits.forEach(function (r) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'result-btn';
      b.innerHTML = r[0] + '<small>' + r[2] + '</small>';
      b.addEventListener('click', function () { openFile(r[1]); });
      searchResults.appendChild(b);
    });
  });

  /* Terminal */
  var terminal = document.getElementById('terminal');
  var termBody = document.getElementById('term-body');
  var termInput = document.getElementById('term-input');
  function termPrint(text) {
    termBody.textContent += text + '\n';
    termBody.scrollTop = termBody.scrollHeight;
  }
  function toggleTerminal(force) {
    var open = typeof force === 'boolean' ? force : !terminal.classList.contains('open');
    terminal.classList.toggle('open', open);
    if (open && !termBody.textContent) {
      termPrint('Stephen Kimanzi portfolio terminal. Type help to see commands.');
    }
    if (open) termInput.focus();
  }
  document.getElementById('term-close').addEventListener('click', function () { toggleTerminal(false); });
  document.getElementById('run-terminal').addEventListener('click', function (ev) { ev.preventDefault(); toggleTerminal(true); });
  document.getElementById('term-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var raw = termInput.value.trim();
    termInput.value = '';
    if (!raw) return;
    termPrint('stephen@thika:~/portfolio$ ' + raw);
    var cmd = raw.toLowerCase();
    if (cmd === 'help') termPrint('Commands: whoami, projects, skills, contact, hire, resume, open <file>, clear, exit');
    else if (cmd === 'whoami') termPrint('Stephen Kimanzi. React Native developer and IT support practitioner, Thika, Kenya.');
    else if (cmd === 'projects') { termPrint('Opening projects.js'); openFile('projects'); }
    else if (cmd === 'skills') { termPrint('Opening skills.json'); openFile('skills'); }
    else if (cmd === 'contact' || cmd === 'hire') { termPrint('Email stephenkimanzi3022@gmail.com, phone +254 799 155 636. Can start immediately.'); openFile('contact'); }
    else if (cmd === 'resume') { termPrint('Opening resume in a new tab.'); window.open('resume.html', '_blank'); }
    else if (cmd.indexOf('open ') === 0) {
      var target = cmd.slice(5).replace(/\.(tsx|html|js|json|ts|css|md)$/, '');
      if (FILES.some(function (f) { return f.id === target; })) { openFile(target); termPrint('Opened ' + target); }
      else termPrint('No file called ' + target + '. Try open projects');
    }
    else if (cmd === 'clear') termBody.textContent = '';
    else if (cmd === 'exit') toggleTerminal(false);
    else if (cmd === 'sudo hire stephen') termPrint('Permission granted. Email stephenkimanzi3022@gmail.com to proceed.');
    else termPrint('Command not found: ' + raw + '. Type help.');
  });

  /* Settings toggles */
  function bindToggle(id, fn) {
    var b = document.getElementById(id);
    b.addEventListener('click', function () {
      var on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? 'On' : 'Off';
      fn(on);
    });
  }
  bindToggle('set-minimap', function (on) { document.body.classList.toggle('no-minimap', !on); });
  bindToggle('set-gutter', function (on) { document.body.classList.toggle('no-gutter', !on); });
  bindToggle('set-font', function (on) { document.body.classList.toggle('big-font', on); buildGutter(); });
  document.getElementById('set-terminal').addEventListener('click', function () { toggleTerminal(true); });

  /* Command palette, Ctrl P */
  var paletteBack = document.getElementById('palette-back');
  var paletteInput = document.getElementById('palette-input');
  var paletteList = document.getElementById('palette-list');
  var paletteSel = 0, paletteItems = [];
  var COMMANDS = FILES.map(function (f) { return { label: f.name, hint: f.hint, run: function () { openFile(f.id); } }; }).concat([
    { label: 'Open resume', hint: 'Printable resume, new tab', run: function () { window.open('resume.html', '_blank'); } },
    { label: 'Toggle terminal', hint: 'Ctrl backtick', run: function () { toggleTerminal(); } },
    { label: 'Ask about Stephen', hint: 'Rule based helper panel', run: function () { toggleAsk(true); } },
    { label: 'Search portfolio', hint: 'Ctrl Shift F', run: function () { showPanel('search'); } },
    { label: 'Source control', hint: 'Public repositories', run: function () { showPanel('source'); } },
    { label: 'Extensions', hint: 'Tools in the workflow', run: function () { showPanel('extensions'); } },
    { label: 'Settings', hint: 'Minimap, line numbers, text size', run: function () { showPanel('settings'); } },
    { label: 'Copy email address', hint: 'stephenkimanzi3022@gmail.com', run: function () { copyEmail(); } },
    { label: 'View MindLink code', hint: 'github.com/ibeStephen/mindlink', run: function () { window.open('https://github.com/ibeStephen/mindlink', '_blank'); } }
  ]);
  function renderPalette() {
    var q = paletteInput.value.trim().toLowerCase();
    paletteItems = COMMANDS.filter(function (c) { return !q || (c.label + ' ' + c.hint).toLowerCase().indexOf(q) > -1; });
    paletteSel = Math.min(paletteSel, Math.max(0, paletteItems.length - 1));
    paletteList.innerHTML = '';
    if (!paletteItems.length) { paletteList.innerHTML = '<div class="palette-item">No matching files or commands</div>'; return; }
    paletteItems.forEach(function (c, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'palette-item' + (i === paletteSel ? ' sel' : '');
      b.innerHTML = '<span>' + c.label + '</span><small>' + c.hint + '</small>';
      b.addEventListener('click', function () { closePalette(); c.run(); });
      b.addEventListener('mousemove', function () { paletteSel = i; renderPalette(); });
      paletteList.appendChild(b);
    });
  }
  function openPalette() {
    paletteBack.classList.add('open');
    paletteInput.value = ''; paletteSel = 0;
    renderPalette();
    paletteInput.focus();
  }
  function closePalette() { paletteBack.classList.remove('open'); }
  paletteInput.addEventListener('input', function () { paletteSel = 0; renderPalette(); });
  paletteInput.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowDown') { ev.preventDefault(); paletteSel = Math.min(paletteSel + 1, paletteItems.length - 1); renderPalette(); }
    if (ev.key === 'ArrowUp') { ev.preventDefault(); paletteSel = Math.max(paletteSel - 1, 0); renderPalette(); }
    if (ev.key === 'Enter' && paletteItems[paletteSel]) { var c = paletteItems[paletteSel]; closePalette(); c.run(); }
  });
  paletteBack.addEventListener('click', function (ev) { if (ev.target === paletteBack) closePalette(); });
  document.getElementById('palette-open').addEventListener('click', openPalette);
  var mPalette = document.getElementById('m-palette');
  if (mPalette) mPalette.addEventListener('click', openPalette);
  var mAsk = document.getElementById('m-ask');
  if (mAsk) mAsk.addEventListener('click', function () { toggleAsk(true); });
  var mTerm = document.getElementById('m-terminal');
  if (mTerm) mTerm.addEventListener('click', function () { toggleTerminal(); });

  function copyEmail() {
    var done = function () {
      var b = document.getElementById('copy-email');
      if (b) { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy email'; }, 1600); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText('stephenkimanzi3022@gmail.com').then(done, done);
    else done();
  }
  var copyBtn = document.getElementById('copy-email');
  if (copyBtn) copyBtn.addEventListener('click', copyEmail);

  /* Menu bar */
  var MENUS = {
    File: [['Quick open', 'Ctrl+P', openPalette], ['Open resume', '', function () { window.open('resume.html', '_blank'); }], ['Copy email address', '', copyEmail]],
    Edit: [['Search portfolio', 'Ctrl+Shift+F', function () { showPanel('search'); }], ['Ask about Stephen', '', function () { toggleAsk(true); }]],
    View: [['Explorer', 'Ctrl+Shift+E', function () { showPanel('explorer'); }], ['Extensions', '', function () { showPanel('extensions'); }], ['Settings', '', function () { showPanel('settings'); }], ['Toggle minimap', '', function () { document.getElementById('set-minimap').click(); }]],
    Go: FILES.map(function (f) { return [f.name, '', function () { openFile(f.id); }]; }),
    Run: [['View projects', '', function () { openFile('projects'); }], ['Contact Stephen', '', function () { openFile('contact'); }]],
    Terminal: [['New terminal', 'Ctrl+`', function () { toggleTerminal(true); }], ['Close terminal', '', function () { toggleTerminal(false); }]],
    Help: [['README.md', '', function () { openFile('readme'); }], ['Ask about Stephen', '', function () { toggleAsk(true); }]]
  };
  var menubar = document.getElementById('menubar');
  var openMenu = null;
  Object.keys(MENUS).forEach(function (name) {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.textContent = name;
    var drop = document.createElement('div');
    drop.className = 'menu-drop';
    MENUS[name].forEach(function (item) {
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<span>' + item[0] + '</span>' + (item[1] ? '<kbd>' + item[1] + '</kbd>' : '');
      b.addEventListener('click', function () { drop.classList.remove('open'); btn.classList.remove('open'); openMenu = null; item[2](); });
      drop.appendChild(b);
    });
    btn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var was = drop.classList.contains('open');
      document.querySelectorAll('.menu-drop').forEach(function (d) { d.classList.remove('open'); });
      document.querySelectorAll('#menubar > button').forEach(function (x) { x.classList.remove('open'); });
      if (!was) {
        drop.style.left = btn.offsetLeft + 'px';
        drop.classList.add('open'); btn.classList.add('open'); openMenu = drop;
      }
    });
    menubar.appendChild(btn);
    menubar.appendChild(drop);
  });
  document.addEventListener('click', function () {
    document.querySelectorAll('.menu-drop').forEach(function (d) { d.classList.remove('open'); });
    document.querySelectorAll('#menubar > button').forEach(function (x) { x.classList.remove('open'); });
  });

  /* Status bar actions */
  document.getElementById('status-branch').addEventListener('click', function () { showPanel('source'); });
  document.getElementById('status-problems').addEventListener('click', function () { toggleTerminal(true); termPrint('Problems: 0 errors, 0 warnings. Stephen is available for hire.'); });
  document.getElementById('status-ask').addEventListener('click', function () { toggleAsk(); });
  document.getElementById('status-theme').addEventListener('click', function () { if (window.innerWidth <= 820) openDrawer('settings'); else showPanel('settings'); });


  /* Colour themes, shared by desktop settings and mobile drawer */
  var THEMES = [
    { id: 'stephen-dark', name: 'Stephen Dark', icon: '\uD83D\uDC9C', dot: '#2f7fd0', bg: '#1e1e1e' },
    { id: 'rose-pine', name: 'Ros\u00e9 Pine', icon: '\uD83C\uDF38', dot: '#eb6f92', bg: '#191724' },
    { id: 'tokyo-night', name: 'Tokyo Night', icon: '\uD83C\uDF03', dot: '#7aa2f7', bg: '#1a1b26' },
    { id: 'catppuccin', name: 'Catppuccin', icon: '\uD83D\uDC31', dot: '#cba6f7', bg: '#1e1e2e' },
    { id: 'nord', name: 'Nord', icon: '\uD83E\uDDCA', dot: '#88c0d0', bg: '#2e3440' },
    { id: 'gruvbox', name: 'Gruvbox', icon: '\uD83D\uDD25', dot: '#fabd2f', bg: '#282828' }
  ];
  var SHORTCUTS = [
    ['Ctrl+P', 'Command palette'],
    ['Ctrl+B', 'Toggle sidebar'],
    ['Ctrl+`', 'Toggle terminal'],
    ['Esc', 'Close overlay'],
    ['\u2191 / \u2193', 'Terminal history']
  ];
  function renderShortcuts(el) {
    if (!el) return;
    SHORTCUTS.forEach(function (row) {
      var d = document.createElement('div');
      d.className = 'shortcut-row';
      var k = document.createElement('kbd'); k.textContent = row[0];
      var t = document.createElement('span'); t.textContent = row[1];
      d.appendChild(k); d.appendChild(t); el.appendChild(d);
    });
  }
  renderShortcuts(document.getElementById('drawer-shortcuts'));
  renderShortcuts(document.getElementById('settings-shortcuts'));
  function applyTheme(id, save) {
    var theme = THEMES.filter(function (t) { return t.id === id; })[0] || THEMES[0];
    if (theme.id === 'stephen-dark') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', theme.id);
    document.querySelectorAll('.theme-row').forEach(function (r) {
      var on = r.dataset.theme === theme.id;
      r.classList.toggle('selected', on);
      r.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var st = document.getElementById('status-theme');
    if (st) st.innerHTML = '&#10084; ' + theme.name;
    var meta = document.getElementById('meta-theme');
    if (meta) meta.setAttribute('content', theme.bg);
    if (save !== false) { try { localStorage.setItem('stephen-portfolio-theme', theme.id); } catch (e) {} }
  }
  function renderThemes(el) {
    if (!el) return;
    THEMES.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'theme-row'; b.dataset.theme = t.id;
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<span class="tdot" style="background:' + t.dot + '"></span><span aria-hidden="true">' + t.icon + '</span><span>' + t.name + '</span><span class="tcheck" aria-hidden="true">&#10003;</span>';
      b.addEventListener('click', function () { applyTheme(t.id); });
      el.appendChild(b);
    });
  }
  renderThemes(document.getElementById('drawer-themes'));
  renderThemes(document.getElementById('settings-themes'));
  var savedTheme = 'stephen-dark';
  try { savedTheme = localStorage.getItem('stephen-portfolio-theme') || savedTheme; } catch (e) {}
  applyTheme(savedTheme, false);

  /* Mobile hamburger drawer */
  var drawer = document.getElementById('drawer');
  var drawerBackdrop = document.getElementById('drawer-backdrop');
  var hamburger = document.getElementById('hamburger');
  var drawerView = 'explorer';
  function setDrawerView(view) {
    drawerView = view;
    document.getElementById('drawer-explorer').classList.toggle('active', view === 'explorer');
    document.getElementById('drawer-settings').classList.toggle('active', view === 'settings');
    document.getElementById('drawer-title').textContent = view === 'settings' ? 'SETTINGS' : 'EXPLORER';
  }
  function openDrawer(view) {
    setDrawerView(view || 'explorer');
    drawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'true');
    document.getElementById('drawer-close').focus();
  }
  function closeDrawer() {
    if (!drawer.classList.contains('open')) return;
    drawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
    if (hamburger) { hamburger.setAttribute('aria-expanded', 'false'); hamburger.focus(); }
  }
  function toggleSidebar() {
    if (window.innerWidth <= 820) {
      if (drawer.classList.contains('open')) closeDrawer(); else openDrawer('explorer');
    } else {
      var ex = document.querySelector('.explorer');
      ex.style.display = ex.style.display === 'none' ? '' : 'none';
    }
  }
  if (hamburger) hamburger.addEventListener('click', function () { openDrawer('explorer'); });
  var mobileSettings = document.getElementById('mobile-settings');
  if (mobileSettings) mobileSettings.addEventListener('click', function () { openDrawer('settings'); });
  document.getElementById('drawer-close').addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);
  document.getElementById('drawer-gear').addEventListener('click', function () {
    setDrawerView(drawerView === 'settings' ? 'explorer' : 'settings');
  });
  ['drawer-copilot', 'drawer-settings-copilot'].forEach(function (id) {
    var b = document.getElementById(id);
    if (b) b.addEventListener('click', function () { closeDrawer(); toggleAsk(true); });
  });
  var settingsCopilot = document.getElementById('settings-copilot');
  if (settingsCopilot) settingsCopilot.addEventListener('click', function () { toggleAsk(true); });
  var touchX = null, touchY = null;
  drawer.addEventListener('touchstart', function (ev) {
    touchX = ev.touches[0].clientX; touchY = ev.touches[0].clientY;
  }, { passive: true });
  drawer.addEventListener('touchend', function (ev) {
    if (touchX === null) return;
    var dx = ev.changedTouches[0].clientX - touchX;
    var dy = ev.changedTouches[0].clientY - touchY;
    if (dx < -60 && Math.abs(dx) > Math.abs(dy) * 1.5) closeDrawer();
    touchX = null; touchY = null;
  }, { passive: true });
  window.addEventListener('resize', function () { if (window.innerWidth > 820) closeDrawer(); });

  var start = (window.location.hash || '').replace('#', '');
  openFile(FILES.some(function (f) { return f.id === start; }) ? start : 'home');
})();

