/**
 * Main UI Controller — Elmurad Abdrakhmanov Portfolio
 * Handles i18n initialization, sticky header state, active section tracking,
 * accessible mobile drawer menu, and reduced-motion-safe scroll reveal.
 */
(function () {
  "use strict";

  function initLanguageSwitcher() {
    if (!window.I18N || typeof window.setLanguage !== "function") {
      return;
    }

    const initialLang = window.I18N.getInitialLanguage();
    window.setLanguage(initialLang, { announce: false });

    const langButtons = document.querySelectorAll("[data-lang]");
    langButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const targetLang = button.getAttribute("data-lang");
        if (targetLang) {
          window.setLanguage(targetLang, { announce: true });
        }
      });
    });
  }

  function initStickyHeader() {
    const header = document.getElementById("site-header");
    if (!header) {
      return;
    }

    function updateHeaderState() {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
  }

  function initActiveSectionHighlighting() {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));

    if (!sections.length || !navLinks.length) {
      return;
    }

    let currentActiveId = sections[0].id;

    function setActiveLink(sectionId) {
      if (!sectionId) {
        return;
      }
      currentActiveId = sectionId;
      navLinks.forEach(function (link) {
        const href = link.getAttribute("href");
        const isActive = href === "#" + sectionId;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    setActiveLink(currentActiveId);

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveLink(entry.target.id);
            }
          });
        },
        {
          rootMargin: "-25% 0px -60% 0px",
          threshold: 0,
        }
      );

      sections.forEach(function (section) {
        observer.observe(section);
      });
    }

    // Ensure the last section (#contact) highlights when scrolled to the bottom
    window.addEventListener(
      "scroll",
      function () {
        const nearBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 40;
        if (nearBottom) {
          setActiveLink(sections[sections.length - 1].id);
        } else if (window.scrollY < 40) {
          setActiveLink(sections[0].id);
        }
      },
      { passive: true }
    );
  }

  function initMobileMenu() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const closeBtn = document.getElementById("mobile-menu-close");
    const drawer = document.getElementById("mobile-menu");
    const backdrop = document.getElementById("mobile-menu-backdrop");

    if (!toggleBtn || !drawer || !backdrop) {
      return;
    }

    let isOpen = false;

    function openMenu() {
      if (isOpen) {
        return;
      }
      isOpen = true;
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";

      if (closeBtn) {
        closeBtn.focus();
      }
    }

    function closeMenu(restoreFocus) {
      if (!isOpen) {
        return;
      }
      isOpen = false;
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";

      if (restoreFocus) {
        toggleBtn.focus();
      }
    }

    toggleBtn.addEventListener("click", function () {
      if (isOpen) {
        closeMenu(true);
      } else {
        openMenu();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        closeMenu(true);
      });
    }

    backdrop.addEventListener("click", function () {
      closeMenu(true);
    });

    const drawerLinks = drawer.querySelectorAll("a[href^='#']");
    drawerLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen) {
        closeMenu(true);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768 && isOpen) {
        closeMenu(false);
      }
    });
  }

  function initScrollReveal() {
    const revealElements = Array.from(document.querySelectorAll(".reveal"));
    if (!revealElements.length) {
      return;
    }

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    document.documentElement.classList.add("js-reveal-ready");

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.05,
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLanguageSwitcher();
    initStickyHeader();
    initActiveSectionHighlighting();
    initMobileMenu();
    initScrollReveal();
  });
})();
