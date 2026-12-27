/* Stephen Kimanzi — portfolio interactions */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- data ---------- */
  var marqueeItems = ["React Native","Expo","TypeScript","Node.js","Express","MongoDB","Supabase","PostgreSQL","PHP","MySQL","REST APIs","IT Support","Wi-Fi & LAN","M-Pesa Daraja"];
  var projects = [
    { kind:"Website · Built at Cly Technologies", title:"The Vault", url:"the-vault · nightclub",
      blurb:"A website for an exclusive nightclub — events, gallery and contact pages, each loading its content from a single PHP backend. Built during my industrial internship at Cly Technologies.",
      tags:["HTML","CSS","JavaScript","PHP","MySQL"], accent:"linear-gradient(135deg,#134e4a,#0b1a14)" },
    { kind:"Client website · E-commerce", title:"Malkan Nutritive Herbs", url:"malkan · storefront",
      blurb:"A three-page glassmorphism bento-style storefront for a herbal products business in Maua, Meru — with an order modal and checkout via M-Pesa Daraja API or pay on delivery.",
      tags:["HTML","CSS","JavaScript","M-Pesa Daraja"], accent:"linear-gradient(135deg,#14532d,#0b1a14)" },
    { kind:"Client website · Admin system", title:"Thika Prestige Motors", url:"thika-prestige-motors",
      blurb:"A public vehicle-inventory site with a secure admin panel, delivered end to end — from requirements gathering through build to handover.",
      tags:["Web","Inventory","Admin panel","Handover"], accent:"linear-gradient(135deg,#164e63,#0b1a14)" },
    { kind:"IoT · Full-stack", title:"Smart Attendance", url:"smart-attendance · rfid",
      blurb:"RFID-based attendance that replaces paper registers. Hardware taps feed a web application, making attendance records instant and reliable instead of manual roll calls.",
      tags:["RFID","IoT","Full-stack"], accent:"linear-gradient(135deg,#365314,#0b1a14)" },
    { kind:"Mobile · Productivity", title:"Routine Builder", url:"routine-builder · expo",
      blurb:"A habit tracker for building routines that last, built with React Native, TypeScript and Expo — planned in three phases, starting with a shippable MVP.",
      tags:["React Native","TypeScript","Expo"], accent:"linear-gradient(135deg,#115e59,#0b1a14)" },
    { kind:"Open source · Profile", title:"More on GitHub", url:"github.com/ibeStephen",
      blurb:"Experiments, coursework and works in progress live on my GitHub — including the MindLink mobile client and this very portfolio.",
      tags:["GitHub","Open source"], accent:"linear-gradient(135deg,#1e3a2f,#0b1a14)", link:"https://github.com/ibeStephen" }
  ];
  var services = [
    { icon:'<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18.5h2"/>', title:"Mobile apps",
      text:"React Native & Expo apps in TypeScript — designed, built and shipped for iOS and Android from one codebase, with push notifications and offline-friendly data." },
    { icon:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>', title:"Backends & APIs",
      text:"Node.js and Express APIs with real auth — JWT with refresh-token rotation — on MongoDB, PostgreSQL, Supabase or MySQL. Tested with Jest." },
    { icon:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/>', title:"Websites that sell",
      text:"Fast business websites and storefronts — inventory sites, admin panels and M-Pesa checkout — delivered from requirements to handover." },
    { icon:'<path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7z"/>', title:"IT support",
      text:"Workstation setup, troubleshooting, printers, Wi-Fi and LAN, backups and user training. Four years keeping people and their tools working." }
  ];
  var support = [
    ["Desktop & laptop care","Setup, configuration, hardware and software troubleshooting, updates and repairs."],
    ["Printers & peripherals","Installation, driver issues, shared printing and everyday peripheral support."],
    ["Wi-Fi & basic LAN","Router and access-point setup, connectivity diagnosis, structured cabling."],
    ["Software & accounts","Installation, updates, user support and training until staff feel confident."],
    ["Backups & data safety","Backup routines and recovery help so work is never one crash from gone."],
    ["Documentation","Clear records of issues, fixes and setups — so the next person isn’t guessing."]
  ];
  var skills = [["React Native & Expo",92],["TypeScript / JavaScript",90],["Node.js & Express APIs",85],["HTML · CSS · PHP · MySQL",84],["MongoDB · PostgreSQL · Supabase",80],["IT support & networking",88]];
  var toolbox = ["React Native","Expo","TypeScript","JavaScript","Node.js","Express","REST APIs","MongoDB Atlas","PostgreSQL","Supabase","Firebase","PHP","MySQL","HTML","CSS","Git & GitHub","Jest","M-Pesa Daraja","OpenAI GPT-4o","Tailwind CSS","GSAP"];
  var journey = [
    ["Now","Industrial Intern — Cly Technologies","Building and maintaining client websites with HTML, CSS, JavaScript, PHP and MySQL, following company naming and database conventions."],
    ["Now","Freelance React Native Developer — US client","Remote mobile development in React Native, Expo and TypeScript, shipping in small, steady releases with Git-based teamwork."],
    ["Flagship","Founder & solo builder — MindLink","Designed and built an AI mental-wellness companion end to end: ten-screen Expo app, Node/Express API, GPT-4o companion Mia."],
    ["Client work","Thika Prestige Motors & Malkan Nutritive Herbs","Vehicle-inventory site with secure admin panel, and a herbal storefront with M-Pesa ordering — requirements to handover."],
    ["University","BSc Computer Science — Gretsa University","Graduated with a 3.57 GPA. Secretary General of the Developer Club; Smart Attendance and Routine Builder among my projects."],
    ["Always","Learning — Cisco & HarvardX","Networking and computer-science courses in progress, alongside four years of hands-on IT support."]
  ];

  /* ---------- render ---------- */
  function el(html){ var d=document.createElement("div"); d.innerHTML=html; return d.firstElementChild; }
  var track = document.getElementById("marqueeTrack");
  var seq = marqueeItems.map(function(s){return "<span>"+s+"</span><b>✦</b>";}).join("");
  track.innerHTML = seq + seq;

  var grid = document.getElementById("projectGrid");
  projects.forEach(function(p){
    var card = el('<article class="project-card reveal">' +
      '<div class="browser-mock" aria-hidden="true"><div class="browser-bar"><i></i><i></i><i></i><span class="browser-url">'+p.url+'</span></div>' +
      '<div class="mock-body" style="background:'+p.accent+'"><div class="mock-hero-line"></div><div class="mock-line" style="width:82%"></div><div class="mock-line" style="width:58%"></div>' +
      '<div class="mock-grid"><i></i><i></i><i></i></div></div></div>' +
      '<p class="font-mono text-[11px] tracking-[.16em] uppercase text-mint">'+p.kind+'</p>' +
      '<h3 class="font-display text-2xl font-bold mt-2">'+p.title+'</h3>' +
      '<p class="text-sage mt-3 leading-relaxed">'+p.blurb+'</p>' +
      '<div class="chip-row mt-5">'+p.tags.map(function(t){return "<span>"+t+"</span>";}).join("")+'</div>' +
      (p.link ? '<a class="inline-block mt-5 text-mint font-semibold" href="'+p.link+'" target="_blank" rel="noopener">Visit GitHub ↗</a>' : '') +
      '</article>');
    card.addEventListener("pointermove", function(e){
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX-r.left)/r.width*100)+"%");
      card.style.setProperty("--my", ((e.clientY-r.top)/r.height*100)+"%");
    });
    grid.appendChild(card);
  });

  var sg = document.getElementById("serviceGrid");
  services.forEach(function(s){
    sg.appendChild(el('<article class="service-card reveal"><div class="icon-badge"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+s.icon+'</svg></div>' +
      '<h3 class="font-display text-2xl font-bold">'+s.title+'</h3><p class="text-sage mt-3 leading-relaxed">'+s.text+'</p></article>'));
  });

  var sup = document.getElementById("supportGrid");
  support.forEach(function(s){
    sup.appendChild(el('<article class="support-card reveal"><h3 class="font-display text-xl font-bold flex items-center gap-2"><span class="text-teal2">✦</span>'+s[0]+'</h3><p class="text-sage mt-2.5 leading-relaxed text-[15px]">'+s[1]+'</p></article>'));
  });

  var bars = document.getElementById("skillBars");
  skills.forEach(function(s){
    bars.appendChild(el('<div><div class="skill-head"><span>'+s[0]+'</span><span>'+s[1]+'%</span></div>' +
      '<div class="skill-track"><div class="skill-fill" data-w="'+s[1]+'"></div></div></div>'));
  });
  document.getElementById("toolboxChips").innerHTML = toolbox.map(function(t){return "<span>"+t+"</span>";}).join("");

  var tl = document.getElementById("timeline");
  journey.forEach(function(j){
    var li = document.createElement("li"); li.className = "reveal";
    li.innerHTML = '<p class="when">'+j[0]+'</p><h3 class="font-display text-2xl font-bold mt-1.5">'+j[1]+'</h3><p class="text-sage mt-2 leading-relaxed max-w-2xl">'+j[2]+'</p>';
    tl.appendChild(li);
  });

  /* ---------- terminal typing ---------- */
  var lines = [
    '<span class="cmd">$</span> stephen --support-check',
    '✓ workstations online        <span class="ok">OK</span>',
    '✓ Wi-Fi / LAN connectivity   <span class="ok">OK</span>',
    '✓ printers & peripherals     <span class="ok">OK</span>',
    '✓ backups verified           <span class="ok">OK</span>',
    '✓ users trained & smiling    <span class="ok">OK</span>',
    '<span class="cmd">$</span> availability: immediate · shifts: yes'
  ];
  var term = document.getElementById("terminalBody");
  if (reduced) { term.innerHTML = lines.join("\n"); }
  else {
    var li2 = 0;
    (function typeLine(){
      if (li2 >= lines.length) return;
      term.innerHTML += (li2 ? "\n" : "") + lines[li2++];
      setTimeout(typeLine, li2 === 1 ? 500 : 420);
    })();
  }

  /* ---------- nav / progress / glow / copy ---------- */
  var menuBtn = document.getElementById("menuBtn"), mobileMenu = document.getElementById("mobileMenu");
  menuBtn.addEventListener("click", function(){
    var open = mobileMenu.classList.toggle("hidden") === false;
    menuBtn.setAttribute("aria-expanded", open);
  });
  mobileMenu.addEventListener("click", function(){ mobileMenu.classList.add("hidden"); });

  var bar = document.getElementById("progressBar"), glow = document.getElementById("cursor-glow");
  window.addEventListener("scroll", function(){
    var h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  }, { passive:true });
  if (!reduced) window.addEventListener("pointermove", function(e){
    glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
  }, { passive:true });

  var copyBtn = document.getElementById("copyEmail"), copyStatus = document.getElementById("copyStatus");
  copyBtn.addEventListener("click", function(){
    var email = "stephenkimanzi3022@gmail.com";
    function done(){ copyStatus.textContent = "Copied: " + email; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(email).then(done, done);
    else done();
  });

  /* ---------- hero canvas particles ---------- */
  var canvas = document.getElementById("heroCanvas");
  if (canvas && !reduced) {
    var ctx = canvas.getContext("2d"), pts = [], W, H, mouse = {x:-999,y:-999};
    function resize(){
      W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight;
      var n = Math.min(90, Math.floor(W * H / 16000)); pts = [];
      for (var i=0;i<n;i++) pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.8+.6});
    }
    resize(); window.addEventListener("resize", resize);
    canvas.parentElement.addEventListener("pointermove", function(e){
      var r = canvas.getBoundingClientRect(); mouse.x = e.clientX-r.left; mouse.y = e.clientY-r.top;
    });
    (function draw(){
      ctx.clearRect(0,0,W,H);
      pts.forEach(function(p){
        p.x += p.vx; p.y += p.vy;
        if (p.x<0||p.x>W) p.vx*=-1; if (p.y<0||p.y>H) p.vy*=-1;
        var dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.hypot(dx,dy);
        if (d<130 && d>0){ p.x += dx/d*.7; p.y += dy/d*.7; }
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle = "rgba(94,234,212,.65)"; ctx.fill();
      });
      for (var i=0;i<pts.length;i++) for (var j=i+1;j<pts.length;j++){
        var a=pts[i],b=pts[j],dd=Math.hypot(a.x-b.x,a.y-b.y);
        if (dd<115){ ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
          ctx.strokeStyle="rgba(45,212,191,"+(0.16*(1-dd/115))+")"; ctx.lineWidth=1; ctx.stroke(); }
      }
      requestAnimationFrame(draw);
    })();
  }

  /* ---------- counters ---------- */
  function animateCount(elm){
    var target = parseFloat(elm.dataset.count), dec = parseInt(elm.dataset.decimals||"0",10), t0 = null;
    function step(t){ if(!t0)t0=t; var p=Math.min((t-t0)/1600,1);
      elm.textContent = (target*(1-Math.pow(1-p,3))).toFixed(dec);
      if(p<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }

  /* ---------- GSAP animations (graceful fallback) ---------- */
  if (window.gsap && !reduced) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(".hero-in", {y:44,opacity:0}, {y:0,opacity:1,duration:1.05,stagger:.13,ease:"power3.out",delay:.15});
    gsap.utils.toArray(".reveal").forEach(function(elm){
      gsap.to(elm, {y:0,opacity:1,duration:.95,ease:"power3.out",
        scrollTrigger:{trigger:elm,start:"top 88%"}});
    });
    gsap.utils.toArray(".skill-fill").forEach(function(f){
      gsap.to(f, {width:f.dataset.w+"%",duration:1.4,ease:"power3.out",
        scrollTrigger:{trigger:f,start:"top 90%"}});
    });
    document.querySelectorAll("[data-count]").forEach(function(elm){
      ScrollTrigger.create({trigger:elm,start:"top 92%",once:true,onEnter:function(){animateCount(elm);}});
    });
    gsap.to(".mp-1",{y:-18,scrollTrigger:{trigger:".flagship",start:"top bottom",end:"bottom top",scrub:1.2}});
    gsap.to(".mp-3",{y:22,scrollTrigger:{trigger:".flagship",start:"top bottom",end:"bottom top",scrub:1.2}});
  } else {
    document.body.classList.add("no-anim");
    document.querySelectorAll(".skill-fill").forEach(function(f){ f.style.width = f.dataset.w+"%"; });
    document.querySelectorAll("[data-count]").forEach(function(elm){
      elm.textContent = parseFloat(elm.dataset.count).toFixed(parseInt(elm.dataset.decimals||"0",10));
    });
  }
})();
