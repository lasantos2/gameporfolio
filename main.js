/* Luis Santos — portfolio interactions.
   No dependencies, no trackers. Every feature is progressive enhancement:
   the page reads and works fine without this file. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------ */
  /* Header: shadow once the page has scrolled                           */
  /* ------------------------------------------------------------------ */
  var header = document.querySelector(".site-header");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ------------------------------------------------------------------ */
  /* Mobile navigation                                                   */
  /* ------------------------------------------------------------------ */
  var navToggle = document.querySelector(".nav-toggle");
  var navMenu = document.getElementById("primary-nav");

  function setNav(open) {
    if (!header || !navToggle) return;
    header.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (navToggle && header && navMenu) {
    navToggle.addEventListener("click", function () {
      setNav(!header.classList.contains("nav-open"));
    });

    navMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.classList.contains("nav-open")) {
        setNav(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!header.classList.contains("nav-open")) return;
      if (!event.target.closest(".site-header")) setNav(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) setNav(false);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Scroll reveal                                                       */
  /* ------------------------------------------------------------------ */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    revealItems.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ------------------------------------------------------------------ */
  /* Scrollspy: highlight the section currently in view                  */
  /* ------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var active = id !== null && link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // At the top of the page (the hero) no section link should look current.
  window.addEventListener("scroll", function () {
    if (window.scrollY < 240) setActive(null);
  }, { passive: true });

  if ("IntersectionObserver" in window && sections.length) {
    var visible = new Map();
    var spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          visible.set(entry.target.id, entry.boundingClientRect.top);
        } else {
          visible.delete(entry.target.id);
        }
      });

      if (!visible.size) return;
      // The section whose top is nearest the top of the viewport wins.
      var current = sections
        .filter(function (section) { return visible.has(section.id); })
        .sort(function (a, b) { return visible.get(a.id) - visible.get(b.id); })[0];
      if (current) setActive(current.id);
    }, { rootMargin: "-38% 0px -52% 0px", threshold: 0 });

    sections.forEach(function (section) { spyObserver.observe(section); });
  }

  /* ------------------------------------------------------------------ */
  /* Lightbox for game screenshots                                       */
  /* ------------------------------------------------------------------ */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCap = document.getElementById("lightbox-cap");
  var lightboxCount = document.getElementById("lightbox-count");
  var lightboxClose = lightbox && lightbox.querySelector(".lightbox-close");
  var lightboxPrev = lightbox && lightbox.querySelector(".lightbox-prev");
  var lightboxNext = lightbox && lightbox.querySelector(".lightbox-next");

  var gallery = [];
  var galleryTitle = "";
  var galleryIndex = 0;
  var lastFocused = null;

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function renderSlide() {
    var item = gallery[galleryIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt || "";
    lightboxCap.textContent = galleryTitle;
    lightboxCount.textContent = pad(galleryIndex + 1) + " / " + pad(gallery.length);
    var multiple = gallery.length > 1;
    lightboxPrev.hidden = !multiple;
    lightboxNext.hidden = !multiple;
  }

  function openLightbox(items, title, startIndex, trigger) {
    gallery = items;
    galleryTitle = title || "";
    galleryIndex = startIndex || 0;
    lastFocused = trigger || document.activeElement;
    renderSlide();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.removeAttribute("src");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function stepLightbox(delta) {
    if (gallery.length < 2) return;
    galleryIndex = (galleryIndex + delta + gallery.length) % gallery.length;
    renderSlide();
  }

  if (lightbox && lightboxImg && lightboxClose) {
    Array.prototype.forEach.call(document.querySelectorAll(".media-btn[data-gallery]"), function (button) {
      button.addEventListener("click", function () {
        var items;
        try {
          items = JSON.parse(button.getAttribute("data-gallery"));
        } catch (error) {
          return;
        }
        if (!Array.isArray(items) || !items.length) return;
        openLightbox(items, button.getAttribute("data-gallery-title"), 0, button);
      });
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click", function () { stepLightbox(-1); });
    lightboxNext.addEventListener("click", function () { stepLightbox(1); });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepLightbox(1);
      } else if (event.key === "Tab") {
        // Keep keyboard focus inside the dialog.
        var focusable = [lightboxClose];
        if (!lightboxPrev.hidden) focusable.push(lightboxPrev, lightboxNext);
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Copy email address                                                  */
  /* ------------------------------------------------------------------ */
  var toast = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  var copyButton = document.getElementById("copy-email");
  if (copyButton) {
    var copyLabel = copyButton.querySelector("span");
    var originalLabel = copyLabel ? copyLabel.textContent : "";
    var resetTimer = null;

    copyButton.addEventListener("click", function () {
      var email = copyButton.getAttribute("data-email") || "";

      function done(ok) {
        if (!ok) {
          window.location.href = "mailto:" + email;
          return;
        }
        showToast("Email address copied to clipboard");
        if (copyLabel) {
          copyLabel.textContent = "Copied!";
          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(function () {
            copyLabel.textContent = originalLabel;
          }, 2000);
        }
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(function () { done(true); }, function () { done(legacyCopy(email)); });
      } else {
        done(legacyCopy(email));
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Footer year                                                         */
  /* ------------------------------------------------------------------ */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    var now = new Date().getFullYear();
    if (now > 2026) yearEl.textContent = String(now);
  }
})();
