# NARADA — Login & Registrasi (mockup)

Mockup halaman masuk/daftar NARADA untuk presentasi. Maskot wayang 3D di kiri,
form di kanan. Tiga bahasa: Indonesia (default), English, 한국어.

> Ini **front-end statis saja**. Belum ada backend — semua request disimulasikan.

## Menjalankan

Tidak perlu build/install apa pun.

- Cepat: klik 2x `index.html`.
- Atau lewat server lokal:

  ```bash
  python3 -m http.server 8765
  ```

  lalu buka http://localhost:8765

Butuh internet hanya untuk font (Google Fonts). Sisanya jalan offline.

## Struktur

```
index.html            markup semua halaman (view)
css/base.css          token warna, font, layout dasar
css/scene.css         panggung maskot, gunungan, balon teks
css/auth.css          form, tombol, OTP, onboarding
js/i18n.js            semua teks ID/EN/KO + helper i18n.t()
js/utils.js           helper kecil ($, wait, isEmail, passwordStrength…)
js/mascot.js          balon teks, animasi lompat, rotasi drag
js/mascot-3d.js       model 3D maskot (three.js)
js/auth.js            masuk, daftar, lupa sandi, reset, verifikasi kode
js/onboarding.js      3 pertanyaan setelah daftar
js/app.js             state, pindah view, alert, ganti bahasa
assets/mascot.png     gambar maskot (sumber)
assets/mascot-data.js gambar yang sama sebagai data URI (lihat catatan)
vendor/three.min.js   three.js r159 (UMD), jangan diedit
```

Urutan `<script>` di `index.html` penting: modul saling memakai global
(`i18n`, `Mascot`, `Auth`, `App`), tanpa bundler.

## Alur

```
auth (masuk) ──► done
   │
   ├─ lupa sandi ─► forgot ─► sent ─► reset ─► auth (+ alert sukses)
   │
   └─ daftar ─► verify (kode 6 digit) ─► onboarding (3 langkah) ─► done
```

Tiap view adalah `<section data-view="...">`. Pindah view lewat
`App.showView(name)` atau atribut `data-goto="name"` di tombol/link.

## Data demo

| Input | Hasil |
|---|---|
| Sandi `salah1234` saat masuk | error "email atau kata sandi salah" |
| Kode verifikasi `000000` | error "kode salah / kedaluwarsa" |
| Selain itu | sukses |

Konstanta ada di atas `js/auth.js`.

## Tempat sambung ke backend

Semua request palsu memakai `simulateRequest()` di `js/auth.js`. Ganti dengan
`fetch` ke API:

- `submitAuth` — login / register
- `submitForgot` — kirim email reset
- `submitReset` — simpan sandi baru
- submit di `initCodeInputs` — verifikasi OTP
- `initSocialButtons` — SSO Google / Microsoft / GitHub
- tombol `data-resend` — kirim ulang email/kode
- `Onboarding` — jawaban ada di array `answers`

## Menambah / mengubah teks

Semua teks di `js/i18n.js`, kuncinya bertingkat (`error.emailInvalid`).
Di HTML pakai `data-i18n`, `data-i18n-html`, atau `data-i18n-placeholder`.
Di JS pakai `i18n.t('kunci', { var })`. Tambah kunci di **ketiga** bahasa.

## Maskot 3D

`mascot-3d.js` membangun model dari gambar 2D: siluet "digembungkan" jadi badan,
area terang dibuat timbul, lalu sisi belakang dicerminkan. Kalau WebGL tidak ada,
otomatis jatuh ke gambar datar (`#mascot-flat`) yang diputar pakai CSS.

Parameter yang bisa disetel: `GRID_WIDTH`, `BODY_DEPTH`, `CARVING_DEPTH`,
dan material `metalness` / `roughness`.

**Kenapa ada `mascot-data.js`?** WebGL menolak tekstur dari `file://`
(dianggap cross-origin). Data URI membuat halaman tetap jalan saat dibuka
klik 2x. Kalau selalu disajikan lewat server, boleh diganti langsung ke
`assets/mascot.png`. Kalau gambar maskot diganti, generate ulang file ini.

Kalau nanti ada model 3D asli dari 3D artist (`.glb`), cukup ganti isi
`MascotModel.mount()` dengan `GLTFLoader`; rotasi tetap dari `Mascot.rotation`.

## Catatan

- Console menampilkan peringatan "deprecated" dari `three.min.js`. Aman.
  Kalau pindah ke bundler (Vite dsb.), pakai `import * as THREE from 'three'`.
- Responsif: di bawah 960px maskot jadi header, form jadi sheet di bawahnya.
- `prefers-reduced-motion` dihormati.
