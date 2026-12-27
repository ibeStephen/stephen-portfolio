/* Stephen Kimanzi — portfolio
   Small things only: footer year, copy-email button, gentle scroll reveal. */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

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

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sections = document.querySelectorAll(".reveal, .stagger");
  document.querySelectorAll(".stagger").forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child, i) {
      child.style.transitionDelay = (i * 0.07) + "s";
    });
  });
  if (reduced || !("IntersectionObserver" in window)) {
    sections.forEach(function (el) { el.classList.add("visible"); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  sections.forEach(function (el) { observer.observe(el); });
})();
