(function () {
  const i18n = {
    en: {
      "nav.classes": "Classes",
      "nav.prices": "Prices",
      "nav.workshops": "Workshops",
      "nav.retreats": "Retreats",
      "nav.library": "Library",
      "nav.about": "About",
      "nav.contact": "Contact",
      "nav.login": "Login",
      booking: "Booking",
      calendar: "Calendar",
      highlights: "Highlights",
      location: "Location",
      included: "Included",
      schedule: "Schedule",
      roomsPrices: "Rooms + Prices"
    },
    de: {
      "nav.classes": "Klassen",
      "nav.prices": "Preise",
      "nav.workshops": "Workshops",
      "nav.retreats": "Retreats",
      "nav.library": "Bibliothek",
      "nav.about": "Über",
      "nav.contact": "Kontakt",
      "nav.login": "Login",
      booking: "Buchung",
      calendar: "Kalender",
      highlights: "Highlights",
      location: "Ort",
      included: "Inklusive",
      schedule: "Zeitplan",
      roomsPrices: "Zimmer + Preise"
    }
  };

  const header = document.querySelector("[data-header]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const headerPanel = document.querySelector("[data-header-panel]");
  const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));

  function setActiveLinkByHash(hash) {
    if (!hash) return;
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === hash;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function initActiveNavBySection() {
    if (!navLinks.length) return;

    const sectionToNavHash = {
      top: "",
      classes: "#classes",
      prices: "#prices",
      workshops: "#workshops",
      retreats: "#retreats",
      library: "#library",
      about: "#about",
      contact: "#contact"
    };

    const sections = Array.from(document.querySelectorAll("[data-section]"));
    let lastHash = "";

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (!visible.length) return;

        const sectionId = visible[0].target.id || visible[0].target.dataset.section || "";
        const mappedHash = sectionToNavHash[sectionId] || "";

        if (mappedHash !== lastHash) {
          lastHash = mappedHash;
          if (mappedHash) {
            setActiveLinkByHash(mappedHash);
          } else {
            navLinks.forEach((link) => {
              link.classList.remove("is-active");
              link.removeAttribute("aria-current");
            });
          }
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.4, 0.6]
      }
    );

    sections.forEach((section) => observer.observe(section));

    if (window.location.hash) {
      setActiveLinkByHash(window.location.hash);
    }
  }

  function initMobileMenu() {
    if (!menuToggle || !header || !headerPanel) return;

    menuToggle.addEventListener("click", function () {
      const open = header.classList.toggle("is-menu-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    headerPanel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", function () {
        header.classList.remove("is-menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initHeaderScrollState() {
    if (!header) return;

    const update = function () {
      const scrolled = window.scrollY > 24;
      header.classList.toggle("is-scrolled", scrolled);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function initAccordion() {
    const root = document.querySelector("[data-accordion-root]");
    if (!root) return;

    const items = Array.from(root.querySelectorAll(".accordion-item"));

    function closeItem(item) {
      item.classList.remove("is-open");
      const trigger = item.querySelector("[data-accordion-trigger]");
      const panel = item.querySelector("[data-accordion-panel]");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
      if (panel) panel.hidden = true;
    }

    function openItem(item) {
      item.classList.add("is-open");
      const trigger = item.querySelector("[data-accordion-trigger]");
      const panel = item.querySelector("[data-accordion-panel]");
      if (trigger) trigger.setAttribute("aria-expanded", "true");
      if (panel) panel.hidden = false;
    }

    items.forEach((item) => {
      const trigger = item.querySelector("[data-accordion-trigger]");
      if (!trigger) return;

      trigger.addEventListener("click", function () {
        const isOpen = item.classList.contains("is-open");
        items.forEach((other) => {
          if (other !== item) closeItem(other);
        });
        if (isOpen) {
          closeItem(item);
        } else {
          openItem(item);
        }
      });
    });

    items.forEach((item) => {
      if (item.classList.contains("is-open")) openItem(item);
      else closeItem(item);
    });
  }

  function applyLanguage(lang) {
    const dict = i18n[lang] || i18n.en;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      if (dict[key]) node.textContent = dict[key];
    });

    document.querySelectorAll("[data-lang-option]").forEach((button) => {
      const active = button.dataset.langOption === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function initLanguageToggle() {
    const buttons = document.querySelectorAll("[data-lang-option]");
    if (!buttons.length) return;

    const stored = localStorage.getItem("lang");
    const initialLang = stored === "de" ? "de" : "en";
    applyLanguage(initialLang);

    buttons.forEach((button) => {
      button.addEventListener("click", function () {
        const lang = button.dataset.langOption === "de" ? "de" : "en";
        localStorage.setItem("lang", lang);
        applyLanguage(lang);
      });
    });
  }

  initActiveNavBySection();
  initMobileMenu();
  initHeaderScrollState();
  initAccordion();
  initLanguageToggle();
})();
