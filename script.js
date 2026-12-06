
"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const currentYear = document.getElementById("current-year");

  const moonIcon = `
    <path d="M20.2 15.5A8.5 8.5 0 0 1 8.5 3.8 8.5 8.5 0 1 0 20.2 15.5Z"></path>
  `;

  const sunIcon = `
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2v2"></path>
    <path d="M12 20v2"></path>
    <path d="m4.93 4.93 1.42 1.42"></path>
    <path d="m17.65 17.65 1.42 1.42"></path>
    <path d="M2 12h2"></path>
    <path d="M20 12h2"></path>
    <path d="m4.93 19.07 1.42-1.42"></path>
    <path d="m17.65 6.35 1.42-1.42"></path>
  `;

  function updateThemeIcon() {
    const isLight = root.classList.contains("light-theme");

    themeIcon.innerHTML = isLight ? sunIcon : moonIcon;
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark mode" : "Switch to light mode"
    );
    themeToggle.setAttribute(
      "title",
      isLight ? "Switch to dark mode" : "Switch to light mode"
    );
  }

  function setTheme(theme) {
    const isLight = theme === "light";

    root.classList.toggle("light-theme", isLight);
    localStorage.setItem("phetboy-theme", isLight ? "light" : "dark");

    updateThemeIcon();
  }

  if (themeToggle && themeIcon) {
    updateThemeIcon();

    themeToggle.addEventListener("click", function () {
      const isLight = root.classList.contains("light-theme");
      setTheme(isLight ? "dark" : "light");
    });
  }

  function closeMobileMenu() {
    if (!navLinks || !menuToggle) return;

    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("is-open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", function (event) {
      const clickedInsideMenu = navLinks.contains(event.target);
      const clickedMenuButton = menuToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedMenuButton) {
        closeMobileMenu();
      }
    });
  }

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }
});
