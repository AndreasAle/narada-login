'use strict';

/** Three quick questions shown after a new account is verified. */
const Onboarding = (() => {
  const ICONS = [
    [
      '<path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16"/>',
      '<path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3"/>',
      '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12"/>',
      '<path d="M4 10v4h3l6 4V6L7 10zM17 9a4 4 0 0 1 0 6"/>',
    ],
    [
      '<path d="M4 5h16v11H9l-5 4z"/>',
      '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
      '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
      '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
    ],
    [
      '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
      '<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c.8-3.5 3.4-5.5 7-5.5s6.2 2 7 5.5M16 14.5c3 0 5 1.8 6 5"/>',
      '<path d="M5 21V4h10v17M15 9h4v12M8 8h4M8 12h4M8 16h4M3 21h18"/>',
      '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    ],
  ];

  // Account creation counts as step 1 of the progress bar.
  const TOTAL_STEPS = ICONS.length + 1;

  let step = 0;
  const answers = [];

  function reset() {
    step = 0;
    answers.length = 0;
  }

  function render() {
    const question = i18n.t('onboarding.questions')[step];
    const isLast = step === ICONS.length - 1;

    $('#progress').innerHTML = Array.from({ length: TOTAL_STEPS }, (_, i) =>
      `<i class="${i <= step + 1 ? 'is-done' : ''}"></i>`).join('');

    $('#step-count').textContent = i18n.t('onboarding.step', { current: step + 2, total: TOTAL_STEPS });
    $('#question').textContent = question.title;

    $('#options').innerHTML = question.options.map((label, i) => `
      <button type="button" class="option" data-option="${i}" aria-pressed="${answers[step] === i}">
        <svg viewBox="0 0 24 24">${ICONS[step][i]}</svg>
        ${label}
      </button>`).join('');

    $('#step-next').textContent = i18n.t(isLast ? 'nav.finish' : 'nav.next');
    $('#step-next').disabled = answers[step] === undefined;
  }

  function goTo(nextStep) {
    step = nextStep;
    render();
    replayAnimation($('[data-view="onboarding"]'));
  }

  function init() {
    $('#options').addEventListener('click', (event) => {
      const option = event.target.closest('[data-option]');
      if (!option) return;
      answers[step] = Number(option.dataset.option);
      render();
      Mascot.say('mascot.pick');
      Mascot.hop();
    });

    $('#step-next').addEventListener('click', () => {
      if (answers[step] === undefined) return;
      Mascot.hop();
      if (step < ICONS.length - 1) {
        goTo(step + 1);
      } else {
        App.finish('register');
      }
    });

    $('#step-back').addEventListener('click', () => {
      if (step > 0) goTo(step - 1);
      else App.showView('verify');
    });
  }

  return { init, reset, render };
})();
