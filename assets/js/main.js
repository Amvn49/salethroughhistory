/* SALÉ — Mémoire d'une ville
   Language switcher, navigation, reveal animations and gallery lightbox */

(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var STORAGE_KEY = "sale-memoire-lang";
  var SUPPORTED = ["en", "fr", "ar"];
  var LANG_ORDER = ["en", "fr", "ar"];
  var currentLang = "en";
  var currentIndex = 0;
  var lastFocused = null;

  var TEXT = {
    next: {
      en: "Français",
      fr: "العربية",
      ar: "English"
    },
    nextLabel: {
      en: "Français — Switch language to French",
      fr: "العربية — التبديل إلى اللغة العربية",
      ar: "English — Switch language to English"
    },
    menuOpen: { en: "Open menu", fr: "Ouvrir le menu", ar: "فتح القائمة" },
    menuClose: { en: "Close menu", fr: "Fermer le menu", ar: "إغلاق القائمة" },
    galleryPrefix: {
      en: "Open photograph: ",
      fr: "Ouvrir la photographie : ",
      ar: "فتح الصورة: "
    }
  };

  var langButtons = Array.prototype.slice.call(document.querySelectorAll(".lang-toggle"));
  var menuToggle = document.getElementById("menuToggle");
  var navlinks = document.getElementById("navlinks");
  var header = document.querySelector(".site-header");
  var galleryButtons = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
  var lightbox = document.getElementById("lightbox");
  var lbImage = document.getElementById("lb-image");
  var lbCaption = document.getElementById("lb-caption");
  var lbCredit = document.getElementById("lb-credit");
  var lbClose = lightbox ? lightbox.querySelector(".lb-close") : null;
  var lbPrev = lightbox ? lightbox.querySelector(".lb-prev") : null;
  var lbNext = lightbox ? lightbox.querySelector(".lb-next") : null;

  function storedLanguage() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.indexOf(saved) !== -1 ? saved : null;
    } catch (error) {
      return null;
    }
  }

  function saveLanguage(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* The site still works when storage is blocked. */
    }
  }

  function initialLanguage() {
    var saved = storedLanguage();
    if (saved) return saved;
    var candidates = window.navigator.languages || [window.navigator.language || "en"];
    for (var i = 0; i < candidates.length; i += 1) {
      var value = String(candidates[i] || "").toLowerCase();
      if (value.indexOf("ar") === 0) return "ar";
      if (value.indexOf("fr") === 0) return "fr";
      if (value.indexOf("en") === 0) return "en";
    }
    return "en";
  }

  function setMenu(open) {
    if (!menuToggle || !navlinks) return;
    navlinks.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? TEXT.menuClose[currentLang] : TEXT.menuOpen[currentLang]
    );
  }

  function setLanguageButtons() {
    langButtons.forEach(function (button) {
      button.setAttribute("aria-label", TEXT.nextLabel[currentLang]);
      var label = button.querySelector("[data-en]");
      if (label) label.textContent = TEXT.next[currentLang];
    });
  }

  function applyLanguage(lang, persist) {
    if (SUPPORTED.indexOf(lang) === -1) return;
    currentLang = lang;

    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    document.querySelectorAll("[data-en][data-ar]").forEach(function (el) {
      var value = el.dataset[lang];
      if (typeof value === "undefined") value = el.dataset.en;
      if (typeof value === "undefined") return;
      if (el.tagName === "META") {
        el.setAttribute("content", value);
      } else if (el.tagName === "TITLE") {
        el.textContent = value;
      } else {
        el.innerHTML = value;
      }
    });

    document.querySelectorAll("[data-alt-en][data-alt-ar]").forEach(function (el) {
      el.setAttribute("alt", el.getAttribute("data-alt-" + lang) || el.getAttribute("data-alt-en") || "");
    });

    document.querySelectorAll("[data-aria-en][data-aria-ar]").forEach(function (el) {
      el.setAttribute("aria-label", el.getAttribute("data-aria-" + lang) || el.getAttribute("data-aria-en") || "");
    });

    document.querySelectorAll("[data-title-en][data-title-ar]").forEach(function (el) {
      el.setAttribute("title", el.getAttribute("data-title-" + lang) || el.getAttribute("data-title-en") || "");
    });

    document.querySelectorAll("[data-caption-en][data-caption-ar]").forEach(function (el) {
      /* Gallery buttons use these attributes for labels; never replace their content. */
      if (el.classList && el.classList.contains("gallery-item")) return;
      el.textContent = el.getAttribute("data-caption-" + lang) || el.getAttribute("data-caption-en") || "";
    });

    galleryButtons.forEach(function (button, index) {
      var caption = button.getAttribute("data-caption-" + lang) || button.getAttribute("data-caption-en") || "";
      button.setAttribute("aria-label", TEXT.galleryPrefix[currentLang] + caption);
      if (index === currentIndex && lightbox && lightbox.open) renderLightbox();
    });

    setLanguageButtons();
    setMenu(navlinks ? navlinks.classList.contains("open") : false);

    if (persist) saveLanguage(lang);
  }

  function renderLightbox() {
    if (!galleryButtons[currentIndex] || !lbImage) return;
    var button = galleryButtons[currentIndex];
    var image = button.querySelector("img");
    lbImage.src = image.currentSrc || image.src;
    lbImage.alt = image.alt || "";
    if (lbCaption) lbCaption.textContent = button.getAttribute("data-caption-" + currentLang) || "";
    if (lbCredit) lbCredit.textContent = button.getAttribute("data-credit") || "";
  }

  function openLightbox(index) {
    if (!lightbox) return;
    currentIndex = index;
    lastFocused = document.activeElement;
    renderLightbox();
    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }
  }

  function closeLightbox() {
    if (!lightbox) return;
    if (typeof lightbox.close === "function") lightbox.close();
    else lightbox.removeAttribute("open");
  }

  function stepLightbox(step) {
    if (!galleryButtons.length) return;
    currentIndex = (currentIndex + step + galleryButtons.length) % galleryButtons.length;
    renderLightbox();
  }

  langButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var nextLang = LANG_ORDER[(LANG_ORDER.indexOf(currentLang) + 1) % LANG_ORDER.length];
      applyLanguage(nextLang, true);
    });
  });

  if (menuToggle && navlinks) {
    menuToggle.addEventListener("click", function () {
      setMenu(!navlinks.classList.contains("open"));
    });
    navlinks.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("click", function (event) {
      if (header && !header.contains(event.target)) setMenu(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 980) setMenu(false);
    });
  }

  galleryButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
      openLightbox(index);
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", function () { stepLightbox(-1); });
  if (lbNext) lbNext.addEventListener("click", function () { stepLightbox(1); });

  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener("close", function () {
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    setMenu(false);
    if (lightbox && lightbox.open) closeLightbox();
  });

  var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reducedMotion) {
    revealItems.forEach(function (el) { el.classList.add("in-view"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    revealItems.forEach(function (el) { observer.observe(el); });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  applyLanguage(initialLanguage(), false);
})();
