'use strict';

/**
 * The mascot: what it says, its little hop, and how it rotates.
 * Rendering is handled by MascotModel (WebGL); if WebGL is missing,
 * the flat image is rotated with CSS instead.
 */
const Mascot = (() => {
  const INTRO_MS = 1500;
  const REST_ANGLE = -18;         // slight three-quarter view
  const SWAY_DEGREES = 12;
  const IDLE_BEFORE_SWAY_MS = 2200;

  const rotation = { x: 0, y: REST_ANGLE - 360 };

  let messageKey = 'mascot.hello';
  let typingTimer = null;

  // ---- speech -------------------------------------------------------------

  function say(key) {
    const bubble = $('#bubble');
    const text = $('#bubble-text');
    const message = i18n.t(key);

    messageKey = key;
    clearTimeout(typingTimer);
    bubble.classList.remove('is-typing');
    bubble.classList.add('is-thinking');

    typingTimer = setTimeout(() => {
      bubble.classList.replace('is-thinking', 'is-typing');
      let shown = 0;

      const typeNext = () => {
        text.textContent = message.slice(0, ++shown);
        if (shown < message.length) {
          typingTimer = setTimeout(typeNext, 22);
        } else {
          typingTimer = setTimeout(() => bubble.classList.remove('is-typing'), 900);
        }
      };
      typeNext();
    }, 380);
  }

  /** Re-render the current message after a language change, without retyping. */
  function refresh() {
    const bubble = $('#bubble');
    const busy = bubble.classList.contains('is-thinking') || bubble.classList.contains('is-typing');
    if (!busy) $('#bubble-text').textContent = i18n.t(messageKey);
  }

  function hop() {
    const body = $('#mascot-body');
    body.classList.remove('is-hopping');
    void body.offsetWidth;
    body.classList.add('is-hopping');
    body.addEventListener('animationend', () => body.classList.remove('is-hopping'), { once: true });
  }

  // ---- rotation -----------------------------------------------------------

  function initRotation() {
    const scene = $('#scene');
    const flat = $('#mascot-flat');
    const startedAt = performance.now();

    let dragging = false;
    let velocity = 0;
    let lastX = 0;
    let lastY = 0;
    let lastMoveAt = 0;
    let releasedAt = 0;

    flat.src = window.MASCOT_SRC;

    scene.addEventListener('pointerdown', (event) => {
      if (event.target.closest('a, button')) return;
      dragging = true;
      velocity = 0;
      lastX = event.clientX;
      lastY = event.clientY;
      lastMoveAt = performance.now();
      scene.classList.add('is-dragging');
      scene.setPointerCapture(event.pointerId);
    });

    scene.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;

      rotation.y += dx * 0.55;
      rotation.x = clamp(rotation.x - dy * 0.3, -22, 22);
      velocity = (dx * 0.55 / Math.max(8, now - lastMoveAt)) * 16;

      lastX = event.clientX;
      lastY = event.clientY;
      lastMoveAt = now;
    });

    const release = () => {
      if (!dragging) return;
      dragging = false;
      releasedAt = performance.now();
      scene.classList.remove('is-dragging');
    };
    scene.addEventListener('pointerup', release);
    scene.addEventListener('pointercancel', release);

    scene.addEventListener('dblclick', () => {
      velocity = 22;
      releasedAt = performance.now();
      hop();
    });

    const tick = (now) => {
      const elapsed = now - startedAt;

      if (elapsed < INTRO_MS) {
        // one full turn while dropping onto the podium
        rotation.y = REST_ANGLE - 360 + 360 * easeOutCubic(elapsed / INTRO_MS);
      } else if (!dragging) {
        rotation.y += velocity;
        velocity *= 0.94;

        const settled = Math.abs(velocity) < 0.05 && now - releasedAt > IDLE_BEFORE_SWAY_MS;
        if (settled) {
          // drift back to the nearest front-facing angle and sway gently
          const turns = Math.round((rotation.y - REST_ANGLE) / 360);
          const target = REST_ANGLE + turns * 360 + SWAY_DEGREES * Math.sin(now / 1700);
          rotation.y += (target - rotation.y) * 0.025;
          rotation.x += (0 - rotation.x) * 0.05;
        }
      }

      flat.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  return { say, refresh, hop, rotation, initRotation };
})();
