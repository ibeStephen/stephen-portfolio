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

  /* Stephen's Copilot: trained questions brain.
     Optional real AI: set COPILOT_ENDPOINT to your own backend proxy URL.
     The proxy should accept POST JSON { message, history } and return
     JSON { reply }. Keep any AI API key on that server only, never in
     this page. While the endpoint is empty, answers come from the
     trained questions below. */
  var COPILOT_ENDPOINT = '';
  var COPILOT_SUGGESTIONS = [
    'Tell me about Stephen?',
    'What projects has Stephen built?',
    'Tell me about his work experience',
    "What's his tech stack?",
    'How can I contact Stephen?',
    'Is Stephen available for work?'
  ];
  var COPILOT_INTENTS = [
    { id: 'greeting', keys: [['hello', 3], ['hi', 3], ['hey', 3], ['good morning', 4], ['good afternoon', 4], ['good evening', 4], ['habari', 4], ['jambo', 4]],
      a: 'Hello, and welcome. I can tell you about Stephen, his projects, his tech stack, his experience, or whether he is available for work. What would you like to know?',
      follow: ['Tell me about Stephen?', 'What projects has Stephen built?', 'Is Stephen available for work?'] },
    { id: 'about', keys: [['tell me about stephen', 6], ['who is stephen', 6], ['about him', 4], ['about stephen', 5], ['introduce', 4], ['himself', 3], ['background', 3], ['bio', 4], ['summary', 3], ['profile', 3]],
      a: 'Stephen Kimanzi is a React Native developer and IT support practitioner based in Thika, Kenya.\nHe builds mobile apps and the backends behind them, mostly with React Native, Expo and TypeScript. He also has four years of practical IT support experience, so he understands how software behaves in real people\'s hands.\nRight now he is an industrial intern at Cly Technologies and freelances in React Native for a US based client. His flagship project is MindLink, a mental wellness app he is building solo.',
      follow: ['What projects has Stephen built?', "What's his tech stack?", 'Is Stephen available for work?'] },
    { id: 'projects', keys: [['projects', 4], ['built', 3], ['build', 2], ['portfolio', 3], ['apps has', 3], ['work has he done', 4], ['examples', 3], ['showcase', 3]],
      a: 'His main projects are:\nMindLink, his flagship mental wellness app with Mia, an AI companion.\nThika Prestige Motors, a vehicle inventory site with a secure admin panel.\nThe Vault, a nightclub website built at Cly Technologies.\nMalkan Nutritive Herbs, a storefront with M-Pesa ordering.\nSmart Attendance, an RFID attendance system.\nRoutine Builder, a React Native habit tracker.\nAsk me about any one of them, or open projects.js for the full cards.',
      follow: ['Tell me about MindLink', 'Tell me about Thika Prestige Motors', "What's his tech stack?"] },
    { id: 'mindlink', keys: [['mindlink', 6], ['mia', 5], ['wellness', 4], ['mental health', 4], ['flagship', 4]],
      a: 'MindLink is Stephen\'s flagship project, a mental wellness app he founded and is building solo.\nIts assistant, Mia, does not give generic advice. She answers using what the person has actually logged: mood, sleep and journal entries. The app has ten screens including chat, mood tracking, journal, sleep and medication.\nUnder the hood it is React Native and Expo on the front, a Node and Express API with MongoDB Atlas behind it, JWT auth with refresh token rotation, OpenAI GPT-4o for Mia, Expo push reminders and Jest tests on the backend.\nIt is still in development and not on the app stores yet. The mobile code is public at github.com/ibeStephen/mindlink.',
      follow: ['What projects has Stephen built?', "What's his tech stack?", 'How can I contact Stephen?'] },
    { id: 'prestige', keys: [['prestige', 6], ['thika prestige', 6], ['motors', 4], ['car dealer', 4], ['vehicle', 3], ['inventory', 3]],
      a: 'Thika Prestige Motors is a client project Stephen delivered end to end, from requirements gathering to handover.\nIt is a public vehicle inventory website for a car dealer in Thika, with a secure admin panel so the client can update stock without calling a developer every time.',
      follow: ['What projects has Stephen built?', 'Tell me about MindLink', 'Is Stephen available for work?'] },
    { id: 'vault', keys: [['vault', 6], ['nightclub', 5]],
      a: 'The Vault is a website Stephen developed during his industrial internship at Cly Technologies.\nIt is for an exclusive nightclub, with events, gallery and contact pages, all loading their content from a single PHP backend. Built with HTML, CSS, JavaScript, PHP and MySQL.',
      follow: ['Tell me about his work experience', 'What projects has Stephen built?', "What's his tech stack?"] },
    { id: 'malkan', keys: [['malkan', 6], ['herbs', 5], ['m-pesa', 5], ['mpesa', 5], ['daraja', 5], ['storefront', 3], ['ecommerce', 3], ['e-commerce', 3]],
      a: 'Malkan Nutritive Herbs is a three page storefront Stephen built for a herbal products business in Maua, Meru.\nOrdering is built in: visitors open a product order modal and can pay with M-Pesa through the Daraja API, or pay on delivery.',
      follow: ['What projects has Stephen built?', "What's his tech stack?", 'How can I contact Stephen?'] },
    { id: 'attendance', keys: [['attendance', 6], ['rfid', 6], ['iot', 4], ['smart attendance', 6]],
      a: 'Smart Attendance is a full stack attendance system Stephen built combining RFID hardware with a web application.\nIt replaces paper registers and manual roll calls, making attendance records instant and reliable.',
      follow: ['What projects has Stephen built?', 'Tell me about MindLink', "What's his tech stack?"] },
    { id: 'routine', keys: [['routine builder', 6], ['habit', 5], ['routine', 4]],
      a: 'Routine Builder is a habit tracker Stephen designed and built with React Native, TypeScript and Expo.\nIt is planned in three phases, starting with a shippable MVP, which says a lot about how he scopes work: small first release, then grow.',
      follow: ['What projects has Stephen built?', "What's his tech stack?", 'Is Stephen available for work?'] },
    { id: 'stack', keys: [['tech stack', 6], ['stack', 4], ['skills', 4], ['technologies', 4], ['tools', 3], ['languages', 3], ['frameworks', 3], ['what does he use', 4]],
      a: 'His core stack:\nMobile: React Native, Expo, TypeScript, JavaScript.\nWeb and backend: Node.js, Express, PHP, HTML, CSS, REST APIs.\nData: MongoDB, PostgreSQL, MySQL, Supabase, Firebase.\nIT support: desktop setup and troubleshooting, software installation, printers and peripherals, Wi-Fi and basic LAN, structured cabling, backups, user support and documentation.\nThe full grouped list is in skills.json.',
      follow: ['Tell me about his work experience', 'What projects has Stephen built?', 'Is Stephen available for work?'] },
    { id: 'react-native', keys: [['react native', 6], ['expo', 5], ['mobile', 3], ['android', 3], ['ios', 3], ['typescript', 4]],
      a: 'React Native with Expo and TypeScript is Stephen\'s core specialism.\nHe uses it in his freelance work for a US based client, in MindLink, and in Routine Builder. He is comfortable owning the whole product: the screens people tap, the API behind them, and the data model underneath.',
      follow: ["What's his tech stack?", 'Tell me about MindLink', 'Is Stephen available for work?'] },
    { id: 'backend', keys: [['backend', 5], ['api', 4], ['node', 4], ['express', 4], ['database', 4], ['mongodb', 4], ['server', 3], ['full stack', 4], ['full-stack', 4]],
      a: 'Yes, he builds backends too. Node.js and Express with REST APIs, JWT authentication, and databases including MongoDB Atlas, PostgreSQL, MySQL, Supabase and Firebase.\nMindLink is the best example: its API handles auth with refresh token rotation, mood, journal, medication, push notifications and the Mia AI service. He also builds PHP and MySQL sites, like The Vault.',
      follow: ['Tell me about MindLink', "What's his tech stack?", 'What projects has Stephen built?'] },
    { id: 'experience', keys: [['work experience', 6], ['experience', 4], ['worked', 3], ['jobs', 3], ['career', 3], ['employment', 3], ['history', 2]],
      a: 'His experience in short:\nIndustrial Intern at Cly Technologies, building client websites with HTML, CSS, JavaScript, PHP and MySQL.\nFreelance React Native developer for a US based client, remote.\nFour years of practical IT support: setup, troubleshooting, networks, printers, backups and user support.\nSecretary General of the Developer Club at Gretsa University.\nThe timeline is in experience.ts.',
      follow: ['Tell me about the internship', 'Tell me about his IT support', 'Is Stephen available for work?'] },
    { id: 'internship', keys: [['intern', 5], ['internship', 5], ['cly', 6]],
      a: 'Stephen is an industrial intern at Cly Technologies.\nThere he builds client websites using HTML, CSS, JavaScript, PHP and MySQL, following the company naming and database conventions. The Vault nightclub site is one piece of work from the internship.',
      follow: ['Tell me about The Vault', 'Tell me about his work experience', 'Is Stephen available for work?'] },
    { id: 'freelance', keys: [['freelance', 5], ['freelancer', 5], ['us client', 5], ['client work', 4], ['clients', 3]],
      a: 'Alongside the internship, Stephen freelances as a React Native developer for a US based client, working remotely.\nHe is used to Git based collaboration, clear written updates across time zones, and small steady releases. Client website work includes Thika Prestige Motors and Malkan Nutritive Herbs.',
      follow: ['What projects has Stephen built?', 'Is Stephen available for work?', 'How can I contact Stephen?'] },
    { id: 'it-support', keys: [['it support', 6], ['support experience', 5], ['helpdesk', 4], ['help desk', 4], ['troubleshoot', 4], ['printer', 4], ['cabling', 5], ['network', 3], ['wi-fi', 4], ['wifi', 4], ['hardware', 3], ['ict', 4]],
      a: 'Stephen has four years of practical IT support experience.\nThat covers computer and laptop setup and troubleshooting, software installation and updates, printers and peripherals, Wi-Fi setup and basic LAN networking, hands on structured cabling, data backups, and user support and training.\nHe documents issues carefully and explains technical problems in plain language. That support background is also why his software tends to handle real world failure well.',
      follow: ['Is Stephen available for work?', 'Can he work shifts?', 'How can I contact Stephen?'] },
    { id: 'education', keys: [['education', 5], ['degree', 4], ['university', 4], ['gretsa', 6], ['studied', 4], ['study', 3], ['college', 3], ['graduate', 3], ['qualifications', 4]],
      a: 'Stephen holds a BSc in Computer Science from Gretsa University in Thika.\nWhile there he was Secretary General of the Developer Club. He is also working through Cisco and HarvardX courses to keep building his networking and computer science depth.',
      follow: ['Tell me about Stephen?', 'Tell me about his work experience', "What's his tech stack?"] },
    { id: 'learning', keys: [['learning', 4], ['courses', 4], ['cisco', 5], ['harvardx', 5], ['certifications', 4], ['certified', 3], ['studying', 3]],
      a: 'He keeps learning on the side. Cisco networking courses and HarvardX computer science courses are in progress.\nHe has also said he wants to keep building up his Django and larger codebase skills over time.',
      follow: ["What's his tech stack?", 'Tell me about Stephen?', 'Is Stephen available for work?'] },
    { id: 'club', keys: [['developer club', 6], ['secretary', 5], ['leadership', 4], ['community', 3]],
      a: 'Stephen was Secretary General of the Developer Club at Gretsa University.\nIt is part of why he communicates well with both technical and non technical people, and why documentation and handovers come naturally to him.',
      follow: ['Tell me about Stephen?', 'Tell me about his work experience', 'Why should we hire Stephen?'] },
    { id: 'availability', keys: [['available', 5], ['availability', 5], ['open to work', 5], ['looking for work', 5], ['hiring', 3], ['hire him', 4], ['start', 3], ['notice', 4], ['when can he', 4]],
      a: 'Yes, Stephen is available for work and can start immediately.\nHe is open to two kinds of roles, whichever comes first: remote software roles, especially React Native, and IT support or ICT roles around Thika and Nairobi.\nEmail stephenkimanzi3022@gmail.com with the role details and he will reply within a day or two.',
      follow: ['How can I contact Stephen?', 'What salary is he expecting?', 'Can he work shifts?'] },
    { id: 'remote', keys: [['remote', 5], ['work from home', 5], ['hybrid', 4], ['on site', 4], ['onsite', 4], ['on-site', 4], ['office', 3]],
      a: 'Both work for him. For software roles he is set up for remote work and already freelances for a US based client across time zones.\nFor IT support he is available on site around Thika, Kiambu and Nairobi. He is based in Thika, Kenya, on East Africa Time, UTC+3.',
      follow: ['Where is Stephen based?', 'Is Stephen available for work?', 'How can I contact Stephen?'] },
    { id: 'location', keys: [['where', 3], ['based', 4], ['location', 4], ['thika', 5], ['nairobi', 4], ['kenya', 3], ['live', 3], ['timezone', 4], ['time zone', 4]],
      a: 'Stephen is based in Thika, Kenya, on East Africa Time, UTC+3.\nHe can work on site around Thika, Kiambu and Nairobi, and remotely for software roles anywhere the time zone overlap works.',
      follow: ['Can he relocate?', 'Is Stephen available for work?', 'How can I contact Stephen?'] },
    { id: 'relocate', keys: [['relocate', 6], ['relocation', 6], ['move', 3], ['abroad', 3]],
      a: 'That is one to ask Stephen directly. He is based in Thika and available on site around Thika and Nairobi, plus remote for software roles.\nEmail stephenkimanzi3022@gmail.com and tell him where the role is based.',
      follow: ['How can I contact Stephen?', 'Is Stephen available for work?', 'Where is Stephen based?'] },
    { id: 'shifts', keys: [['shift', 5], ['night', 3], ['weekend', 4], ['rotating', 4], ['hours', 3]],
      a: 'Yes. Stephen is willing to work rotating day and night shifts, hybrid patterns, and weekends where the role needs it.\nThat flexibility is part of why IT support and service desk roles suit him well.',
      follow: ['Is Stephen available for work?', 'Tell me about his IT support', 'How can I contact Stephen?'] },
    { id: 'salary', keys: [['salary', 6], ['pay', 3], ['compensation', 5], ['expecting', 4], ['how much', 4], ['earn', 3]],
      a: 'For a full time role, Stephen\'s expected salary is KES 40,000 a month.\nThe final number depends on the role, location and shift pattern, so it is worth a direct conversation. Email stephenkimanzi3022@gmail.com with the details.',
      follow: ['Is Stephen available for work?', 'How can I contact Stephen?', 'Why should we hire Stephen?'] },
    { id: 'rates', keys: [['how much does he charge', 9], ['charge for', 7], ['rate', 4], ['rates', 4], ['freelance rate', 6], ['charge', 4], ['cost', 3], ['price', 3], ['quote', 4], ['budget', 3]],
      a: 'Freelance rates depend on the project scope, so Stephen quotes per project rather than publishing a rate card.\nEmail stephenkimanzi3022@gmail.com with what you want built and he will come back with a plan and a price.',
      follow: ['How can I contact Stephen?', 'What projects has Stephen built?', 'Is Stephen available for work?'] },
    { id: 'contact', keys: [['contact', 5], ['email', 5], ['phone', 5], ['call', 4], ['reach', 4], ['whatsapp', 5], ['number', 3], ['message him', 4]],
      a: 'The fastest way is email: stephenkimanzi3022@gmail.com. He replies within a day or two.\nYou can also call him on +254 799 155 636, or find his code at github.com/ibeStephen.\nThe contact.css file on this site has a form that opens your email app addressed to him.',
      follow: ['Is Stephen available for work?', 'Where can I see his resume?', 'What projects has Stephen built?'] },
    { id: 'github', keys: [['github', 6], ['code', 3], ['repos', 4], ['repositories', 4], ['open source', 4]],
      a: 'His GitHub is github.com/ibeStephen.\nMindLink\'s mobile client is public at github.com/ibeStephen/mindlink, and this portfolio itself is in ibeStephen/stephen-portfolio if you want to see how it is built.',
      follow: ['Tell me about MindLink', 'What projects has Stephen built?', 'How can I contact Stephen?'] },
    { id: 'resume', keys: [['resume', 6], ['cv', 5], ['curriculum', 4]],
      a: 'There is a printable resume linked in the explorer as Stephen_Kimanzi_Resume.pdf. It opens a clean resume page you can print or save as PDF.\nIf you need the document version, email stephenkimanzi3022@gmail.com and he will send it over.',
      follow: ['How can I contact Stephen?', 'Tell me about his work experience', 'Is Stephen available for work?'] },
    { id: 'why-hire', keys: [['why should we hire', 9], ['why hire', 7], ['why should', 6], ['strengths', 5], ['strength', 4], ['good fit', 4], ['stand out', 4], ['choose him', 4], ['best candidate', 4]],
      a: 'Three reasons he stands out:\nHe ships whole products, not just screens. MindLink alone covers mobile, API, database, auth, AI integration, push notifications and tests.\nHe has four years of IT support, so he builds like someone who will have to support what he ships, because often he will.\nHe communicates clearly, documents carefully, and can start immediately, remote or on site around Thika and Nairobi.',
      follow: ['Is Stephen available for work?', 'How can I contact Stephen?', 'What projects has Stephen built?'] },
    { id: 'authorisation', keys: [['authorised', 5], ['authorized', 5], ['work permit', 5], ['visa', 4], ['eligible', 4], ['right to work', 5]],
      a: 'Yes. Stephen is legally authorised to work in Kenya.\nFor remote roles with companies outside Kenya, he already freelances for a US based client, so contractor style arrangements are familiar to him.',
      follow: ['Is Stephen available for work?', 'How can I contact Stephen?', 'Where is Stephen based?'] },
    { id: 'laptop', keys: [['laptop', 6], ['computer', 3], ['equipment', 4], ['own device', 4]],
      a: 'Yes, Stephen has a personal laptop in good working condition, so he can start remote work without waiting on equipment.',
      follow: ['Is Stephen available for work?', 'How can I contact Stephen?', "What's his tech stack?"] },
    { id: 'languages', keys: [['languages does he speak', 6], ['speak', 4], ['english', 4], ['swahili', 4], ['kiswahili', 4]],
      a: 'Stephen works in English, written and spoken, and he is based in Kenya where Kiswahili is widely spoken.\nFor anything specific about language requirements, email him at stephenkimanzi3022@gmail.com.',
      follow: ['How can I contact Stephen?', 'Tell me about Stephen?', 'Is Stephen available for work?'] },
    { id: 'website', keys: [['this site', 5], ['this portfolio', 5], ['built this', 4], ['vs code', 5], ['vscode', 5], ['themes', 4], ['theme', 3]],
      a: 'This portfolio is styled as a VS Code window and built with plain HTML, CSS and JavaScript, no build step.\nTry Ctrl+P for quick open, Ctrl+backtick for the terminal, and the Settings gear for colour themes like Tokyo Night, Catppuccin and Gruvbox. The source is at github.com/ibeStephen/stephen-portfolio.',
      follow: ['What projects has Stephen built?', 'Where is his GitHub?', 'Tell me about Stephen?'] },
    { id: 'support-him', keys: [['support stephen', 6], ['support him', 5], ['help him', 3], ['refer', 4], ['recommend', 3]],
      a: 'The best support is a real opportunity: a remote software role, an IT support role around Thika or Nairobi, or a freelance project.\nA referral or an introduction also goes a long way. Email stephenkimanzi3022@gmail.com and he will take it from there.',
      follow: ['Is Stephen available for work?', 'How can I contact Stephen?', 'Why should we hire Stephen?'] },
    { id: 'thanks', keys: [['thank', 5], ['thanks', 5], ['asante', 5], ['great', 2], ['nice', 2], ['cool', 2]],
      a: 'You are welcome. If you are hiring, Stephen can start immediately and replies to email within a day or two: stephenkimanzi3022@gmail.com.',
      follow: ['How can I contact Stephen?', 'Is Stephen available for work?', 'What projects has Stephen built?'] },
    { id: 'bye', keys: [['bye', 5], ['goodbye', 5], ['see you', 4]],
      a: 'Goodbye for now. Stephen is one email away at stephenkimanzi3022@gmail.com whenever you are ready.',
      follow: ['How can I contact Stephen?', 'Is Stephen available for work?'] }
  ];
  var COPILOT_SYNONYMS = {
    hire: 'available', hiring: 'available', job: 'available', jobs: 'available',
    role: 'available', roles: 'available', vacancy: 'available', opening: 'available',
    cv: 'resume', stack: 'skills', tech: 'skills', technologies: 'skills',
    built: 'projects', build: 'projects', apps: 'projects', app: 'projects',
    mail: 'email', telephone: 'phone', mobile: 'phone',
    school: 'education', college: 'education', degree: 'education',
    pay: 'salary', wage: 'salary', wages: 'salary'
  };
  function copilotNormalize(text) {
    return ' ' + String(text || '').toLowerCase()
      .replace(/[^a-z0-9+\- ]+/g, ' ')
      .replace(/\s+/g, ' ') + ' ';
  }
  function copilotAnswer(text) {
    var t = copilotNormalize(text);
    var words = t.trim().split(' ');
    var expanded = words.map(function (w) { return COPILOT_SYNONYMS[w] || w; });
    var best = null, bestScore = 0;
    COPILOT_INTENTS.forEach(function (intent) {
      var score = 0;
      intent.keys.forEach(function (pair) {
        var key = pair[0], weight = pair[1];
        if (key.indexOf(' ') > -1) {
          if (t.indexOf(' ' + key + ' ') > -1 || t.indexOf(key) > -1) score += weight;
        } else if (expanded.indexOf(key) > -1) {
          score += weight;
        } else {
          for (var i = 0; i < expanded.length; i++) {
            if (expanded[i].length > 4 && key.length > 3 &&
                Math.abs(expanded[i].length - key.length) <= 3 &&
                (expanded[i].indexOf(key) === 0 || key.indexOf(expanded[i]) === 0)) {
              score += Math.max(1, weight - 1);
              break;
            }
          }
        }
      });
      if (score > bestScore) { bestScore = score; best = intent; }
    });
    if (best && bestScore >= 3) return best;
    return {
      id: 'fallback',
      a: 'I answer from Stephen\'s portfolio info, and I do not have that one yet.\nTry asking about his projects, MindLink, tech stack, experience, availability or contact details. For anything else, email Stephen directly at stephenkimanzi3022@gmail.com and he will reply within a day or two.',
      follow: ['Tell me about Stephen?', 'What projects has Stephen built?', 'How can I contact Stephen?']
    };
  }
  var panel = document.getElementById('ask-panel');
  var askBody = document.getElementById('ask-body');
  var askMessages = document.getElementById('ask-messages');
  var askChips = document.getElementById('ask-chips');
  var askFollowups = document.getElementById('ask-followups');
  var askInput = document.getElementById('ask-input');
  var askSend = document.getElementById('ask-send');
  var copilotBusy = false;
  var copilotHistory = [];
  var copilotLastFocus = null;
  var COPILOT_AVATAR = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#7c4dff"/><circle cx="9" cy="10" r="1.4" fill="#fff"/><circle cx="15" cy="10" r="1.4" fill="#fff"/><path d="M8 14.5c1.2 1.6 2.6 2.4 4 2.4s2.8-.8 4-2.4" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/></svg>';
  function copilotTime() {
    try {
      return new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Nairobi', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return ''; }
  }
  function copilotRichText(el, text) {
    var parts = String(text).split(/([\w.+-]+@[\w-]+\.[\w.]+|github\.com\/[\w\-\/]+|https?:\/\/[^\s]+)/g);
    parts.forEach(function (part) {
      if (!part) return;
      if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(part)) {
        var a = document.createElement('a');
        a.href = 'mailto:' + part; a.textContent = part; el.appendChild(a);
      } else if (/^github\.com\//.test(part) || /^https?:\/\//.test(part)) {
        var link = document.createElement('a');
        link.href = /^https?:\/\//.test(part) ? part : 'https://' + part;
        link.target = '_blank'; link.rel = 'noopener'; link.textContent = part;
        el.appendChild(link);
      } else {
        part.split('\n').forEach(function (line, i, arr) {
          el.appendChild(document.createTextNode(line));
          if (i < arr.length - 1) el.appendChild(document.createElement('br'));
        });
      }
    });
  }
  function copilotScroll() {
    askBody.scrollTop = askBody.scrollHeight;
  }
  function copilotSay(text, me) {
    var row = document.createElement('div');
    row.className = 'msg ' + (me ? 'me' : 'bot');
    if (!me) {
      var av = document.createElement('span');
      av.className = 'msg-avatar'; av.innerHTML = COPILOT_AVATAR;
      row.appendChild(av);
    }
    var wrap = document.createElement('div');
    var bubble = document.createElement('div');
    bubble.className = 'bubble';
    copilotRichText(bubble, text);
    var meta = document.createElement('div');
    meta.className = 'msg-meta';
    meta.textContent = (me ? 'You' : "Stephen's Copilot") + ' · ' + copilotTime();
    wrap.appendChild(bubble);
    wrap.appendChild(meta);
    row.appendChild(wrap);
    askMessages.appendChild(row);
    copilotScroll();
    return row;
  }
  function copilotTyping() {
    var row = document.createElement('div');
    row.className = 'msg bot';
    row.setAttribute('aria-label', "Stephen's Copilot is typing");
    var av = document.createElement('span');
    av.className = 'msg-avatar'; av.innerHTML = COPILOT_AVATAR;
    var bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.innerHTML = '<span class="typing-dots"><i></i><i></i><i></i></span>';
    row.appendChild(av);
    row.appendChild(bubble);
    askMessages.appendChild(row);
    copilotScroll();
    return row;
  }
  function copilotFollowups(list) {
    askFollowups.innerHTML = '';
    (list || []).slice(0, 3).forEach(function (q) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = q;
      b.addEventListener('click', function () { copilotAsk(q); });
      askFollowups.appendChild(b);
    });
    askFollowups.classList.toggle('show', !!(list && list.length));
  }
  function copilotReply(text, follow) {
    copilotSay(text, false);
    copilotHistory.push({ role: 'assistant', content: text });
    copilotFollowups(follow);
  }
  function copilotAsk(text) {
    text = String(text || '').trim();
    if (!text || copilotBusy) return;
    copilotBusy = true;
    askSend.disabled = true;
    panel.classList.add('started');
    askFollowups.classList.remove('show');
    copilotSay(text, true);
    copilotHistory.push({ role: 'user', content: text });
    var typing = copilotTyping();
    var started = Date.now();
    function finish(answerText, follow) {
      var wait = reduced ? 60 : Math.max(0, 650 + Math.min(700, answerText.length) - (Date.now() - started));
      setTimeout(function () {
        typing.remove();
        copilotBusy = false;
        askSend.disabled = false;
        copilotReply(answerText, follow);
        if (window.innerWidth > 820) askInput.focus();
      }, wait);
    }
    if (COPILOT_ENDPOINT) {
      var done = false;
      var timer = setTimeout(function () {
        if (done) return; done = true;
        var local = copilotAnswer(text);
        finish(local.a, local.follow);
      }, 12000);
      fetch(COPILOT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: copilotHistory.slice(-10) })
      }).then(function (r) { return r.json(); }).then(function (data) {
        if (done) return; done = true; clearTimeout(timer);
        if (data && data.reply) finish(String(data.reply), ['What projects has Stephen built?', 'Is Stephen available for work?', 'How can I contact Stephen?']);
        else { var local = copilotAnswer(text); finish(local.a, local.follow); }
      }).catch(function () {
        if (done) return; done = true; clearTimeout(timer);
        var local = copilotAnswer(text);
        finish(local.a, local.follow);
      });
    } else {
      var local = copilotAnswer(text);
      finish(local.a, local.follow);
    }
  }
  COPILOT_SUGGESTIONS.forEach(function (q) {
    var b = document.createElement('button');
    b.type = 'button';
    var spark = document.createElement('span');
    spark.className = 'spark'; spark.setAttribute('aria-hidden', 'true'); spark.innerHTML = '&#10022;';
    var label = document.createElement('span');
    label.textContent = q;
    b.appendChild(spark);
    b.appendChild(label);
    b.addEventListener('click', function () { copilotAsk(q); });
    askChips.appendChild(b);
  });
  function copilotReset() {
    askMessages.innerHTML = '';
    copilotHistory = [];
    copilotBusy = false;
    askSend.disabled = false;
    panel.classList.remove('started');
    askFollowups.innerHTML = '';
    askFollowups.classList.remove('show');
    askBody.scrollTop = 0;
    if (window.innerWidth > 820) askInput.focus();
  }
  function toggleAsk(force) {
    var open = typeof force === 'boolean' ? force : !panel.classList.contains('open');
    if (open && !panel.classList.contains('open')) copilotLastFocus = document.activeElement;
    panel.classList.toggle('open', open);
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open && window.innerWidth > 820) {
      setTimeout(function () { askInput.focus(); }, reduced ? 0 : 360);
    }
    if (!open && copilotLastFocus && copilotLastFocus.focus) copilotLastFocus.focus();
  }
  var askOpen = document.getElementById('ask-open');
  if (askOpen) askOpen.addEventListener('click', function () { toggleAsk(); });
  document.getElementById('ask-close').addEventListener('click', function () { toggleAsk(false); });
  document.getElementById('ask-new').addEventListener('click', copilotReset);
  document.getElementById('copilot-sparkle').addEventListener('click', function () {
    askBody.scrollTop = 0;
    if (window.innerWidth > 820) askInput.focus();
  });
  document.getElementById('copilot-search').addEventListener('click', function () {
    toggleAsk(false);
    openPalette();
  });
  document.getElementById('copilot-burger').addEventListener('click', function () {
    toggleAsk(false);
    openDrawer('explorer');
  });
  document.getElementById('ask-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var text = askInput.value.trim();
    if (!text) return;
    askInput.value = '';
    copilotAsk(text);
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

