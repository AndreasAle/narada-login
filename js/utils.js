'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

const canHover = matchMedia('(hover: hover)').matches;

function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
  return text.replace(/[&<>"]/g, (char) => map[char]);
}

/** Re-run an element's CSS entry animation. */
function replayAnimation(el) {
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = '';
}

function shake(el) {
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
}

/** Show a spinner on the button while a fake request runs. */
async function simulateRequest(button, ms = 1000) {
  button.classList.add('is-loading');
  button.disabled = true;
  await wait(ms);
  button.classList.remove('is-loading');
  button.disabled = false;
}

/**
 * Password strength from 0 (too weak) to 4 (very strong).
 * Returns -1 for an empty password.
 */
function passwordStrength(password) {
  if (!password) return -1;
  if (password.length < 8) return 0;

  let score = 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (password.length >= 12 && score >= 3) score = 4;
  return score;
}
