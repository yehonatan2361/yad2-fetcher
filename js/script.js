(function () {
  "use strict";

  var STORAGE_KEY = "yehonatan_lang";
  var html = document.documentElement;
  var langToggle = document.getElementById("langToggle");

  function applyLang(lang) {
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "he" ? "rtl" : "ltr");

    document.querySelectorAll("[data-en]").forEach(function (el) {
      var text = el.getAttribute(lang === "he" ? "data-he" : "data-en");
      if (text !== null) el.textContent = text;
    });

    document.title = lang === "he" ? "יהונתן | מפתח אתרים" : "Yehonatan | Web Developer";
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function initLang() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    var lang = saved || (navigator.language && navigator.language.startsWith("he") ? "he" : "he");
    applyLang(lang);
  }

  langToggle.addEventListener("click", function () {
    var current = html.getAttribute("lang") === "he" ? "en" : "he";
    applyLang(current);
  });

  initLang();

  // Mobile nav
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  navToggle.addEventListener("click", function () {
    var isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
  mainNav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll reveal
  var revealTargets = document.querySelectorAll(
    ".about-grid, .work-card, .testimonial-card, .contact-grid"
  );
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealTargets.forEach(function (el) { io.observe(el); });

  // Contact form (AJAX submit via FormSubmit, no page reload)
  var form = document.getElementById("contactForm");
  var submitBtn = document.getElementById("submitBtn");
  var statusEl = document.getElementById("formStatus");

  function currentLang() { return html.getAttribute("lang") === "he" ? "he" : "en"; }

  var MESSAGES = {
    sending: { he: "שולח...", en: "Sending..." },
    ok: { he: "תודה! ההודעה נשלחה בהצלחה, אחזור אליכם בקרוב.", en: "Thanks! Your message was sent — I'll get back to you soon." },
    err: { he: "משהו השתבש. אפשר לנסות שוב או לכתוב ישירות למייל.", en: "Something went wrong. Please try again or email me directly." }
  };

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    submitBtn.setAttribute("disabled", "true");
    statusEl.className = "form-status";
    statusEl.textContent = MESSAGES.sending[currentLang()];

    var data = new FormData(form);
    fetch(form.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        if (res.ok) {
          statusEl.className = "form-status ok";
          statusEl.textContent = MESSAGES.ok[currentLang()];
          form.reset();
        } else {
          throw new Error("Bad response");
        }
      })
      .catch(function () {
        statusEl.className = "form-status err";
        statusEl.textContent = MESSAGES.err[currentLang()];
      })
      .finally(function () {
        submitBtn.removeAttribute("disabled");
      });
  });
})();
