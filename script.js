"use strict";

// All personal information and destination URLs live in index.html.
// This script only enhances the existing, working HTML.
const year = document.querySelector("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());

const avatar = document.querySelector(".avatar");
if (avatar?.dataset.photo) {
  const photo = new Image(160, 160);
  photo.alt = document.querySelector("h1").textContent.trim().replace(/\.$/, "");
  photo.className = "avatar-photo";
  photo.decoding = "async";
  photo.addEventListener("load", () => {
    avatar.replaceChildren(photo);
    avatar.classList.add("has-photo");
  }, { once: true });
  // A missing or invalid photo leaves the initials visible; no broken image is shown.
  photo.src = avatar.dataset.photo;
}

const copyButton = document.querySelector(".copy-email");
const contactLink = document.querySelector('.destination[href^="mailto:"]');
const status = document.querySelector(".copy-status");
const manualCopy = document.querySelector(".manual-copy");
const emailInput = document.querySelector("#email-address");

if (copyButton && contactLink && status && manualCopy && emailInput) {
  const email = decodeURIComponent(contactLink.getAttribute("href").slice(7).split("?")[0]);
  const label = copyButton.querySelector("span");
  let resetTimer;
  let announcementTimer;
  let copying = false;
  copyButton.hidden = false;
  emailInput.value = email;

  function announce(message) {
    clearTimeout(announcementTimer);
    status.textContent = "";
    announcementTimer = setTimeout(() => { status.textContent = message; }, 50);
  }

  function selectEmail() {
    manualCopy.hidden = false;
    emailInput.focus();
    emailInput.select();
    emailInput.setSelectionRange(0, email.length);
  }

  copyButton.addEventListener("click", async () => {
    if (copying) return;
    copying = true;
    clearTimeout(resetTimer);
    let copied = false;

    // Use the secure-context API first; in-app browsers may deny clipboard access.
    try {
      if (window.isSecureContext && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch { /* The selectable fallback below remains available. */ }

    if (!copied) {
      selectEmail();
      try {
        // A compatibility path for older embedded browsers; failure is handled below.
        copied = document.execCommand("copy");
      } catch { /* Leave the address selected for manual copying. */ }
    }

    if (copied) {
      manualCopy.hidden = true;
      copyButton.focus({ preventScroll: true });
      copyButton.dataset.copied = "true";
      label.textContent = "Copied";
      announce("Email address copied to clipboard.");
      resetTimer = setTimeout(() => {
        label.textContent = "Copy email";
        delete copyButton.dataset.copied;
      }, 2500);
    } else {
      label.textContent = "Copy email";
      delete copyButton.dataset.copied;
      announce("Automatic copying is unavailable. The email address is selected below. Use your device’s copy command.");
    }
    copying = false;
  });
}
