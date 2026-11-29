/* SALÉ — Mémoire d'une ville
   Language switcher, navigation, archive tools, reveal animations and gallery lightbox */

(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var STORAGE_KEY = "sale-memoire-lang";
  var FAVOURITES_KEY = "sale-memoire-favourites";
  var SUPPORTED = ["en", "fr", "ar"];
  var currentLang = "en";
  var currentIndex = 0;
  var lastFocused = null;
  var activeFilter = "all";

  var TEXT = {
    menuOpen: { en: "Open menu", fr: "Ouvrir le menu", ar: "فتح القائمة" },
    menuClose: { en: "Close menu", fr: "Fermer le menu", ar: "إغلاق القائمة" },
    galleryPrefix: {
      en: "Open photograph: ",
      fr: "Ouvrir la photographie : ",
      ar: "فتح الصورة: "
    },
    showingAll: {
      en: "Showing all {count} archive records.",
      fr: "Affichage des {count} notices d'archives.",
      ar: "عرض جميع بطاقات الأرشيف البالغة {count}."
    },
    showingSome: {
      en: "Showing {count} of {total} archive records.",
      fr: "Affichage de {count} notices sur {total}.",
      ar: "عرض {count} من {total} بطاقة في الأرشيف."
    },
    noResults: {
      en: "No archive records match this search and filter.",
      fr: "Aucune notice d'archives ne correspond à cette recherche et à ce filtre.",
      ar: "لا توجد بطاقات أرشيف تطابق هذا البحث وهذا التصفية."
    },
    noFavourites: {
      en: "No favourites are saved in this browser.",
      fr: "Aucun favori n'est enregistré dans ce navigateur.",
      ar: "لا توجد مفضلة محفوظة في هذا المتصفح."
    },
    searchPrompt: {
      en: "Type at least two letters to search.",
      fr: "Saisissez au moins deux lettres pour rechercher.",
      ar: "اكتب حرفين على الأقل للبحث."
    },
    searchCount: {
      en: "{count} matching page(s).",
      fr: "{count} page(s) correspondante(s).",
      ar: "{count} صفحة مطابقة."
    },
    searchNoResults: {
      en: "No pages match this search. Try another word or use the menu.",
      fr: "Aucune page ne correspond. Essayez un autre mot ou utilisez le menu.",
      ar: "لا توجد صفحات تطابق هذا البحث. جرّب كلمة أخرى أو استخدم القائمة."
    },
    searchUnavailable: {
      en: "The site index could not be loaded. Use the menu to browse.",
      fr: "L'index du site n'a pas pu être chargé. Utilisez le menu pour naviguer.",
      ar: "تعذّر تحميل فهرس الموقع. استخدم القائمة للتصفّح."
    },
    pageLabel: { en: "Page", fr: "Page", ar: "صفحة" }
  };

  var langDropdowns = Array.prototype.slice.call(document.querySelectorAll("[data-lang-dropdown]")).map(function (dropdown) {
    return {
      root: dropdown,
      trigger: dropdown.querySelector(".lang-trigger"),
      menu: dropdown.querySelector(".lang-menu"),
      options: Array.prototype.slice.call(dropdown.querySelectorAll(".lang-option"))
    };
  });
  var menuToggle = document.getElementById("menuToggle");
  var navlinks = document.getElementById("navlinks");
  var header = document.querySelector(".site-header");
  var langStatus = document.getElementById("lang-status");
  var galleryButtons = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
  var lightbox = document.getElementById("lightbox");
  var lbImage = document.getElementById("lb-image");
  var lbCaption = document.getElementById("lb-caption");
  var lbCredit = document.getElementById("lb-credit");
  var lbClose = lightbox ? lightbox.querySelector(".lb-close") : null;
  var lbPrev = lightbox ? lightbox.querySelector(".lb-prev") : null;
  var lbNext = lightbox ? lightbox.querySelector(".lb-next") : null;

  var archiveSearch = document.getElementById("archive-search");
  var archiveStatus = document.getElementById("archive-status");
  var archiveCards = Array.prototype.slice.call(document.querySelectorAll("[data-archive-card]"));
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".filter-button"));
  var favouriteButtons = Array.prototype.slice.call(document.querySelectorAll("[data-fav-id]"));
  var favourites = loadFavourites();

  var searchToggle = document.getElementById("searchToggle");
  var searchDialog = document.getElementById("site-search");
  var searchClose = document.getElementById("searchClose");
  var searchInput = document.getElementById("site-search-input");
  var searchStatus = document.getElementById("search-status");
  var searchResults = document.getElementById("search-results");
  var searchIndex = [];
  var searchLoaded = false;

  var archiveCorpus = archiveCards.map(function (card) {
    var parts = [card.textContent || "", card.getAttribute("data-category") || ""];
    ["en", "fr", "ar"].forEach(function (lang) {
      var nodes = card.querySelectorAll("[data-" + lang + "]");
      Array.prototype.forEach.call(nodes, function (node) {
        parts.push(node.getAttribute("data-" + lang) || "");
      });
    });
    return { card: card, text: normalise(parts.join(" ")) };
  });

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

  function loadFavourites() {
    try {
      var parsed = JSON.parse(window.localStorage.getItem(FAVOURITES_KEY) || "[]");
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (id) { return typeof id === "string"; });
    } catch (error) {
      return [];
    }
  }

  function saveFavourites() {
    try {
      window.localStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
    } catch (error) {
      /* Favourites remain usable for this page view only. */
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

  function normalise(value) {
    var text = String(value || "").toLowerCase();
    if (typeof text.normalize === "function") {
      text = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }
    return text
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/[-\u2010-\u2015\u2212]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function localValue(element, attribute, lang) {
    return element.getAttribute(attribute + "-" + lang) || element.getAttribute(attribute + "-en") || "";
  }

  function favouriteLabel(button, lang, active) {
    var card = button.closest ? button.closest("[data-archive-card]") : null;
    var heading = card ? card.querySelector("h3") : null;
    var title = heading ? localValue(heading, "data", lang).replace(/<[^>]*>/g, "") : "";
    var label = active ? localValue(button, "data-fav-active", lang) : localValue(button, "data-aria", lang);
    return title ? label + ": " + title : label;
  }

  function updateFavouriteButtons() {
    favouriteButtons.forEach(function (button) {
      var id = button.getAttribute("data-fav-id");
      var active = favourites.indexOf(id) !== -1;
      var star = button.querySelector("span");
      button.classList.toggle("is-favorite", active);
      button.setAttribute("aria-pressed", String(active));
      button.setAttribute("aria-label", favouriteLabel(button, currentLang, active));
      if (star) star.textContent = active ? "★" : "☆";
    });
  }

  function archiveStatusMessage(count, hasQuery) {
    var total = archiveCards.length;
    if (count === 0) {
      if (activeFilter === "favorite" && favourites.length === 0) return TEXT.noFavourites[currentLang];
      return TEXT.noResults[currentLang];
    }
    var template = activeFilter === "all" && !hasQuery ? TEXT.showingAll[currentLang] : TEXT.showingSome[currentLang];
    return template.replace("{count}", String(count)).replace("{total}", String(total));
  }

  function filterArchive() {
    if (!archiveCards.length) return;
    var query = normalise(archiveSearch ? archiveSearch.value : "");
    var terms = query ? query.split(" ") : [];
    var visible = 0;

    archiveCorpus.forEach(function (item) {
      var card = item.card;
      var button = card.querySelector("[data-fav-id]");
      var id = button ? button.getAttribute("data-fav-id") : "";
      var isFavourite = favourites.indexOf(id) !== -1;
      var category = card.getAttribute("data-category") || "";
      var categoryMatch = activeFilter === "all" ||
        (activeFilter === "favorite" ? isFavourite : category === activeFilter);
      var textMatch = terms.every(function (term) { return item.text.indexOf(term) !== -1; });
      var show = categoryMatch && textMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (archiveStatus) archiveStatus.textContent = archiveStatusMessage(visible, terms.length > 0);
  }

  function setActiveFilter(value) {
    activeFilter = value;
    filterButtons.forEach(function (button) {
      var selected = button.getAttribute("data-filter") === value;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    filterArchive();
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

  function closeLangMenu(dropdown, restoreFocus) {
    if (!dropdown || !dropdown.menu) return;
    dropdown.menu.hidden = true;
    if (dropdown.trigger) {
      dropdown.trigger.setAttribute("aria-expanded", "false");
      if (restoreFocus && typeof dropdown.trigger.focus === "function") {
        try { dropdown.trigger.focus({ preventScroll: true }); }
        catch (error) { dropdown.trigger.focus(); }
      }
    }
  }

  function closeAllLangMenus(restoreFocus) {
    langDropdowns.forEach(function (dropdown) { closeLangMenu(dropdown, restoreFocus); });
  }

  function focusLangOption(dropdown, index) {
    if (!dropdown || !dropdown.options.length) return;
    var option = dropdown.options[(index + dropdown.options.length) % dropdown.options.length];
    if (option && typeof option.focus === "function") {
      try { option.focus({ preventScroll: true }); }
      catch (error) { option.focus(); }
    }
  }

  function openLangMenu(dropdown) {
    if (!dropdown || !dropdown.menu) return;
    langDropdowns.forEach(function (other) {
      if (other !== dropdown) closeLangMenu(other, false);
    });
    dropdown.menu.hidden = false;
    if (dropdown.trigger) dropdown.trigger.setAttribute("aria-expanded", "true");
    var selected = -1;
    dropdown.options.forEach(function (option, index) {
      if (option.getAttribute("data-lang") === currentLang) selected = index;
    });
    focusLangOption(dropdown, selected >= 0 ? selected : 0);
  }

  function selectLanguage(lang, dropdown) {
    if (SUPPORTED.indexOf(lang) === -1) return;
    applyLanguage(lang, true);
    announceLanguage(lang);
    closeLangMenu(dropdown, true);
  }

  function updateLangDropdowns() {
    langDropdowns.forEach(function (dropdown) {
      if (!dropdown.menu) return;
      dropdown.menu.setAttribute("aria-label", localValue(dropdown.menu, "data-aria", currentLang));
      dropdown.options.forEach(function (option) {
        var selected = option.getAttribute("data-lang") === currentLang;
        option.setAttribute("aria-checked", String(selected));
        option.classList.toggle("is-selected", selected);
      });
    });
  }

  function announceLanguage(lang) {
    if (!langStatus) return;
    var message = langStatus.getAttribute("data-" + lang) || langStatus.getAttribute("data-en") || "";
    langStatus.textContent = "";
    window.setTimeout(function () { langStatus.textContent = message; }, 50);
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

    document.querySelectorAll("[data-placeholder-en][data-placeholder-ar]").forEach(function (el) {
      el.setAttribute("placeholder", el.getAttribute("data-placeholder-" + lang) || el.getAttribute("data-placeholder-en") || "");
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

    updateLangDropdowns();
    setMenu(navlinks ? navlinks.classList.contains("open") : false);
    updateFavouriteButtons();
    filterArchive();
    renderSearchResults();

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

  function localised(value) {
    if (!value) return "";
    if (typeof value === "string") return value;
    return value[currentLang] || value.en || "";
  }

  function setSearchStatus(message) {
    if (searchStatus) searchStatus.textContent = message;
  }

  function renderSearchResults() {
    if (!searchResults || !searchDialog || !searchDialog.open) return;
    searchResults.textContent = "";
    var query = normalise(searchInput ? searchInput.value : "").trim();
    if (query.length < 2) {
      setSearchStatus(TEXT.searchPrompt[currentLang]);
      return;
    }
    if (!searchLoaded) {
      setSearchStatus(TEXT.searchUnavailable[currentLang]);
      return;
    }
    var terms = query.split(" ");
    var matches = searchIndex.filter(function (entry) {
      var haystack = normalise([
        localised(entry.title),
        localised(entry.description),
        (entry.terms || []).join(" ")
      ].join(" "));
      return terms.every(function (term) { return haystack.indexOf(term) !== -1; });
    });
    setSearchStatus(TEXT.searchCount[currentLang].replace("{count}", String(matches.length)));
    if (!matches.length) {
      var empty = document.createElement("p");
      empty.className = "search-empty";
      empty.textContent = TEXT.searchNoResults[currentLang];
      searchResults.appendChild(empty);
      return;
    }
    matches.forEach(function (entry) {
      var link = document.createElement("a");
      link.className = "search-result";
      link.href = entry.url;
      var label = document.createElement("small");
      label.textContent = TEXT.pageLabel[currentLang];
      var title = document.createElement("strong");
      title.textContent = localised(entry.title);
      var description = document.createElement("span");
      description.textContent = localised(entry.description);
      link.appendChild(label);
      link.appendChild(title);
      link.appendChild(description);
      searchResults.appendChild(link);
    });
  }

  function openSearch() {
    if (!searchDialog) return;
    if (typeof searchDialog.showModal === "function") searchDialog.showModal();
    else searchDialog.setAttribute("open", "");
    renderSearchResults();
    if (searchInput && typeof searchInput.focus === "function") searchInput.focus();
  }

  function closeSearch() {
    if (!searchDialog) return;
    if (typeof searchDialog.close === "function") searchDialog.close();
    else searchDialog.removeAttribute("open");
  }

  function loadSearchIndex() {
    if (!searchToggle || typeof fetch !== "function") return;
    fetch("assets/js/search-index.json", { cache: "no-cache" })
      .then(function (response) {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json();
      })
      .then(function (data) {
        searchIndex = Array.isArray(data) ? data : [];
        searchLoaded = true;
        renderSearchResults();
      })
      .catch(function () {
        searchLoaded = false;
        renderSearchResults();
      });
  }

  langDropdowns.forEach(function (dropdown) {
    if (!dropdown.trigger || !dropdown.menu || !dropdown.options.length) return;

    dropdown.trigger.addEventListener("click", function () {
      if (dropdown.menu.hidden) openLangMenu(dropdown);
      else closeLangMenu(dropdown, true);
    });

    dropdown.trigger.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLangMenu(dropdown);
      } else if (event.key === "Escape") {
        closeLangMenu(dropdown, true);
      }
    });

    dropdown.options.forEach(function (option, index) {
      option.addEventListener("click", function () {
        selectLanguage(option.getAttribute("data-lang"), dropdown);
      });

      option.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          focusLangOption(dropdown, index + 1);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          focusLangOption(dropdown, index - 1);
        } else if (event.key === "Home") {
          event.preventDefault();
          focusLangOption(dropdown, 0);
        } else if (event.key === "End") {
          event.preventDefault();
          focusLangOption(dropdown, dropdown.options.length - 1);
        } else if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectLanguage(option.getAttribute("data-lang"), dropdown);
        } else if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          closeLangMenu(dropdown, true);
        } else if (event.key === "Tab") {
          closeLangMenu(dropdown, false);
        }
      });
    });

    dropdown.root.addEventListener("focusout", function (event) {
      if (!dropdown.root.contains(event.relatedTarget)) closeLangMenu(dropdown, false);
    });
  });

  document.addEventListener("click", function (event) {
    var insideDropdown = langDropdowns.some(function (dropdown) {
      return dropdown.root.contains(event.target);
    });
    if (!insideDropdown) closeAllLangMenus(false);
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

  if (archiveSearch) {
    archiveSearch.addEventListener("input", filterArchive);
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setActiveFilter(button.getAttribute("data-filter") || "all");
    });
  });

  favouriteButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var id = button.getAttribute("data-fav-id");
      var index = favourites.indexOf(id);
      if (index === -1) favourites.push(id);
      else favourites.splice(index, 1);
      saveFavourites();
      updateFavouriteButtons();
      filterArchive();
    });
  });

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

  if (searchToggle) searchToggle.addEventListener("click", openSearch);
  if (searchClose) searchClose.addEventListener("click", closeSearch);
  if (searchInput) searchInput.addEventListener("input", renderSearchResults);
  if (searchDialog) {
    searchDialog.addEventListener("click", function (event) {
      if (event.target === searchDialog) closeSearch();
    });
    searchDialog.addEventListener("close", function () {
      if (searchToggle && typeof searchToggle.focus === "function") searchToggle.focus();
    });
  }
  loadSearchIndex();

  document.addEventListener("keydown", function (event) {
    if (lightbox && lightbox.open && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault();
      stepLightbox(event.key === "ArrowLeft" ? -1 : 1);
      return;
    }
    if (event.key !== "Escape") return;
    setMenu(false);
    closeAllLangMenus(false);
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
