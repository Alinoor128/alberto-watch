/**
 * Alberto Watch Company — Core Site Script (main.js)
 * Handles:
 * 1. Browser-based Visitor Counter (localStorage demo counter)
 * 2. Active Navigation Highlighting
 * 3. Live Bottom Scrolling Ticker (Date, Time & HTML5 Geolocation)
 * 4. Subtle Scroll Fade-In Animations
 * 5. Newsletter Demo Subscription (localStorage)
 */

(function () {
  "use strict";

  const VISITOR_STORAGE_KEY = "awc_visitor_count";
  const SESSION_COUNTED_KEY = "awc_session_counted";
  const GEO_CACHE_KEY = "awc_geo_label";
  const NEWSLETTER_KEY = "awc_newsletter_subscribers";

  /**
   * Format numbers cleanly with thousand separators (e.g., PKR 3,850,000)
   */
  window.awcFormatPKR = function (amount) {
    return "PKR " + Number(amount).toLocaleString("en-PK");
  };

  /**
   * Attach resilient fallback if an image fails to load
   */
  window.awcAttachImageFallback = function (imgElement, labelText) {
    if (!imgElement) return;
    imgElement.addEventListener("error", function () {
      const parent = imgElement.parentElement;
      if (!parent || parent.querySelector(".awc-img-fallback")) return;
      imgElement.style.display = "none";
      const fallback = document.createElement("div");
      fallback.className = "awc-img-fallback";
      fallback.innerHTML =
        '<span style="font-family:var(--awc-font-serif);font-size:1.1rem;color:#111111;">ALBERTO WATCH CO.</span>' +
        '<span style="margin-top:0.35rem;font-size:0.78rem;">' +
        (labelText || "Timepiece Photograph") +
        "</span>";
      parent.appendChild(fallback);
    });
  };

  /**
   * 1. Visitor Counter (localStorage demonstration counter)
   * Increments once per browser session and persists across visits in this browser.
   */
  function initVisitorCounter() {
    const counterEl = document.getElementById("visitorCountValue");
    if (!counterEl) return;

    let count = parseInt(localStorage.getItem(VISITOR_STORAGE_KEY) || "0", 10);
    if (isNaN(count) || count < 0) {
      count = 0;
    }

    if (!sessionStorage.getItem(SESSION_COUNTED_KEY)) {
      count += 1;
      localStorage.setItem(VISITOR_STORAGE_KEY, String(count));
      sessionStorage.setItem(SESSION_COUNTED_KEY, "1");
    } else if (count === 0) {
      count = 1;
      localStorage.setItem(VISITOR_STORAGE_KEY, "1");
    }

    counterEl.textContent = String(count).padStart(4, "0");
  }

  /**
   * 2. Active Menu Highlighting based on current HTML filename
   */
  function initActiveNav() {
    const path = window.location.pathname;
    let currentPage = path.substring(path.lastIndexOf("/") + 1);
    if (!currentPage || currentPage === "") {
      currentPage = "index.html";
    }

    const navLinks = document.querySelectorAll(".awc-nav-link[data-page]");
    navLinks.forEach(function (link) {
      const pageTarget = link.getAttribute("data-page");
      if (pageTarget === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    });
  }

  /**
   * 3. Live Scrolling Bottom Ticker (Date, Time & Geolocation)
   */
  function initLiveTicker() {
    const track = document.getElementById("awcTickerTrack");
    if (!track) return;

    let locationLabel = sessionStorage.getItem(GEO_CACHE_KEY) || "Requesting location...";

    function formatTickerText() {
      const now = new Date();
      const dateStr = now.toLocaleDateString("en-GB", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric"
      });
      const timeStr = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      });

      return (
        '<span class="awc-ticker-item">' +
        "<span>ALBERTO WATCH COMPANY</span>" +
        '<span class="awc-ticker-sep">/</span>' +
        "<span>DATE: " + dateStr + "</span>" +
        '<span class="awc-ticker-sep">/</span>' +
        "<span>TIME: " + timeStr + "</span>" +
        '<span class="awc-ticker-sep">/</span>' +
        "<span>LOCATION: " + locationLabel + "</span>" +
        "</span>"
      );
    }

    function renderTicker() {
      const unit = formatTickerText();
      // Duplicate content so marquee loops seamlessly
      track.innerHTML = unit + unit + unit;
    }

    renderTicker();
    setInterval(renderTicker, 1000);

    // Request HTML5 Geolocation if not already cached in this session
    if (!sessionStorage.getItem(GEO_CACHE_KEY)) {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          function (position) {
            const lat = position.coords.latitude.toFixed(2);
            const lon = position.coords.longitude.toFixed(2);
            locationLabel = "Lat " + lat + "°, Lon " + lon + "°";
            sessionStorage.setItem(GEO_CACHE_KEY, locationLabel);
            renderTicker();
          },
          function () {
            locationLabel = "Location unavailable";
            sessionStorage.setItem(GEO_CACHE_KEY, locationLabel);
            renderTicker();
          },
          { timeout: 8000, maximumAge: 300000 }
        );
      } else {
        locationLabel = "Location unavailable";
        sessionStorage.setItem(GEO_CACHE_KEY, locationLabel);
        renderTicker();
      }
    }
  }

  /**
   * 4. Scroll Fade-In Observer
   */
  function initScrollReveal() {
    const elements = document.querySelectorAll(".awc-fade-in");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /**
   * 5. Home Newsletter Demo Subscription (stored locally in localStorage)
   */
  function initNewsletterForm() {
    const form = document.getElementById("awcNewsletterForm");
    if (!form) return;

    const emailInput = document.getElementById("newsletterEmail");
    const feedback = document.getElementById("newsletterFeedback");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!emailInput || !feedback) return;

      const email = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        feedback.textContent = "Please enter a valid email address.";
        feedback.className = "small mt-2 text-dark";
        return;
      }

      const existing = JSON.parse(localStorage.getItem(NEWSLETTER_KEY) || "[]");
      if (!existing.includes(email)) {
        existing.push(email);
        localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(existing));
      }

      feedback.textContent =
        "Saved locally for demonstration (" + email + "). No external email was sent.";
      feedback.className = "small mt-2 text-dark fw-medium";
      form.reset();
    });
  }

  /**
   * Attach fallback listeners to static images already in the DOM
   */
  function initStaticImageFallbacks() {
    const images = document.querySelectorAll("img[data-fallback-label]");
    images.forEach(function (img) {
      window.awcAttachImageFallback(img, img.getAttribute("data-fallback-label"));
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initVisitorCounter();
    initActiveNav();
    initLiveTicker();
    initScrollReveal();
    initNewsletterForm();
    initStaticImageFallbacks();
  });
})();
