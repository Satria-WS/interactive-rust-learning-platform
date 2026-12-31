# KaratRust — Step-by-Step Build Plan

> **Historical planning document.** This build plan predates the expanded curriculum, account tests, admin learning-path management, and Neon local-development workflow. Use [AGENTS.md](AGENTS.md) and [README.md](README.md) for current commands and architecture; retained for project history.

Dokumen ini adalah **checklist eksekusi**. Kerjakan dari atas ke bawah, jangan lompat step yang punya dependency.

**Cara pakai:** setiap kali satu step selesai dan sudah diverifikasi, ubah `- [ ]` menjadi `- [X]`. Jangan tandai `[X]` kalau `npx tsc --noEmit` atau `npm run lint` masih error.

**Sudah dihapus dari rencana sebelumnya (tidak diperlukan):** monetization/subscription, email reminder/digest, i18n, visualisasi ownership/borrow, daily challenge, sertifikat, diskusi/Q&A, leaderboard/public profile, notes & bookmark, playground bebas, guided projects, serta admin analytics/publishing. Fokus hanya ke fitur inti learning + engagement + Rust.

---

## Baseline — sudah ada di repo

- [X] Auth email/password (Better Auth), register/login/logout, role `STUDENT`/`ADMIN`
- [X] Proteksi route `/learn`, `/workspace`, `/admin` di `src/proxy.ts`
- [X] Schema `Course -> Module -> Lesson`, `UserLessonProgress`, `SubmissionLog`
- [X] Workspace: Monaco, instruction pane, terminal, hints, autosave, reset
- [X] `runRustCode` (tanpa test) dan `submitLessonSolution` (hidden test harness)
- [X] XP, current/longest streak, recent submissions
- [X] Admin CRUD course/module/lesson + test harness preview
- [X] Landing page + syllabus
- [X] Verifikasi E2E manual: register -> learn -> run -> submit -> XP naik (selesai di Step 1)

---

## Step 1 — Fondasi & verifikasi awal

**Tujuan:** memastikan baseline benar-benar jalan sebelum menambah fitur.

- [X] Jalankan `npx tsc --noEmit` dan `npm run lint -- src/app/(dashboard)/workspace/[lessonSlug]/loading.tsx`
- [X] Hapus import `Card` yang tidak dipakai di `loading.tsx` (satu-satunya warning lint)
- [X] Jalankan app: register -> buka lesson -> Run -> Submit -> cek XP/streak di `/learn`
- [X] Cek admin: login sebagai ADMIN -> buat course/module/lesson -> publish course
- [X] Catat hasil verifikasi di `project_implementation_plan_karatrust.md` Step 4.4

**Selesai jika:** `tsc` bersih, lint 0 error, flow utama berjalan.

> **Hasil:** `tsc` bersih, lint 0 error/0 warning, E2E Playwright lulus (register -> workspace -> Run -> Submit lulus -> XP 10 terlihat, student diblok dari `/admin`), dan admin E2E lulus (login ADMIN -> buat course -> module -> lesson -> tampil di `/learn`). Data uji sudah dibersihkan.

---

## Step 2 — Test runner (agar fitur baru aman)

**Tujuan:** menambahkan test runner agar fitur baru bisa diverifikasi otomatis.

- [X] Install `vitest` dan tambahkan script `"test": "vitest"`, `"test:run": "vitest run"` (coverage belum dipasang)
- [X] Tambah unit test untuk `src/lib/streak.ts` (`getActiveStreak`, `getNextStreak`)
- [X] Tambah unit test untuk schema Zod (`auth-schema`, `workspace-schema`, `admin-curriculum-schema`)
- [X] Verifikasi E2E sekali via Playwright headless (register -> run -> submit -> XP; admin CRUD); Playwright tidak dipertahankan sebagai dependency/test suite
- [X] Pastikan `npm run test:run` lulus

**Selesai jika:** `npm run test:run` lulus dan `npx tsc --noEmit` tetap bersih. Repo belum punya CI pipeline.

> **Hasil:** Vitest `^3.2.7` (dipilih 3.x karena Vitest 5 menuntut `@types/node` >=22, sedangkan repo memakai `@types/node` 20). 4 file test, 40 test lulus. Perintah:
> - semua test: `npm run test:run`
> - satu file: `npx vitest run src/lib/streak.test.ts`
> - satu test berdasarkan nama: `npx vitest run -t "increments when the last activity was yesterday"`

---

## Step 3 — Markdown renderer

**Tujuan:** merender `contentMarkdown` sebagai markdown kaya, bukan teks mentah.

- [X] Install `react-markdown`, `remark-gfm`, `rehype-highlight`, dan `highlight.js` (untuk tema CSS)
- [X] Buat komponen `MarkdownContent` di `src/components/markdown-content.tsx`
- [X] Ganti render `whitespace-pre-wrap` di `src/features/workspace/components/instruction-pane.tsx`
- [X] Pastikan code block, heading, list, tabel, link tampil benar
- [X] Cek tidak ada HTML injection (react-markdown aman secara default)

**Selesai jika:** lesson markdown tampil kaya dan `tsc`/lint bersih.

> **Hasil:** `MarkdownContent` memakai `remark-gfm` + `rehype-highlight`; tema `github-dark.css` diimpor di `src/app/layout.tsx`; style `.markdown-content` ditambahkan ke `globals.css`; alias `@/*` untuk Vitest ditambahkan di `vitest.config.ts`. Diverifikasi lewat unit test `src/components/markdown-content.test.tsx` (heading, bold, link, list, tabel, code block, escaping HTML) dan curl SSR (article + instruction pane).

---

## Step 4 — Lesson type routing

**Tujuan:** enum `CODING`/`QUIZ`/`ARTICLE` sudah ada, tapi workspace selalu menampilkan editor.

- [X] Ubah `src/app/(dashboard)/workspace/[lessonSlug]/page.tsx` agar memilih komponen berdasarkan `lessonType`
- [X] `CODING` -> `WorkspaceShell` (existing)
- [X] `ARTICLE` -> `ArticleLesson` (reader markdown + hints)
- [X] `QUIZ` -> `QuizLesson` placeholder sementara; quiz runner penuh dibuat di Step 6
- [X] Sembunyikan Monaco/terminal untuk `ARTICLE` dan `QUIZ`

**Selesai jika:** tiga tipe lesson merender UI berbeda.

> **Hasil:** ARTICLE merender markdown dan tidak menampilkan Run/Submit; QUIZ menampilkan placeholder dan tidak menampilkan Run/Submit; CODING tetap menampilkan editor, Run, dan Submit. Diverifikasi via curl SSR dengan lesson sementara (sudah dibersihkan).

---

## Step 5 — Article lesson + completion

- [X] Tambah `estimatedMinutes` ke model `Lesson` (Prisma)
- [X] Buat `src/features/workspace/actions/complete-article-lesson.ts`
- [X] Action: validasi Zod, cek session, cek lesson published, upsert progress `COMPLETED`, award XP sekali, update streak
- [X] Buat article reader: markdown + tombol "Mark as complete" + status selesai
- [X] `revalidatePath("/learn")` dan workspace
- [X] Update admin form `lesson-editor-form.tsx` untuk edit `estimatedMinutes`

**Selesai jika:** article bisa diselesaikan dan XP hanya diberikan sekali.

> **Hasil:** `estimatedMinutes` dan `quizPassingScore` ditambahkan ke `Lesson`; `CompleteArticleButton` memakai `useActionState`; XP/streak hanya diberikan saat completion pertama. Diverifikasi E2E: artikel selesai, XP 10, tombol berubah menjadi "Completed".

---

## Step 6 — Quiz engine

- [X] Tambah model `QuizQuestion` + `QuizAttempt`
- [X] Tipe soal: `SINGLE` dan `MULTIPLE`; code-output prediction ditulis sebagai `SINGLE` dengan snippet di prompt
- [X] Buat schema Zod quiz (`adminQuizQuestionsSchema`, `quizAnswersSchema`, `submitQuizAttemptSchema`)
- [X] Buat query `getQuizByLessonSlug` (tanpa jawaban benar ke client)
- [X] Buat action `submitQuizAttempt`: nilai di server, simpan attempt, XP sekali saat lulus
- [X] Buat UI quiz runner: soal, pilihan, feedback, skor, tombol ulangi
- [X] Tambah editor quiz di admin-studio (textarea JSON dengan validasi)

**Selesai jika:** lesson `QUIZ` bisa dikerjakan, dinilai, dan memberi XP.

> **Hasil:** Kuis E2E 2/2 (100%) lulus, mendapat XP 10, feedback per soal dan explanation tampil. Admin dapat mengedit soal lewat textarea JSON; jawaban benar tidak pernah dikirim ke client sebelum submit.

---

## Step 7 — Navigasi lesson

- [X] Buat query `getLessonNavigation(slug)` -> prev/next dalam urutan course
- [X] Tambah tombol Prev/Next di workspace/reader/quiz
- [X] Buat status "Lesson complete" dengan CTA ke lesson berikutnya
- [X] Setelah submit lulus, tampilkan tombol "Next lesson"

**Selesai jika:** user bisa berpindah lesson tanpa kembali ke `/learn`.

> **Hasil:** `LessonNavigation` dipakai di article, quiz, dan header workspace; tombol "Next lesson" muncul di footer workspace setelah submit lulus. Diverifikasi E2E.

---

## Step 8 — Profil & settings

- [X] Halaman `/profile`: nama, email, XP, streak, course selesai, submission terakhir
- [X] Halaman `/settings`: ubah nama, ubah password, logout semua session, hapus akun
- [X] Action `updateProfile`, `changePassword`, `deleteAccount` dengan Zod + scope `session.user.id`
- [X] Tambah menu profil di `(dashboard)/layout.tsx`

**Selesai jika:** user bisa melihat dan mengelola akunnya sendiri.

> **Hasil:** Profil menampilkan stats, progress course, dan attempts. Settings memakai `useActionState`; ubah password tidak lagi memaksa logout (cookie sesi tetap), revoke session, update nama, dan hapus akun diverifikasi E2E. Hapus akun memakai `auth.api.deleteUser` dengan konfirmasi password; `user.deleteUser.enabled` harus aktif di `src/lib/auth.ts`.

---

## Step 9 — Auth lanjutan

- [X] Aktifkan email verification di `src/lib/auth.ts`
- [X] Aktifkan forgot/reset password (butuh provider email)
- [X] Tambah OAuth GitHub/Google (`socialProviders`, aktif hanya jika env diisi)
- [X] Halaman `/forgot-password` dan `/reset-password`
- [X] Tampilkan status verifikasi di settings

**Selesai jika:** user bisa reset password, verifikasi email, dan login OAuth.

> **Hasil:** Email memakai Resend jika `RESEND_API_KEY` diisi; tanpa key, link dicetak ke console server (mode development). Reset password + login dengan password baru, verifikasi email, dan tombol resend diverifikasi E2E. OAuth GitHub/Google butuh `GITHUB_CLIENT_ID/SECRET` atau `GOOGLE_CLIENT_ID/SECRET`; tombol hanya muncul jika provider aktif dan belum diuji tanpa kredensial. Session login sekarang berlaku **30 hari** (`session.expiresIn` = 2.592.000 detik) dan action login memakai `rememberMe: true`; cookie `better-auth.session_token` terverifikasi `Max-Age=2592000`, dan session tetap valid setelah dev server direstart.

---

## Step 10 — Katalog & pencarian

- [X] Halaman `/courses`: semua course published + progress
- [X] Search course/lesson (Prisma `contains`) + filter difficulty
- [X] Tampilkan estimasi durasi, jumlah lesson, progress
- [X] Tambah link katalog di navigasi

**Selesai jika:** course bisa dicari dan difilter.

> **Hasil:** `/courses` mendukung search `q` + filter difficulty, menampilkan jumlah lesson, total menit, progress, dan tombol continue/review. Diverifikasi E2E search "E2E" + filter `BEGINNER`.

---

## Step 11 — Gamifikasi (badge, level, XP history)

- [X] Tambah model `Achievement`, `UserAchievement`, `UserDailyActivity`
- [X] Definisikan badge: first lesson, 7-day streak, 10 lessons, course complete, no-hint solve
- [X] Hitung level dari total XP
- [X] Tampilkan badge + level di `/profile` dan `/learn`
- [X] Tampilkan kalender streak & XP history dari `UserDailyActivity`
- [X] Award badge di action submit/complete (dalam transaksi)

**Selesai jika:** badge/level muncul otomatis saat syarat terpenuhi.

> **Hasil:** Logika gamifikasi dipusatkan di `src/lib/gamification.ts` (kurva level `floor((xp / 100)^(2/3)) + 1` dengan ambang `100 * (level - 1)^1.5`, diuji di `src/lib/gamification.test.ts`, `getLevelProgress`, `awardAchievements`, `hasCompletedCourse`, `recordDailyActivity`). Ketiga action (`submit-lesson-solution`, `complete-article-lesson`, `submit-quiz-attempt`) meng-award badge + mencatat `UserDailyActivity` di dalam `$transaction` yang sama dan mengembalikan `awardedBadges`. Hint dibuka dilacak `record-hint-view.ts` (increment `hintsCount`) sehingga badge `no-hint-solve` bisa dinilai. `/learn` menampilkan kartu level + strip badge; `/profile` menampilkan progress level, XP 30 hari, streak aktif (bukan nilai tersimpan yang basi), kalender 30 hari, dan grid badge dengan deskripsi + XP.

---

## Step 12 — Learning path

- [X] Model `LearningPath` + `PathCourse`
- [X] Halaman `/paths` dan `/paths/[slug]`
- [X] Progress path dari progress course
- [X] Seed minimal satu path "Rust Developer"

**Selesai jika:** path menampilkan urutan course dan progress total.

> **Hasil:** `LearningPath` + `PathCourse` (urutan per path lewat `PathCourse.orderIndex`, unik per `[pathId, courseId]`). Query di `src/features/learning-path/queries/` menghitung progress total dari `UserLessonProgress` setiap lesson (tidak menyimpan counter terpisah); course yang belum publish tidak ikut dihitung/ditampilkan. Halaman `/paths` menampilkan daftar path + progress, `/paths/[slug]` menampilkan progress total (`x / y` lesson, `z / n` course, persen, estimasi menit) dan urutan course bernomor beserta progress per course. Seed "Rust Developer" berisi 3 course berurutan: Rust Fundamentals -> Rust Ownership & Borrowing -> Rust Concurrency (5 lesson, 43 menit). Diverifikasi E2E: 0% saat mulai, 40% setelah 2 lesson, 100% + "Path complete" setelah semua lesson; anonymous diarahkan ke `/login?next=/paths`. Unit test progress ditambahkan di `learning-path-progress.test.ts`.

---

## Step 13 — Rust runner advanced

- [X] Tambah opsi edition `2015/2018/2021/2024`, channel `stable/beta/nightly`, mode `debug/release`
- [X] Dukung `stdin` dan `crates`
- [X] Parse hasil `cargo test` per-test (nama test lulus/gagal)
- [X] Simpan `testResultsJson` di `SubmissionLog`
- [X] Tampilkan hasil per-test di terminal pane

**Selesai jika:** runner tidak lagi hardcoded dan hasil test terbaca per-test.

> **Hasil:** Opsi runner dipilih lewat dialog "Runner" di toolbar workspace dan ikut dikirim ke action run/submit (schema Zod `rustRunnerOptionsSchema`). `src/lib/rust-runner.ts` menerima `edition/channel/mode/stdin/crates`; stdin kosong memakai HTTP `/execute`, stdin tidak kosong memakai WebSocket Playground (`RUST_RUNNER_WS_URL`, default `wss://play.rust-lang.org/websocket`) karena HTTP API tidak menerima stdin. Crates divalidasi (maks 10) dan untuk edition 2015 runner menambahkan `extern crate` di akhir kode agar nomor baris kode user tidak bergeser. `src/lib/cargo-test.ts` mem-parse `test <name> ... ok/FAILED/ignored`; hasilnya disimpan ke kolom baru `SubmissionLog.testResultsJson` dan ditampilkan sebagai daftar per-test (ikon + status + hitungan) di terminal pane. Diverifikasi langsung ke Playground: edition 2024 + channel beta + release, edition 2018 + nightly, stdin lewat WebSocket, crate `rand` di edition 2015, dan parse 1 test lulus/1 gagal; round-trip `testResultsJson` di SQLite juga dicek.

---

## Step 14 — Clippy, error explainer, cheatsheet

- [X] Tampilkan link `rustc --explain <kode>` saat error compiler
- [X] Ringkasan error umum: borrow checker, lifetime, ownership
- [X] Halaman `/cheatsheet` dan `/glossary`
- [X] Tautkan dari instruction pane

**Selesai jika:** user mendapat penjelasan error dan referensi Rust.

> **Hasil:** `src/lib/rust-errors.ts` memuat kategori + ringkasan error umum (E0382, E0505, E0507, E0502, E0499, E0106, E0597, E0515, E0308, E0433) dan `extractRustErrorCodes`. `RustErrorExplainer` mendeteksi `error[E####]` di stderr lalu menampilkan link `rustc --explain E####` ke dokumentasi resmi + ringkasan dan tautan ke section cheatsheet yang relevan. `/cheatsheet` berisi syntax quick reference dan kartu error per kategori (ownership, borrow checker, lifetime, type mismatch, crates); `/glossary` berisi 25 istilah Rust dengan anchor per huruf. Keduanya halaman publik, dan instruction pane workspace sekarang menautkan Cheatsheet, Glossary, serta Common errors. Diverifikasi: kedua halaman 200 dan kontennya tampil, component test terminal pane memastikan link explainer muncul, `tsc` dan lint bersih.

---

## Urutan rilis yang disarankan

1. **Rilis 1 (inti belajar):** Step 1–7 — markdown, article, quiz, navigasi.
2. **Rilis 2 (akun & discovery):** Step 8–10 — profil, auth lanjutan, katalog.
3. **Rilis 3 (engagement):** Step 11 — badge, level, XP history.
4. **Rilis 4 (latihan mandiri):** Step 12 — learning path.
5. **Rilis 5 (Rust):** Step 13–14 — runner advanced, error explainer, cheatsheet.

---

## Aturan verifikasi setiap step

- [ ] `npx tsc --noEmit` lulus
- [ ] `npm run lint -- <file yang diubah>` lulus
- [ ] `npm run test:run` lulus (setelah Step 2)
- [ ] Flow manual terkait step diuji di browser
- [ ] Checkbox di dokumen ini diubah ke `[X]`
- [ ] Checkbox terkait di `project_implementation_plan_karatrust.md` diperbarui
