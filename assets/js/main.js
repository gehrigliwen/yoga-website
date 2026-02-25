(function () {
  const CONFIG = {
    BOOKING_CALENDAR_URL: "BOOKING_CALENDAR_URL_PLACEHOLDER",
    PRICING_URL: "PRICING_URL_PLACEHOLDER",
    MOMOYOGA_SCHEDULE_SCRIPT_URL: "MOMOYOGA_JS_EMBED_SNIPPET_PLACEHOLDER"
  };

  const i18n = {
    en: {
      "nav.classes": "Classes",
      "nav.prices": "Prices",
      "nav.workshops": "Workshops",
      "nav.retreats": "Retreats",
      "nav.about": "About",
      "nav.contact": "Contact",
      "nav.login": "Login",
      "home.eyebrow": "Frankfurt Yoga Studio",
      "home.title": "Grounded yoga practice in Frankfurt.",
      "home.subtitle": "Classes, passes and booking are managed via Momoyoga.",
      "home.ctaPrimary": "Book a class",
      "home.ctaSecondary": "Trial Pass - 3 classes for EUR43",
      "classes.eyebrow": "Booking",
      "classes.title": "Classes",
      "classes.policy1": "Limited spots (max 20). Please book in advance.",
      "classes.policy2": "Free cancellation up to 12 hours before class.",
      "classes.ctaBook": "Book classes",
      "classes.ctaLogin": "Login",
      "classes.ctaPass": "Buy a pass",
      "classes.fallbackText": "Booking calendar will appear here once Momoyoga is connected.",
      "classes.fallbackButton": "Open booking calendar",
      "prices.eyebrow": "Pricing",
      "prices.title": "Prices",
      "prices.trial.title": "Trial Pass",
      "prices.trial.note": "New students",
      "prices.dropin.title": "Drop-in",
      "prices.card10.title": "10-class card",
      "prices.monthly.title": "Monthly",
      "prices.monthlyXxl.title": "Monthly XXL",
      "prices.quarterly.title": "Quarterly",
      "prices.cta.eyebrow": "Passes",
      "prices.cta.title": "Buy a pass",
      "prices.cta.button": "Buy a pass",
      "prices.cta.login": "Login",
      "faq.eyebrow": "FAQ",
      "faq.payment.q": "How can I pay?",
      "faq.payment.a": "Online payment, bank transfer, or pay at the studio (depending on the option you select in Momoyoga)."
    },
    de: {
      "nav.classes": "Klassen",
      "nav.prices": "Preise",
      "nav.workshops": "Workshops",
      "nav.retreats": "Retreats",
      "nav.about": "Über",
      "nav.contact": "Kontakt",
      "nav.login": "Login",
      "home.eyebrow": "Yoga Studio Frankfurt",
      "home.title": "Geerdete Yogapraxis in Frankfurt.",
      "home.subtitle": "Klassen, Pässe und Buchung werden über Momoyoga verwaltet.",
      "home.ctaPrimary": "Klasse buchen",
      "home.ctaSecondary": "Trial Pass - 3 Klassen für EUR43",
      "classes.eyebrow": "Buchung",
      "classes.title": "Klassen",
      "classes.policy1": "Begrenzte Plätze (max. 20). Bitte buche im Voraus.",
      "classes.policy2": "Kostenlose Stornierung bis 12 Stunden vor Kursbeginn.",
      "classes.ctaBook": "Klassen buchen",
      "classes.ctaLogin": "Login",
      "classes.ctaPass": "Pass kaufen",
      "classes.fallbackText": "Der Buchungskalender erscheint hier, sobald Momoyoga verbunden ist.",
      "classes.fallbackButton": "Buchungskalender öffnen",
      "prices.eyebrow": "Preise",
      "prices.title": "Preise",
      "prices.trial.title": "Trial Pass",
      "prices.trial.note": "Neue Schüler:innen",
      "prices.dropin.title": "Einzelstunde",
      "prices.card10.title": "10er-Karte",
      "prices.monthly.title": "Monat",
      "prices.monthlyXxl.title": "Monat XXL",
      "prices.quarterly.title": "Quartal",
      "prices.cta.eyebrow": "Pässe",
      "prices.cta.title": "Pass kaufen",
      "prices.cta.button": "Pass kaufen",
      "prices.cta.login": "Login",
      "faq.eyebrow": "FAQ",
      "faq.payment.q": "Wie kann ich bezahlen?",
      "faq.payment.a": "Online-Zahlung, Überweisung oder Zahlung im Studio (abhängig von der Option, die du in Momoyoga auswählst)."
    }
  };

  const pageToNav = {
    home: "",
    classes: "classes",
    prices: "prices"
  };

  function isPlaceholder(value) {
    return !value || /PLACEHOLDER/.test(value);
  }

  function initMobileMenu() {
    const header = document.querySelector("[data-header]");
    const toggle = document.querySelector("[data-menu-toggle]");
    const panel = document.querySelector("[data-header-panel]");
    if (!header || !toggle || !panel) return;

    toggle.addEventListener("click", function () {
      const isOpen = header.classList.toggle("is-menu-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    panel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", function () {
        header.classList.remove("is-menu-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initActiveNav() {
    const page = document.body.dataset.page || "";
    const target = pageToNav[page];
    if (!target) return;
    document.querySelectorAll("[data-nav]").forEach((link) => {
      const isActive = link.dataset.nav === target;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function applyLanguage(lang) {
    const dict = i18n[lang] || i18n.en;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      if (dict[key]) node.textContent = dict[key];
    });
    document.querySelectorAll("[data-lang-option]").forEach((btn) => {
      const active = btn.dataset.langOption === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function initLanguageToggle() {
    const buttons = document.querySelectorAll("[data-lang-option]");
    if (!buttons.length) return;
    const stored = localStorage.getItem("lang");
    const initial = stored === "de" ? "de" : "en";
    applyLanguage(initial);
    buttons.forEach((button) => {
      button.addEventListener("click", function () {
        const lang = button.dataset.langOption === "de" ? "de" : "en";
        localStorage.setItem("lang", lang);
        applyLanguage(lang);
      });
    });
  }

  function renderMomoyogaFallback(container) {
    const fallback = document.createElement("div");
    fallback.className = "momoyoga-fallback";

    const text = document.createElement("p");
    text.className = "muted-text";
    text.dataset.i18n = "classes.fallbackText";
    text.textContent = i18n.en["classes.fallbackText"];

    const button = document.createElement("a");
    button.className = "btn btn-accent";
    button.dataset.i18n = "classes.fallbackButton";
    button.textContent = i18n.en["classes.fallbackButton"];
    button.href = CONFIG.BOOKING_CALENDAR_URL;
    button.target = "_blank";
    button.rel = "noopener noreferrer";

    fallback.appendChild(text);
    fallback.appendChild(button);
    container.innerHTML = "";
    container.appendChild(fallback);
  }

  function loadExternalScript(src) {
    return new Promise(function (resolve, reject) {
      const existing = document.querySelector('script[data-momoyoga-script="true"]');
      if (existing) {
        resolve();
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.dataset.momoyogaScript = "true";
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  function loadMomoyogaSchedule() {
    const container = document.getElementById("momoyoga-schedule");
    if (!container) return;

    /* MOMOYOGA_JS_EMBED_SNIPPET_PLACEHOLDER
       Paste the official Momoyoga JavaScript schedule integration snippet here.
       Momoyoga does not support iframe embeds for the schedule; use their JS integration.
    */

    if (isPlaceholder(CONFIG.MOMOYOGA_SCHEDULE_SCRIPT_URL)) {
      renderMomoyogaFallback(container);
      return;
    }

    loadExternalScript(CONFIG.MOMOYOGA_SCHEDULE_SCRIPT_URL)
      .then(function () {
        if (!container.hasChildNodes()) {
          renderMomoyogaFallback(container);
        }
      })
      .catch(function () {
        renderMomoyogaFallback(container);
      });
  }

  initMobileMenu();
  initActiveNav();
  initLanguageToggle();
  loadMomoyogaSchedule();
})();
