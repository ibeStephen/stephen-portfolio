/* Stephen Kimanzi — portfolio
   Small things only: scroll reveal, scrollspy, short/long bio, copy email, year. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* Short / long bio toggle */
  var shortBtn = document.getElementById("bio-short-btn");
  var longBtn = document.getElementById("bio-long-btn");
  var shortBio = document.getElementById("bio-short");
  var longBio = document.getElementById("bio-long");
  function setBio(long) {
    if (!shortBio || !longBio) return;
    shortBio.hidden = long;
    longBio.hidden = !long;
    shortBtn.setAttribute("aria-pressed", String(!long));
    longBtn.setAttribute("aria-pressed", String(long));
    /* restart the fade */
    var shown = long ? longBio : shortBio;
    shown.style.animation = "none";
    void shown.offsetWidth;
    shown.style.animation = "";
  }
  if (shortBtn && longBtn) {
    shortBtn.addEventListener("click", function () { setBio(false); });
    longBtn.addEventListener("click", function () { setBio(true); });
  }

  /* Copy email */
  var copyBtn = document.getElementById("copy-email");
  var copyNote = document.getElementById("copy-note");
  if (copyBtn && navigator.clipboard) {
    copyBtn.addEventListener("click", function () {
      navigator.clipboard.writeText("stephenkimanzi3022@gmail.com").then(
        function () { if (copyNote) copyNote.textContent = "Email copied."; },
        function () { if (copyNote) copyNote.textContent = "Could not copy — the address is above."; }
      );
    });
  } else if (copyBtn) {
    copyBtn.style.display = "none";
  }

  /* Scroll reveal + stagger */
  var revealEls = document.querySelectorAll(".reveal, .stagger");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* Scrollspy for the identity rail */
  var spyLinks = document.querySelectorAll("[data-spy]");
  if (spyLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    spyLinks.forEach(function (link) { byId[link.getAttribute("data-spy")] = link; });
    var spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          spyLinks.forEach(function (l) { l.classList.remove("active"); });
          var link = byId[entry.target.id];
          if (link) link.classList.add("active");
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    Object.keys(byId).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) spyObserver.observe(section);
    });
  }
})();
