(function () {
  'use strict';
  var FILES = [
    { id: 'home', name: 'home.tsx', color: '#4fc3f7', lang: 'TypeScript React' },
    { id: 'about', name: 'about.html', color: '#e34c26', lang: 'HTML' },
    { id: 'projects', name: 'projects.js', color: '#f1e05a', lang: 'JavaScript' },
    { id: 'skills', name: 'skills.json', color: '#dcdcaa', lang: 'JSON' },
    { id: 'experience', name: 'experience.ts', color: '#3178c6', lang: 'TypeScript' },
    { id: 'contact', name: 'contact.css', color: '#a074c4', lang: 'CSS' },
    { id: 'readme', name: 'README.md', color: '#9a9a9a', lang: 'Markdown' }
  ];
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var editor = document.getElementById('editor');
  var tabbar = document.getElementById('tabbar');
  var fileList = document.getElementById('file-list');
  var breadcrumb = document.getElementById('breadcrumb');
  var statusFile = document.getElementById('status-file');
  var current = 'home';

  FILES.forEach(function (f) {
    var tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'tab';
    tab.dataset.file = f.id;
    tab.setAttribute('role', 'tab');
    tab.innerHTML = '<span class="dot" style="background:' + f.color + '"></span>' + f.name;
    tab.addEventListener('click', function () { openFile(f.id); });
    tabbar.appendChild(tab);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'file-btn';
    btn.dataset.file = f.id;
    btn.innerHTML = '<span class="dot" style="background:' + f.color + '"></span>' + f.name;
    btn.addEventListener('click', function () { openFile(f.id); });
    fileList.appendChild(btn);
  });

  function openFile(id) {
    current = id;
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
    breadcrumb.innerHTML = 'stephen-kimanzi &gt; src &gt; <b>' + file.name + '</b>';
    statusFile.textContent = file.lang;
    editor.scrollTop = 0;
    observeReveals();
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

  /* Ask about Stephen: preset answers from portfolio facts */
  var QA = [
    { q: 'What does Stephen do?', a: 'He builds mobile apps with React Native and TypeScript, with Node.js backends. He also does IT support, four years of it. Right now he is an industrial intern at Cly Technologies and freelances for a US client.' },
    { q: 'Is he available?', a: 'Yes. He is open to remote software roles, or IT support roles around Thika and Nairobi. He can start immediately and is comfortable with rotating shifts.' },
    { q: 'What is MindLink?', a: 'His flagship project: a mental wellness app where Mia, an AI companion, answers using your logged mood, sleep and journal data. It is in development and not on the app stores yet.' },
    { q: 'How do I reach him?', a: 'Email stephenkimanzi3022@gmail.com or call +254 799 155 636. His code is at github.com/ibeStephen.' }
  ];
  var panel = document.getElementById('ask-panel');
  var askBody = document.getElementById('ask-body');
  var askChips = document.getElementById('ask-chips');
  QA.forEach(function (item) {
    var chip = document.createElement('button');
    chip.type = 'button';
    chip.textContent = item.q;
    chip.addEventListener('click', function () {
      askBody.innerHTML = '<p class="q">' + item.q + '</p><p>' + item.a + '</p>';
    });
    askChips.appendChild(chip);
  });
  var askOpen = document.getElementById('ask-open');
  if (askOpen) askOpen.addEventListener('click', function () { panel.classList.toggle('open'); });
  document.getElementById('ask-close').addEventListener('click', function () { panel.classList.remove('open'); });

  /* Keyboard: Ctrl/Cmd + number keys switch files, like editor tabs */
  document.addEventListener('keydown', function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && /^[1-7]$/.test(ev.key)) {
      ev.preventDefault();
      openFile(FILES[Number(ev.key) - 1].id);
    }
    if (ev.key === 'Escape') panel.classList.remove('open');
  });

  var start = (window.location.hash || '').replace('#', '');
  openFile(FILES.some(function (f) { return f.id === start; }) ? start : 'home');
})();
