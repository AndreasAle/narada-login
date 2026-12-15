'use strict';

/** Page state, view switching, alerts and language. */
const App = (() => {
  const state = {
    mode: 'login',   // 'login' | 'register'
    view: 'auth',
    email: '',
  };

  let alertMessage = null;
  let redirectTimer = null;

  // ---- views --------------------------------------------------------------

  function showView(name) {
    state.view = name;
    hideAlert();
    $$('[data-view]').forEach((view) => {
      view.hidden = view.dataset.view !== name;
      if (!view.hidden) replayAnimation(view);
    });
    if (name === 'onboarding') Onboarding.render();
    $('.panel__body').scrollTop = 0;
  }

  function setMode(mode) {
    state.mode = mode;
    Auth.clearAuthErrors();
    Auth.render();
  }

  /** Final screen after log in or a finished sign-up. */
  function finish(kind) {
    $('#done-title').textContent = i18n.t(`done.${kind}Title`);
    $('#done-lead').textContent = i18n.t(`done.${kind}Lead`);
    $('#done-title').dataset.kind = kind;

    showView('done');
    Mascot.say(kind === 'login' ? 'mascot.welcome' : 'mascot.ready');

    const bar = $('#redirect');
    bar.classList.remove('is-running');
    void bar.offsetWidth;
    bar.classList.add('is-running');
  }

  // ---- alerts -------------------------------------------------------------

  function showAlert(key, type, vars = {}) {
    alertMessage = { key, vars };
    const alert = $('#alert');
    alert.className = `alert alert--${type}`;
    alert.textContent = i18n.t(key, vars);
    alert.hidden = false;
  }

  function hideAlert() {
    alertMessage = null;
    $('#alert').hidden = true;
  }

  // ---- language -----------------------------------------------------------

  function setLanguage(lang) {
    i18n.lang = lang;
    document.documentElement.lang = lang;
    document.body.classList.toggle('lang-ko', lang === 'ko');
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));

    i18n.apply();
    Auth.render();
    Mascot.refresh();

    if (alertMessage) $('#alert').textContent = i18n.t(alertMessage.key, alertMessage.vars);
    if (state.view === 'onboarding') Onboarding.render();
    if (state.view === 'done') {
      const kind = $('#done-title').dataset.kind;
      $('#done-title').textContent = i18n.t(`done.${kind}Title`);
      $('#done-lead').textContent = i18n.t(`done.${kind}Lead`);
    }
  }

  // ---- start --------------------------------------------------------------

  function bindNavigation() {
    document.addEventListener('click', (event) => {
      const modeLink = event.target.closest('[data-mode]');
      if (modeLink) {
        event.preventDefault();
        setMode(modeLink.dataset.mode);
        replayAnimation($('[data-view="auth"]'));
        Mascot.say(modeLink.dataset.mode === 'register' ? 'mascot.helloNew' : 'mascot.hello');
        Mascot.hop();
        return;
      }

      const goto = event.target.closest('[data-goto]');
      if (goto) {
        event.preventDefault();
        const target = goto.dataset.goto;
        if (target === 'forgot') {
          $('#forgot-email').value = $('#email').value;
          Mascot.say('mascot.forgot');
        }
        if (target === 'reset') Mascot.say('mascot.reset');
        if (target === 'auth') Mascot.say('mascot.hello');
        showView(target);
      }
    });

    $$('[data-lang]').forEach((button) => {
      button.addEventListener('click', () => setLanguage(button.dataset.lang));
    });

    $('#restart').addEventListener('click', () => {
      clearTimeout(redirectTimer);
      $('#auth-form').reset();
      setMode('login');
      showView('auth');
      Mascot.say('mascot.hello');
    });
  }

  async function init() {
    bindNavigation();
    Auth.init();
    Onboarding.init();
    setLanguage('id');
    setTimeout(() => Mascot.say('mascot.hello'), 1250);

    Mascot.initRotation();
    try {
      const mounted = await MascotModel.mount($('#mascot-body'), window.MASCOT_SRC, Mascot.rotation);
      if (mounted) $('#mascot-flat').hidden = true;
    } catch (error) {
      console.warn('3D mascot unavailable, using the flat image.', error);
    }
  }

  return { state, init, showView, setMode, finish, showAlert, hideAlert };
})();

document.addEventListener('DOMContentLoaded', App.init);
