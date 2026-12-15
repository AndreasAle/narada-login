'use strict';

const STRINGS = {
  id: {
    caption: {
      title: 'Satu tempat untuk membangun dan menjalankan AI Agent tim kamu.',
      text: 'Rancang alur kerja, hubungkan data, dan pantau hasilnya — tanpa ribet.',
    },
    nav: { back: 'Kembali', backToLogin: 'Kembali ke halaman masuk', next: 'Lanjut', finish: 'Selesai' },
    field: {
      name: 'Nama lengkap',
      namePlaceholder: 'Nama kamu',
      email: 'Email',
      emailPlaceholder: 'nama@perusahaan.com',
      password: 'Kata sandi',
      passwordPlaceholder: 'Minimal 8 karakter',
      capsLock: 'Caps Lock sedang aktif.',
    },
    strength: ['Terlalu lemah', 'Lemah', 'Cukup', 'Kuat', 'Sangat kuat'],
    login: {
      title: 'Selamat datang kembali',
      lead: 'Masuk untuk melanjutkan ke ruang kerja kamu.',
      submit: 'Masuk',
      divider: 'atau masuk dengan',
      switch: 'Belum punya akun? <a href="#" data-mode="register">Daftar</a>',
    },
    register: {
      title: 'Buat akun NARADA',
      lead: 'Gratis untuk memulai. Tidak perlu kartu kredit.',
      submit: 'Buat akun',
      divider: 'atau daftar dengan',
      switch: 'Sudah punya akun? <a href="#" data-mode="login">Masuk</a>',
    },
    auth: {
      remember: 'Ingat saya',
      forgot: 'Lupa kata sandi?',
      terms: 'Saya menyetujui <a href="#">Syarat Layanan</a> dan <a href="#">Kebijakan Privasi</a> NARADA.',
      connecting: 'Menghubungkan ke {provider}…',
    },
    error: {
      nameRequired: 'Nama lengkap wajib diisi.',
      emailRequired: 'Email wajib diisi.',
      emailInvalid: 'Format email belum benar. Contoh: nama@perusahaan.com',
      passwordRequired: 'Kata sandi wajib diisi.',
      passwordShort: 'Kata sandi minimal 8 karakter.',
      passwordMismatch: 'Kata sandi tidak sama.',
      terms: 'Kamu perlu menyetujui syarat dan kebijakan untuk melanjutkan.',
      credentials: 'Email atau kata sandi salah. Sisa 4 percobaan sebelum akun dikunci sementara.',
      codeIncomplete: 'Masukkan 6 digit kode.',
      codeInvalid: 'Kode salah atau sudah kedaluwarsa. Coba lagi.',
    },
    forgot: {
      title: 'Lupa kata sandi?',
      lead: 'Masukkan email akun kamu. Kami akan mengirim tautan untuk membuat kata sandi baru.',
      submit: 'Kirim tautan reset',
    },
    sent: {
      title: 'Cek email kamu',
      lead: 'Kami sudah mengirim tautan reset ke <b>{email}</b>. Tautan berlaku 30 menit.',
      open: 'Buka tautan reset (demo)',
      noEmail: 'Tidak menerima email?',
      resent: 'Email baru sudah dikirim.',
    },
    reset: {
      title: 'Buat kata sandi baru',
      lead: 'Gunakan kata sandi yang belum pernah kamu pakai di akun ini.',
      newPassword: 'Kata sandi baru',
      confirm: 'Ulangi kata sandi baru',
      confirmPlaceholder: 'Ketik ulang kata sandi',
      submit: 'Simpan kata sandi',
      success: 'Kata sandi berhasil diubah. Silakan masuk dengan kata sandi baru.',
    },
    verify: {
      title: 'Verifikasi email kamu',
      lead: 'Masukkan 6 digit kode yang kami kirim ke <b>{email}</b>.',
      submit: 'Verifikasi',
      noCode: 'Tidak menerima kode?',
      changeEmail: 'Ganti email',
      resent: 'Kode baru sudah dikirim.',
    },
    resend: { now: 'Kirim ulang', wait: 'Kirim ulang dalam {seconds} dtk' },
    onboarding: {
      step: '{current} dari {total}',
      questions: [
        { title: 'Kamu bekerja di bidang apa?', options: ['Bisnis & manajemen', 'Desain', 'Pengembangan', 'Pemasaran'] },
        { title: 'Agen AI akan dipakai untuk apa?', options: ['Layanan pelanggan', 'Penjualan', 'Riset & analisis', 'Otomasi operasional'] },
        { title: 'Berapa besar tim kamu?', options: ['Hanya saya', '2–10 orang', '11–100 orang', 'Lebih dari 100'] },
      ],
    },
    done: {
      loginTitle: 'Berhasil masuk',
      loginLead: 'Mengalihkan ke dashboard…',
      registerTitle: 'Ruang kerja kamu siap',
      registerLead: 'Akun NARADA berhasil dibuat. Kamu bisa mulai membuat agen pertama.',
      restart: 'Kembali ke halaman masuk',
    },
    mascot: {
      hello: 'Halo, aku Narada.',
      helloNew: 'Senang bertemu kamu!',
      email: 'Pakai email kantor, ya.',
      password: 'Tenang, aku tidak mengintip.',
      name: 'Siapa namamu?',
      error: 'Hmm, ada yang belum pas.',
      forgot: 'Tenang, kita pulihkan.',
      sent: 'Coba cek kotak masuk.',
      verify: 'Satu langkah lagi!',
      reset: 'Pilih yang kuat, ya.',
      go: 'Siap, ayo mulai!',
      pick: 'Pilihan bagus.',
      welcome: 'Selamat datang kembali!',
      ready: 'Agenmu siap bekerja.',
    },
    note: 'Mockup presentasi — tidak ada data yang dikirim ke server.',
  },

  en: {
    caption: {
      title: "One place to build and run your team's AI agents.",
      text: 'Design workflows, connect your data, and track results — without the hassle.',
    },
    nav: { back: 'Back', backToLogin: 'Back to log in', next: 'Continue', finish: 'Finish' },
    field: {
      name: 'Full name',
      namePlaceholder: 'Your name',
      email: 'Email',
      emailPlaceholder: 'name@company.com',
      password: 'Password',
      passwordPlaceholder: 'At least 8 characters',
      capsLock: 'Caps Lock is on.',
    },
    strength: ['Too weak', 'Weak', 'Fair', 'Strong', 'Very strong'],
    login: {
      title: 'Welcome back',
      lead: 'Log in to continue to your workspace.',
      submit: 'Log in',
      divider: 'or log in with',
      switch: 'Don\'t have an account? <a href="#" data-mode="register">Sign up</a>',
    },
    register: {
      title: 'Create your NARADA account',
      lead: 'Free to start. No credit card required.',
      submit: 'Create account',
      divider: 'or sign up with',
      switch: 'Already have an account? <a href="#" data-mode="login">Log in</a>',
    },
    auth: {
      remember: 'Remember me',
      forgot: 'Forgot password?',
      terms: 'I agree to NARADA\'s <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.',
      connecting: 'Connecting to {provider}…',
    },
    error: {
      nameRequired: 'Full name is required.',
      emailRequired: 'Email is required.',
      emailInvalid: 'Enter a valid email, e.g. name@company.com',
      passwordRequired: 'Password is required.',
      passwordShort: 'Password must be at least 8 characters.',
      passwordMismatch: "Passwords don't match.",
      terms: 'Please accept the terms and policy to continue.',
      credentials: 'Incorrect email or password. 4 attempts left before your account is temporarily locked.',
      codeIncomplete: 'Enter the 6-digit code.',
      codeInvalid: 'That code is wrong or has expired. Try again.',
    },
    forgot: {
      title: 'Forgot your password?',
      lead: "Enter your account email and we'll send you a link to set a new password.",
      submit: 'Send reset link',
    },
    sent: {
      title: 'Check your email',
      lead: 'We sent a reset link to <b>{email}</b>. The link is valid for 30 minutes.',
      open: 'Open reset link (demo)',
      noEmail: "Didn't get the email?",
      resent: 'A new email is on its way.',
    },
    reset: {
      title: 'Set a new password',
      lead: "Use a password you haven't used on this account before.",
      newPassword: 'New password',
      confirm: 'Confirm new password',
      confirmPlaceholder: 'Retype your password',
      submit: 'Save password',
      success: 'Your password has been changed. Log in with your new password.',
    },
    verify: {
      title: 'Verify your email',
      lead: 'Enter the 6-digit code we sent to <b>{email}</b>.',
      submit: 'Verify',
      noCode: "Didn't get a code?",
      changeEmail: 'Change email',
      resent: 'A new code has been sent.',
    },
    resend: { now: 'Resend', wait: 'Resend in {seconds}s' },
    onboarding: {
      step: '{current} of {total}',
      questions: [
        { title: 'What kind of work do you do?', options: ['Business management', 'Design', 'Development', 'Marketing'] },
        { title: 'What will your AI agent do?', options: ['Customer support', 'Sales', 'Research & analysis', 'Ops automation'] },
        { title: 'How big is your team?', options: ['Just me', '2–10 people', '11–100 people', 'More than 100'] },
      ],
    },
    done: {
      loginTitle: "You're logged in",
      loginLead: 'Redirecting to your dashboard…',
      registerTitle: 'Your workspace is ready',
      registerLead: 'Your NARADA account has been created. You can start building your first agent.',
      restart: 'Back to log in',
    },
    mascot: {
      hello: "Hi, I'm Narada.",
      helloNew: 'Nice to meet you!',
      email: 'Use your work email.',
      password: "Don't worry, I'm not peeking.",
      name: "What's your name?",
      error: "Hmm, something's not right.",
      forgot: "No worries, we'll fix it.",
      sent: 'Check your inbox.',
      verify: 'One more step!',
      reset: 'Make it a strong one.',
      go: "Great, let's go!",
      pick: 'Good choice.',
      welcome: 'Welcome back!',
      ready: 'Your agent is ready.',
    },
    note: 'Presentation mockup — no data is sent to a server.',
  },

  ko: {
    caption: {
      title: '팀의 AI 에이전트를 만들고 운영하는 단 하나의 공간.',
      text: '워크플로를 설계하고, 데이터를 연결하고, 결과를 확인하세요.',
    },
    nav: { back: '이전', backToLogin: '로그인으로 돌아가기', next: '계속', finish: '완료' },
    field: {
      name: '이름',
      namePlaceholder: '이름을 입력하세요',
      email: '이메일',
      emailPlaceholder: 'name@company.com',
      password: '비밀번호',
      passwordPlaceholder: '8자 이상',
      capsLock: 'Caps Lock이 켜져 있습니다.',
    },
    strength: ['너무 약함', '약함', '보통', '강함', '매우 강함'],
    login: {
      title: '다시 오신 것을 환영합니다',
      lead: '워크스페이스로 계속하려면 로그인하세요.',
      submit: '로그인',
      divider: '또는 다음으로 로그인',
      switch: '계정이 없으신가요? <a href="#" data-mode="register">가입하기</a>',
    },
    register: {
      title: 'NARADA 계정 만들기',
      lead: '무료로 시작하세요. 신용카드가 필요 없습니다.',
      submit: '계정 만들기',
      divider: '또는 다음으로 가입',
      switch: '이미 계정이 있으신가요? <a href="#" data-mode="login">로그인</a>',
    },
    auth: {
      remember: '로그인 유지',
      forgot: '비밀번호를 잊으셨나요?',
      terms: 'NARADA의 <a href="#">서비스 약관</a> 및 <a href="#">개인정보 처리방침</a>에 동의합니다.',
      connecting: '{provider}에 연결하는 중…',
    },
    error: {
      nameRequired: '이름을 입력해 주세요.',
      emailRequired: '이메일을 입력해 주세요.',
      emailInvalid: '올바른 이메일 형식이 아닙니다. 예: name@company.com',
      passwordRequired: '비밀번호를 입력해 주세요.',
      passwordShort: '비밀번호는 8자 이상이어야 합니다.',
      passwordMismatch: '비밀번호가 일치하지 않습니다.',
      terms: '계속하려면 약관과 방침에 동의해 주세요.',
      credentials: '이메일 또는 비밀번호가 올바르지 않습니다. 4회 더 실패하면 계정이 일시적으로 잠깁니다.',
      codeIncomplete: '6자리 코드를 입력해 주세요.',
      codeInvalid: '코드가 틀렸거나 만료되었습니다. 다시 시도해 주세요.',
    },
    forgot: {
      title: '비밀번호를 잊으셨나요?',
      lead: '계정 이메일을 입력하시면 새 비밀번호를 설정할 수 있는 링크를 보내드립니다.',
      submit: '재설정 링크 보내기',
    },
    sent: {
      title: '이메일을 확인하세요',
      lead: '<b>{email}</b>(으)로 재설정 링크를 보냈습니다. 링크는 30분간 유효합니다.',
      open: '재설정 링크 열기 (데모)',
      noEmail: '이메일을 받지 못하셨나요?',
      resent: '새 이메일을 보냈습니다.',
    },
    reset: {
      title: '새 비밀번호 설정',
      lead: '이 계정에서 사용한 적 없는 비밀번호를 사용하세요.',
      newPassword: '새 비밀번호',
      confirm: '새 비밀번호 확인',
      confirmPlaceholder: '비밀번호를 다시 입력하세요',
      submit: '비밀번호 저장',
      success: '비밀번호가 변경되었습니다. 새 비밀번호로 로그인하세요.',
    },
    verify: {
      title: '이메일 인증',
      lead: '<b>{email}</b>(으)로 보낸 6자리 코드를 입력하세요.',
      submit: '인증하기',
      noCode: '코드를 받지 못하셨나요?',
      changeEmail: '이메일 변경',
      resent: '새 코드를 보냈습니다.',
    },
    resend: { now: '다시 보내기', wait: '{seconds}초 후 다시 보내기' },
    onboarding: {
      step: '{current} / {total}',
      questions: [
        { title: '어떤 일을 하시나요?', options: ['비즈니스 관리', '디자인', '개발', '마케팅'] },
        { title: 'AI 에이전트를 어디에 사용하실 건가요?', options: ['고객 지원', '영업', '리서치·분석', '운영 자동화'] },
        { title: '팀 규모는 어떻게 되나요?', options: ['나 혼자', '2–10명', '11–100명', '100명 이상'] },
      ],
    },
    done: {
      loginTitle: '로그인되었습니다',
      loginLead: '대시보드로 이동하는 중…',
      registerTitle: '워크스페이스가 준비되었습니다',
      registerLead: 'NARADA 계정이 생성되었습니다. 첫 번째 에이전트를 만들어 보세요.',
      restart: '로그인으로 돌아가기',
    },
    mascot: {
      hello: '안녕하세요, 나라다예요.',
      helloNew: '만나서 반가워요!',
      email: '회사 이메일을 사용해 주세요.',
      password: '걱정 마세요, 보지 않아요.',
      name: '이름이 뭐예요?',
      error: '음, 뭔가 맞지 않아요.',
      forgot: '걱정 마세요, 해결해 드릴게요.',
      sent: '받은편지함을 확인해 보세요.',
      verify: '한 단계만 더!',
      reset: '강력한 비밀번호로 정해요.',
      go: '좋아요, 시작해요!',
      pick: '좋은 선택이에요.',
      welcome: '다시 오셨네요!',
      ready: '에이전트가 준비됐어요.',
    },
    note: '발표용 목업 — 서버로 전송되는 데이터가 없습니다.',
  },
};

const i18n = {
  lang: 'id',

  /** Look up a dotted key, e.g. t('error.emailInvalid'), and fill {placeholders}. */
  t(key, vars = {}) {
    const value = key.split('.').reduce((node, part) => node?.[part], STRINGS[this.lang]);
    if (typeof value !== 'string') return value;
    return value.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '');
  },

  /** Translate every element marked with data-i18n* attributes. */
  apply(root = document) {
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = this.t(el.dataset.i18n);
    });
    root.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = this.t(el.dataset.i18nHtml);
    });
    root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = this.t(el.dataset.i18nPlaceholder);
    });
  },
};
