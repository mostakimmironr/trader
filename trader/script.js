/* =========================================================
   INTERNATIONAL TRADER
   One-shot 5-second Telegram redirect
========================================================= */

(() => {
  "use strict";

  // ==================== SETTINGS ====================
  const TELEGRAM_LINK = "https://t.me/+o9anh3Nom_E4NjFl";
  const COUNTDOWN_SECONDS = 5;

  // ==================== ELEMENTS ====================
  const number = document.getElementById("countdownNumber");
  const progress = document.getElementById("progressBar");
  const card = document.getElementById("countdownCard");

  // Stop safely if the countdown elements are missing.
  if (!number || !progress || !card) return;

  // The countdown is intentionally one-shot.
  // Clicking/tapping the timer does NOT restart it.
  let remaining = COUNTDOWN_SECONDS;
  let finished = false;

  // Make the countdown card non-interactive.
  card.setAttribute("aria-label", "Automatic redirect countdown");
  card.setAttribute("role", "status");

  // ==================== UPDATE TIMER ====================
  const updateTimer = () => {
    number.textContent = String(remaining);

    const elapsed = COUNTDOWN_SECONDS - remaining;
    const percent = (elapsed / COUNTDOWN_SECONDS) * 100;
    progress.style.width = `${percent}%`;
  };

  // ==================== REDIRECT ====================
  const redirectToTelegram = () => {
    if (finished) return;
    finished = true;

    number.textContent = "0";
    progress.style.width = "100%";

    // Direct navigation keeps the redirect reliable on mobile and desktop.
    window.location.href = TELEGRAM_LINK;
  };

  // ==================== START ONCE ====================
  updateTimer();

  const timer = window.setInterval(() => {
    remaining -= 1;
    updateTimer();

    if (remaining <= 0) {
      window.clearInterval(timer);
      redirectToTelegram();
    }
  }, 1000);
})();
