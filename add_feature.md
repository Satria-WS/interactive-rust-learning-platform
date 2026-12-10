# KaratRust — Step-by-Step Build Plan

Dokumen ini adalah **checklist eksekusi**. Kerjakan dari atas ke bawah, jangan lompat step yang punya dependency.

**Cara pakai:** setiap kali satu step selesai dan sudah diverifikasi, ubah `- [ ]` menjadi `- [X]`. Jangan tandai `[X]` kalau `npx tsc --noEmit` atau `npm run lint` masih error.

**Sudah dihapus dari rencana sebelumnya (tidak diperlukan):** monetization/subscription, email reminder/digest, i18n, visualisasi ownership/borrow, daily challenge, sertifikat, dan diskusi/Q&A. Fokus hanya ke fitur inti learning + engagement + Rust.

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

> **Hasil:** Email memakai Resend jika `RESEND_API_KEY` diisi; tanpa key, link dicetak ke console server (mode development). Reset password + login dengan password baru, verifikasi email, dan tombol resend diverifikasi E2E. OAuth GitHub/Google butuh `GITHUB_CLIENT_ID/SECRET` atau `GOOGLE_CLIENT_ID/SECRET`; tombol hanya muncul jika provider aktif dan belum diuji tanpa kredensial.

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

- [ ] Tambah model `Achievement`, `UserAchievement`, `UserDailyActivity`
- [ ] Definisikan badge: first lesson, 7-day streak, 10 lessons, course complete, no-hint solve
- [ ] Hitung level dari total XP
- [ ] Tampilkan badge + level di `/profile` dan `/learn`
- [ ] Tampilkan kalender streak & XP history dari `UserDailyActivity`
- [ ] Award badge di action submit/complete (dalam transaksi)

**Selesai jika:** badge/level muncul otomatis saat syarat terpenuhi.

---

## Step 12 — Leaderboard

- [ ] Query leaderboard weekly/all-time dari XP/`SubmissionLog`
- [ ] Halaman `/leaderboard` dengan opt-in public profile
- [ ] Tambah `publicProfile` di `User`

**Selesai jika:** leaderboard menampilkan ranking dan bisa opt-out.

---

## Step 13 — Notes & bookmark

- [ ] Model `Note` dan `Bookmark`
- [ ] Action simpan/hapus catatan per lesson
- [ ] Action bookmark lesson
- [ ] Tampilkan "Saved lessons" dan catatan di profil
- [ ] "Continue where you left off" di `/learn`

**Selesai jika:** catatan & bookmark persisten per user.

---

## Step 14 — Playground bebas

- [ ] Halaman `/playground` (butuh login)
- [ ] Reuse `RustMonacoEditor` + `runRustCode` tanpa lesson
- [ ] Pilihan edition/channel/mode (lihat Step 17)
- [ ] Simpan/share snippet (opsional, model `Snippet`)

**Selesai jika:** user bisa menulis & menjalankan Rust di luar lesson.

---

## Step 15 — Guided projects

- [ ] Model `Project` + `ProjectSubmission`
- [ ] Halaman project dengan langkah-langkah
- [ ] Acceptance test per project (pakai runner + harness)
- [ ] Simpan submission & status lulus
- [ ] Tampilkan project selesai di profil

**Selesai jika:** user bisa menyelesaikan project dan hasilnya tersimpan.

---

## Step 16 — Learning path

- [ ] Model `LearningPath` + `PathCourse`
- [ ] Halaman `/paths` dan `/paths/[slug]`
- [ ] Progress path dari progress course
- [ ] Seed minimal satu path "Rust Developer"

**Selesai jika:** path menampilkan urutan course dan progress total.

---

## Step 17 — Rust runner advanced

- [ ] Tambah opsi edition `2015/2018/2021/2024`, channel `stable/beta/nightly`, mode `debug/release`
- [ ] Dukung `stdin` dan `crates`
- [ ] Parse hasil `cargo test` per-test (nama test lulus/gagal)
- [ ] Simpan `testResultsJson` di `SubmissionLog`
- [ ] Tampilkan hasil per-test di terminal pane

**Selesai jika:** runner tidak lagi hardcoded dan hasil test terbaca per-test.

---

## Step 18 — Clippy, error explainer, cheatsheet

- [ ] Tampilkan link `rustc --explain <kode>` saat error compiler
- [ ] Ringkasan error umum: borrow checker, lifetime, ownership
- [ ] Halaman `/cheatsheet` dan `/glossary`
- [ ] Tautkan dari instruction pane

**Selesai jika:** user mendapat penjelasan error dan referensi Rust.

---

## Step 19 — Admin analytics & publishing

- [ ] Tambah `isPublished` ke `Module` dan `Lesson`
- [ ] Draft/publish workflow di admin
- [ ] Analytics: completion rate per lesson, drop-off, rata-rata attempt
- [ ] Duplicate course/lesson, reorder drag-and-drop
- [ ] Import/export curriculum JSON
- [ ] Preview lesson sebagai student

**Selesai jika:** admin bisa mengelola konten draft dan melihat analytics.

---

## Urutan rilis yang disarankan

1. **Rilis 1 (inti belajar):** Step 1–7 — markdown, article, quiz, navigasi.
2. **Rilis 2 (akun & discovery):** Step 8–10 — profil, auth lanjutan, katalog.
3. **Rilis 3 (engagement):** Step 11–13 — badge, leaderboard, notes.
4. **Rilis 4 (latihan mandiri):** Step 14–16 — playground, project, path.
5. **Rilis 5 (Rust & admin):** Step 17–19 — runner advanced, error explainer, analytics.

---

## Aturan verifikasi setiap step

- [ ] `npx tsc --noEmit` lulus
- [ ] `npm run lint -- <file yang diubah>` lulus
- [ ] `npm run test:run` lulus (setelah Step 2)
- [ ] Flow manual terkait step diuji di browser
- [ ] Checkbox di dokumen ini diubah ke `[X]`
- [ ] Checkbox terkait di `project_implementation_plan_karatrust.md` diperbarui
