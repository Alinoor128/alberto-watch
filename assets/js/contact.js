/**
 * Alberto Watch Company — Contact Form Validation & Local Demo Storage (contact.js)
 * Enforces:
 * - Strict Alphabets-Only locking on Full Name (numbers & special symbols locked out)
 * - Strict Digits-Only locking on Phone Number (alphabets & special symbols locked out)
 * - Full submit validation & localStorage demo persistence (no email dispatched)
 */

(function () {
  "use strict";

  const ENQUIRIES_STORAGE_KEY = "awc_demo_enquiries";

  /**
   * Show brief inline feedback when blocked characters are attempted
   */
  function flashLockWarning(inputEl, hintEl, warningMessage, defaultMessage) {
    if (!inputEl || !hintEl) return;
    inputEl.classList.add("is-locked-flash");
    hintEl.classList.add("is-warning");
    hintEl.textContent = warningMessage;

    clearTimeout(inputEl._lockTimer);
    inputEl._lockTimer = setTimeout(function () {
      inputEl.classList.remove("is-locked-flash");
      hintEl.classList.remove("is-warning");
      hintEl.textContent = defaultMessage;
    }, 1600);
  }

  /**
   * Lock Name field to Alphabets (A-Z, a-z) and Spaces only
   */
  function bindAlphabetOnlyLock(nameInput, hintEl) {
    if (!nameInput) return;
    const defaultHint = "Only letters (A–Z) and spaces are permitted.";

    nameInput.addEventListener("keydown", function (event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const controlKeys = [
        "Backspace",
        "Delete",
        "Tab",
        "Escape",
        "Enter",
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Home",
        "End"
      ];
      if (controlKeys.indexOf(event.key) !== -1) return;

      if (!/^[A-Za-z ]$/.test(event.key)) {
        event.preventDefault();
        flashLockWarning(
          nameInput,
          hintEl,
          "Numbers and symbols are locked in the Name field — alphabets only.",
          defaultHint
        );
      }
    });

    nameInput.addEventListener("input", function () {
      const cleaned = nameInput.value.replace(/[^A-Za-z\s]/g, "").replace(/\s{2,}/g, " ");
      if (nameInput.value !== cleaned) {
        nameInput.value = cleaned;
        flashLockWarning(
          nameInput,
          hintEl,
          "Numbers and symbols are locked in the Name field — alphabets only.",
          defaultHint
        );
      }
    });
  }

  /**
   * Lock Phone Number field to Numeric Digits (0-9) only
   */
  function bindNumbersOnlyLock(phoneInput, hintEl) {
    if (!phoneInput) return;
    const defaultHint = "Only numeric digits (0–9) are permitted.";

    phoneInput.addEventListener("keydown", function (event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const controlKeys = [
        "Backspace",
        "Delete",
        "Tab",
        "Escape",
        "Enter",
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Home",
        "End"
      ];
      if (controlKeys.indexOf(event.key) !== -1) return;

      if (!/^[0-9]$/.test(event.key)) {
        event.preventDefault();
        flashLockWarning(
          phoneInput,
          hintEl,
          "Alphabets and symbols are locked in the Phone field — numbers only.",
          defaultHint
        );
      }
    });

    phoneInput.addEventListener("input", function () {
      const cleaned = phoneInput.value.replace(/[^0-9]/g, "");
      if (phoneInput.value !== cleaned) {
        phoneInput.value = cleaned;
        flashLockWarning(
          phoneInput,
          hintEl,
          "Alphabets and symbols are locked in the Phone field — numbers only.",
          defaultHint
        );
      }
    });
  }

  function renderSavedEnquiries() {
    const listContainer = document.getElementById("savedEnquiriesList");
    if (!listContainer) return;

    const enquiries = JSON.parse(localStorage.getItem(ENQUIRIES_STORAGE_KEY) || "[]");
    if (!enquiries.length) {
      listContainer.innerHTML =
        '<p class="small text-secondary mb-0">No demo enquiries saved in this browser yet.</p>';
      return;
    }

    listContainer.innerHTML = enquiries
      .slice()
      .reverse()
      .slice(0, 5)
      .map(function (entry) {
        const phoneDisplay = entry.phone ? " · " + entry.phone : "";
        return (
          '<div class="border-bottom py-3">' +
          '  <div class="d-flex justify-content-between gap-2 small text-secondary mb-1">' +
          "    <span>" + entry.subject + "</span>" +
          '    <span class="tabular-nums">' + entry.submittedAt + "</span>" +
          "  </div>" +
          '  <div class="fw-medium text-dark">' +
          entry.name +
          " (" +
          entry.email +
          phoneDisplay +
          ")</div>" +
          '  <p class="small text-secondary mb-0 mt-1">' + entry.message + "</p>" +
          "</div>"
        );
      })
      .join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("awcContactForm");
    if (!form) return;

    const nameInput = document.getElementById("contactName");
    const phoneInput = document.getElementById("contactPhone");
    const emailInput = document.getElementById("contactEmail");
    const subjectSelect = document.getElementById("contactSubject");
    const messageInput = document.getElementById("contactMessage");
    const nameHint = document.getElementById("nameLockHint");
    const phoneHint = document.getElementById("phoneLockHint");
    const alertBox = document.getElementById("contactFormAlert");
    const clearBtn = document.getElementById("clearDemoEnquiriesBtn");

    // Apply live input locking
    bindAlphabetOnlyLock(nameInput, nameHint);
    bindNumbersOnlyLock(phoneInput, phoneHint);

    // Pre-populate message if arriving from a product detail modal
    const params = new URLSearchParams(window.location.search);
    const watchParam = params.get("watch");
    if (watchParam && subjectSelect && messageInput) {
      subjectSelect.value = "Timepiece Purchase Enquiry";
      messageInput.value =
        "I would like to enquire about boutique availability and viewing for the " + watchParam + ".";
    }

    renderSavedEnquiries();

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = nameInput.value.trim();
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const email = emailInput.value.trim();
      const subject = subjectSelect.value.trim();
      const message = messageInput.value.trim();

      const errors = [];
      if (!/^[A-Za-z\s]{2,}$/.test(name)) {
        errors.push("Full Name must contain alphabets only (minimum 2 letters).");
      }
      if (!/^[0-9]{7,15}$/.test(phone)) {
        errors.push("Phone Number must contain digits only (7 to 15 numbers).");
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Please enter a valid email address.");
      }
      if (!subject) {
        errors.push("Please select an enquiry subject.");
      }
      if (message.length < 10) {
        errors.push("Please enter a message of at least 10 characters.");
      }

      if (errors.length > 0) {
        alertBox.className = "border border-dark p-3 mb-4 bg-light text-dark small";
        alertBox.innerHTML =
          "<strong>Please review the form:</strong><ul class='mb-0 mt-1 ps-3'>" +
          errors
            .map(function (err) {
              return "<li>" + err + "</li>";
            })
            .join("") +
          "</ul>";
        alertBox.classList.remove("d-none");
        return;
      }

      const existing = JSON.parse(localStorage.getItem(ENQUIRIES_STORAGE_KEY) || "[]");
      existing.push({
        name: name,
        phone: phone,
        email: email,
        subject: subject,
        message: message,
        submittedAt: new Date().toLocaleString("en-GB")
      });
      localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(existing));

      alertBox.className = "border border-dark p-3 mb-4 bg-dark text-white small";
      alertBox.innerHTML =
        "<strong>Enquiry Recorded Locally:</strong> Thank you, " +
        name +
        ". Your demo enquiry has been saved in browser localStorage. Because this is a static frontend project, no external email was sent.";
      alertBox.classList.remove("d-none");

      form.reset();
      renderSavedEnquiries();
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        localStorage.removeItem(ENQUIRIES_STORAGE_KEY);
        renderSavedEnquiries();
      });
    }
  });
})();
