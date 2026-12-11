/* ============================================================
   TECHFIX — vanilla JS
   ============================================================ */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------- Mobile navigation ---------- */
  const header = document.getElementById("header");
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = siteNav.querySelectorAll("a");

  const closeNav = () => {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Открыть меню");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  });

  navLinks.forEach((link) => link.addEventListener("click", closeNav));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && siteNav.classList.contains("is-open")) {
      closeNav();
      navToggle.focus();
    }
  });

  document.addEventListener("click", (e) => {
    if (
      siteNav.classList.contains("is-open") &&
      !siteNav.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      closeNav();
    }
  });

  /* ---------- Smooth scrolling ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId.length <= 1) return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      closeNav();

      // The privacy placeholder link has no section — ignore it here.
      if (targetId === "#") return;

      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
      history.replaceState(null, "", targetId);
    });
  });

  /* ---------- Sticky header & back-to-top ---------- */
  const backToTop = document.getElementById("back-to-top");

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    backToTop.hidden = false;
    backToTop.classList.toggle("is-visible", window.scrollY > 600);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  });

  /* ---------- Active nav link on scroll ---------- */
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const linkMap = new Map();
  document.querySelectorAll(".site-nav__link").forEach((link) => {
    const id = link.getAttribute("href").slice(1);
    linkMap.set(id, link);
  });

  const highlightNav = () => {
    const from = window.scrollY + header.offsetHeight + 40;
    let currentId = "";
    sections.forEach((section) => {
      if (from >= section.offsetTop) currentId = section.id;
    });

    linkMap.forEach((link, id) => {
      link.classList.toggle("is-active", id === currentId);
    });
  };

  window.addEventListener("scroll", highlightNav, { passive: true });
  highlightNav();

  /* ---------- Scroll reveal ---------- */
  const revealElements = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealElements.forEach((el) => observer.observe(el));
  }

  /* ---------- Privacy placeholder ---------- */
  const privacyLink = document.getElementById("privacy-link");
  if (privacyLink) {
    privacyLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.alert(
        "Раздел «Политика конфиденциальности» является заполнителем для демо-проекта."
      );
    });
  }

  /* ---------- Contact form validation ---------- */
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  const validators = {
    name: (value) => value.trim().length >= 2,
    phone: (value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 14;
    },
    service: (value) => value !== "",
    message: (value) => value.trim().length >= 10,
  };

  const fieldError = {
    name: "name-error",
    phone: "phone-error",
    service: "service-error",
    message: "message-error",
  };

  const showError = (field, hasError) => {
    const wrapper = field.closest(".form-field");
    const errorEl = document.getElementById(fieldError[field.name]);
    wrapper.classList.toggle("has-error", hasError);
    if (errorEl) errorEl.hidden = !hasError;
    field.setAttribute("aria-invalid", String(hasError));
  };

  const validateField = (field) => {
    const check = validators[field.name];
    if (!check) return true;
    const valid = check(field.value);
    showError(field, !valid);
    return valid;
  };

  if (form && formStatus) {
    form.querySelectorAll("input, select, textarea").forEach((field) => {
      field.addEventListener("blur", () => {
        if (field.value !== "") validateField(field);
      });
      field.addEventListener("input", () => {
        if (field.closest(".form-field").classList.contains("has-error")) {
          validateField(field);
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const fields = Array.from(
        form.querySelectorAll("input, select, textarea")
      );
      const allValid = fields.map(validateField).every(Boolean);

      if (!allValid) {
        formStatus.hidden = false;
        formStatus.classList.remove("is-success");
        formStatus.classList.add("is-error");
        formStatus.textContent =
          "Пожалуйста, исправьте выделенные поля и попробуйте снова.";
        const firstInvalid = form.querySelector(".has-error input, .has-error select, .has-error textarea");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // No backend: show a demonstration message instead of sending data.
      form.reset();
      form
        .querySelectorAll(".form-field")
        .forEach((f) => f.classList.remove("has-error"));
      formStatus.hidden = false;
      formStatus.classList.remove("is-error");
      formStatus.classList.add("is-success");
      formStatus.textContent =
        "Демонстрация: форма прошла проверку, но заявка не отправляется — для приёма заявок требуется подключение серверной части.";
      formStatus.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "nearest",
      });
    });
  }
})();
