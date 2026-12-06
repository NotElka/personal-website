/**
 * Main UI Controller — Elmurad Abdrakhmanov Portfolio
 * Handles i18n initialization, consolidated rAF-throttled scroll tracking
 * (sticky header + active section), accessible modal mobile drawer menu
 * (focus trap + inert background + focus restoration), and reduced-motion-safe scroll reveal.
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
        if (targetLang && targetLang !== document.documentElement.lang) {
          window.setLanguage(targetLang, { announce: true });
        }
      });
    });
  }

  function initScrollNavigation() {
    const header = document.getElementById("site-header");
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));

    let currentActiveId = null;

    function setActiveLink(sectionId) {
      if (!sectionId || sectionId === currentActiveId) {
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

    if (sections.length && navLinks.length) {
      setActiveLink(sections[0].id);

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
    }

    function updateOnScroll() {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      }

      if (sections.length && navLinks.length) {
        const nearBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 40;
        if (nearBottom) {
          setActiveLink(sections[sections.length - 1].id);
        } else if (window.scrollY < 40) {
          setActiveLink(sections[0].id);
        }
      }
    }

    updateOnScroll();

    let scrollTicking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (!scrollTicking) {
          scrollTicking = true;
          window.requestAnimationFrame(function () {
            updateOnScroll();
            scrollTicking = false;
          });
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

    const backgroundLandmarks = [
      document.getElementById("site-header"),
      document.getElementById("main-content"),
      document.querySelector("footer"),
    ].filter(Boolean);

    const focusableSelectors =
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

    let isOpen = false;

    function setBackgroundInert(inertState) {
      backgroundLandmarks.forEach(function (el) {
        el.inert = inertState;
        if (inertState) {
          el.setAttribute("inert", "");
        } else {
          el.removeAttribute("inert");
        }
      });
    }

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
      setBackgroundInert(true);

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
      setBackgroundInert(false);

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
        const targetSelector = link.getAttribute("href");
        closeMenu(false);

        if (targetSelector && targetSelector.length > 1) {
          const targetSection = document.querySelector(targetSelector);
          if (targetSection) {
            if (!targetSection.hasAttribute("tabindex")) {
              targetSection.setAttribute("tabindex", "-1");
            }
            try {
              targetSection.focus({ preventScroll: true });
            } catch (_err) {
              targetSection.focus();
            }
          }
        }
      });
    });

    document.addEventListener("keydown", function (event) {
      if (!isOpen) {
        return;
      }

      if (event.key === "Escape") {
        closeMenu(true);
        return;
      }

      if (event.key === "Tab") {
        const focusables = Array.from(
          drawer.querySelectorAll(focusableSelectors)
        );
        if (!focusables.length) {
          return;
        }
        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === firstEl) {
          event.preventDefault();
          lastEl.focus();
        } else if (!event.shiftKey && document.activeElement === lastEl) {
          event.preventDefault();
          firstEl.focus();
        }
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
    initScrollNavigation();
    initMobileMenu();
    initScrollReveal();
  });
})();
