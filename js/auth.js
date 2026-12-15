'use strict';

/**
 * Log in, sign up, password recovery and email verification.
 * Nothing is sent anywhere: requests are simulated with a short delay.
 *
 * Demo triggers:
 *   password "salah1234" on log in → wrong-credentials error
 *   verification code "000000"     → invalid-code error
 */
const Auth = (() => {
  const RESEND_SECONDS = 30;
  const WRONG_PASSWORD_DEMO = 'salah1234';
  const INVALID_CODE_DEMO = '000000';

  const countdowns = {};

  // ---- field errors -------------------------------------------------------

  function setError(input, key) {
    const field = input.closest('.field');
    const message = $('.field__error', field);
    field.classList.toggle('is-invalid', Boolean(key));
    message.dataset.key = key || '';
    message.textContent = key ? i18n.t(key) : '';
    input.setAttribute('aria-invalid', String(Boolean(key)));
  }

  function clearErrors(form) {
    $$('.field', form).forEach((field) => {
      field.classList.remove('is-invalid');
      const message = $('.field__error', field);
      message.dataset.key = '';
      message.textContent = '';
    });
  }

  function rejectForm(form) {
    Mascot.say('mascot.error');
    shake(form);
    $('.is-invalid input', form)?.focus();
  }

  function validateEmail(input) {
    const value = input.value.trim();
    if (!value) setError(input, 'error.emailRequired');
    else if (!isEmail(value)) setError(input, 'error.emailInvalid');
    else return value;
    return null;
  }

  // ---- password helpers ---------------------------------------------------

  function updateStrength(inputId) {
    const score = passwordStrength($(`#${inputId}`).value);
    const meter = $(`[data-strength="${inputId}"]`);
    const label = $(`[data-strength-label="${inputId}"]`);
    meter.dataset.level = score < 0 ? 0 : Math.max(1, score);
    label.dataset.score = score;
    label.textContent = score < 0 ? '' : i18n.t('strength')[score];
  }

  function initPasswordFields() {
    $$('[data-reveal]').forEach((button) => {
      button.addEventListener('click', () => {
        const input = $(`#${button.dataset.reveal}`);
        const showing = input.type === 'text';
        input.type = showing ? 'password' : 'text';
        button.classList.toggle('is-on', !showing);
      });
    });

    $$('[data-capslock]').forEach((hint) => {
      const input = $(`#${hint.dataset.capslock}`);
      const check = (event) => { hint.hidden = !event.getModifierState?.('CapsLock'); };
      input.addEventListener('keydown', check);
      input.addEventListener('keyup', check);
      input.addEventListener('blur', () => { hint.hidden = true; });
    });

    $('#password').addEventListener('input', () => {
      if (App.state.mode === 'register') updateStrength('password');
    });
    $('#new-password').addEventListener('input', () => updateStrength('new-password'));
  }

  // ---- resend countdowns --------------------------------------------------

  function startCountdown(name) {
    clearInterval(countdowns[name]?.timer);
    countdowns[name] = { remaining: RESEND_SECONDS };
    renderCountdown(name);

    countdowns[name].timer = setInterval(() => {
      countdowns[name].remaining--;
      renderCountdown(name);
      if (countdowns[name].remaining <= 0) clearInterval(countdowns[name].timer);
    }, 1000);
  }

  function renderCountdown(name) {
    const button = $(`[data-resend="${name}"]`);
    const remaining = countdowns[name]?.remaining ?? 0;
    button.disabled = remaining > 0;
    button.textContent = remaining > 0
      ? i18n.t('resend.wait', { seconds: remaining })
      : i18n.t('resend.now');
  }

  // ---- flows --------------------------------------------------------------

  async function submitAuth(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const registering = App.state.mode === 'register';
    const name = $('#name');
    const password = $('#password');

    App.hideAlert();
    clearErrors(form);

    if (registering && !name.value.trim()) setError(name, 'error.nameRequired');
    const email = validateEmail($('#email'));
    if (!password.value) setError(password, 'error.passwordRequired');
    else if (registering && password.value.length < 8) setError(password, 'error.passwordShort');
    if (registering && !$('#terms').checked) setError($('#terms'), 'error.terms');

    if ($('.is-invalid', form)) return rejectForm(form);

    await simulateRequest($('#auth-submit'));

    if (!registering && password.value === WRONG_PASSWORD_DEMO) {
      App.showAlert('error.credentials', 'error');
      Mascot.say('mascot.error');
      shake(form);
      password.select();
      return;
    }

    App.state.email = email;
    Mascot.hop();

    if (registering) {
      $$('#code input').forEach((input) => { input.value = ''; });
      Mascot.say('mascot.verify');
      App.showView('verify');
      startCountdown('verify');
    } else {
      Mascot.say('mascot.welcome');
      App.finish('login');
    }
  }

  async function submitForgot(event) {
    event.preventDefault();
    const form = event.currentTarget;
    clearErrors(form);

    const email = validateEmail($('#forgot-email'));
    if (!email) return rejectForm(form);

    await simulateRequest($('.btn', form));
    App.state.email = email;
    Mascot.say('mascot.sent');
    Mascot.hop();
    App.showView('sent');
    startCountdown('sent');
  }

  async function submitReset(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const password = $('#new-password');
    const confirm = $('#confirm-password');
    clearErrors(form);

    if (!password.value) setError(password, 'error.passwordRequired');
    else if (password.value.length < 8) setError(password, 'error.passwordShort');
    else if (password.value !== confirm.value) setError(confirm, 'error.passwordMismatch');

    if ($('.is-invalid', form)) return rejectForm(form);

    await simulateRequest($('.btn', form));
    form.reset();
    updateStrength('new-password');

    App.setMode('login');
    App.showView('auth');
    App.showAlert('reset.success', 'success');
  }

  // ---- verification code --------------------------------------------------

  function initCodeInputs() {
    const boxes = $$('#code input');
    const form = $('#verify-form');

    const clearCodeError = () => {
      $('#code').classList.remove('is-invalid');
      $('#code-error').dataset.key = '';
      $('#code-error').textContent = '';
    };

    boxes.forEach((box, i) => {
      box.addEventListener('input', () => {
        box.value = box.value.replace(/\D/g, '').slice(-1);
        clearCodeError();
        if (box.value) boxes[i + 1]?.focus();
        if (boxes.every((b) => b.value)) form.requestSubmit();
      });

      box.addEventListener('keydown', (event) => {
        if (event.key === 'Backspace' && !box.value && boxes[i - 1]) {
          boxes[i - 1].value = '';
          boxes[i - 1].focus();
        }
        if (event.key === 'ArrowLeft') boxes[i - 1]?.focus();
        if (event.key === 'ArrowRight') boxes[i + 1]?.focus();
      });

      box.addEventListener('paste', (event) => {
        const digits = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, boxes.length);
        if (!digits) return;
        event.preventDefault();
        [...digits].forEach((digit, j) => { boxes[j].value = digit; });
        (boxes[digits.length] || boxes[boxes.length - 1]).focus();
        if (digits.length === boxes.length) form.requestSubmit();
      });
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const code = boxes.map((b) => b.value).join('');

      const fail = (key) => {
        $('#code').classList.add('is-invalid');
        $('#code-error').dataset.key = key;
        $('#code-error').textContent = i18n.t(key);
        Mascot.say('mascot.error');
        shake($('#code'));
      };

      if (code.length < boxes.length) return fail('error.codeIncomplete');

      await simulateRequest($('.btn', form), 900);

      if (code === INVALID_CODE_DEMO) {
        boxes.forEach((b) => { b.value = ''; });
        boxes[0].focus();
        return fail('error.codeInvalid');
      }

      Onboarding.reset();
      Mascot.say('mascot.go');
      Mascot.hop();
      App.showView('onboarding');
    });
  }

  // ---- social sign-in -----------------------------------------------------

  function initSocialButtons() {
    const buttons = $$('[data-sso]');

    buttons.forEach((button) => {
      button.addEventListener('click', async () => {
        buttons.forEach((b) => { b.disabled = true; });
        App.showAlert('auth.connecting', 'info', { provider: button.dataset.sso });

        await simulateRequest(button, 1300);
        buttons.forEach((b) => { b.disabled = false; });
        Mascot.hop();

        if (App.state.mode === 'register') {
          Onboarding.reset();
          Mascot.say('mascot.verify');
          App.showView('onboarding');
        } else {
          Mascot.say('mascot.welcome');
          App.finish('login');
        }
      });
    });
  }

  // ---- public -------------------------------------------------------------

  function init() {
    $('#auth-form').addEventListener('submit', submitAuth);
    $('#forgot-form').addEventListener('submit', submitForgot);
    $('#reset-form').addEventListener('submit', submitReset);

    initPasswordFields();
    initCodeInputs();
    initSocialButtons();

    $$('[data-resend]').forEach((button) => {
      button.addEventListener('click', () => {
        const name = button.dataset.resend;
        startCountdown(name);
        App.showAlert(`${name}.resent`, 'info');
        Mascot.hop();
      });
    });

    // Clear a field's error as soon as the user edits it.
    $$('.field input').forEach((input) => {
      const event = input.type === 'checkbox' ? 'change' : 'input';
      input.addEventListener(event, () => {
        if (input.closest('.field').classList.contains('is-invalid')) setError(input, null);
      });
    });

    // The mascot reacts to whichever field has focus.
    const reactions = {
      name: 'mascot.name',
      email: 'mascot.email',
      password: 'mascot.password',
      'new-password': 'mascot.reset',
    };
    Object.entries(reactions).forEach(([id, key]) => {
      $(`#${id}`).addEventListener('focus', () => Mascot.say(key));
    });
  }

  function clearAuthErrors() {
    clearErrors($('#auth-form'));
  }

  /** Re-render everything that depends on language, mode or the entered email. */
  function render() {
    const mode = App.state.mode;
    const email = escapeHtml(App.state.email);

    $('#auth-title').textContent = i18n.t(`${mode}.title`);
    $('#auth-lead').textContent = i18n.t(`${mode}.lead`);
    $('#auth-submit').textContent = i18n.t(`${mode}.submit`);
    $('#auth-divider').textContent = i18n.t(`${mode}.divider`);
    $('#auth-switch').innerHTML = i18n.t(`${mode}.switch`);

    $$('[data-only]').forEach((el) => { el.hidden = el.dataset.only !== mode; });
    $('#password').autocomplete = mode === 'register' ? 'new-password' : 'current-password';

    $('#sent-lead').innerHTML = i18n.t('sent.lead', { email });
    $('#verify-lead').innerHTML = i18n.t('verify.lead', { email });

    $$('.field__error[data-key]').forEach((el) => {
      if (el.dataset.key) el.textContent = i18n.t(el.dataset.key);
    });
    $$('[data-strength-label]').forEach((label) => {
      const score = Number(label.dataset.score ?? -1);
      label.textContent = score < 0 ? '' : i18n.t('strength')[score];
    });

    renderCountdown('sent');
    renderCountdown('verify');
  }

  return { init, render, clearAuthErrors };
})();
