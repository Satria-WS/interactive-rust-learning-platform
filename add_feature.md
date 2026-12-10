# KaratRust — Step-by-Step Build Plan

Dokumen ini adalah **checklist eksekusi**. Kerjakan dari atas ke bawah, jangan lompat step yang punya dependency.

**Cara pakai:** setiap kali satu step selesai dan sudah diverifikasi, ubah `- [ ]` menjadi `- [X]`. Jangan tandai `[X]` kalau `npx tsc --noEmit` atau `npm run lint` masih error.

**Sudah dihapus dari rencana sebelumnya (tidak diperlukan):** monetization/subscription, email reminder/digest, i18n, visualisasi ownership/borrow, dan daily challenge. Fokus hanya ke fitur inti learning + engagement + Rust.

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

**Tujuan:** repo sekarang belum punya test runner; tambahkan agar step berikutnya bisa diverifikasi.

- [X] Install `vitest` (+ `@vitest/coverage-v8` bila perlu) dan tambahkan script `"test": "vitest"`, `"test:run": "vitest run"`
- [X] Tambah unit test untuk `src/lib/streak.ts` (`getActiveStreak`, `getNextStreak`)
- [X] Tambah unit test untuk schema Zod (`auth-schema`, `workspace-schema`, `admin-curriculum-schema`)
- [X] Verifikasi E2E sekali via Playwright headless (register -> run -> submit -> XP; admin CRUD) tanpa menambah test suite Playwright permanen
- [X] Pastikan `npm run test:run` lulus

**Selesai jika:** ada test runner, test streak + schema lulus, CI lokal bisa jalan.

> **Hasil:** Vitest `^3.2.7` (dipilih 3.x karena Vitest 5 menuntut `@types/node` >=22, sedangkan repo memakai `@types/node` 20). 4 file test, 40 test lulus. Jalankan satu file: `npx vitest run src/lib/streak.test.ts`.

---

## Step 3 — Markdown renderer

**Tujuan:** `contentMarkdown` sekarang tampil sebagai teks mentah.

- [ ] Install `react-markdown`, `remark-gfm`, `rehype-highlight`
- [ ] Buat komponen `MarkdownContent` di `src/components/` (shared)
- [ ] Ganti render `whitespace-pre-wrap` di `src/features/workspace/components/instruction-pane.tsx`
- [ ] Pastikan code block, heading, list, tabel, link tampil benar
- [ ] Cek tidak ada HTML injection (react-markdown aman secara default)

**Selesai jika:** lesson markdown tampil kaya dan `tsc`/lint bersih.

---

## Step 4 — Lesson type routing

**Tujuan:** enum `CODING`/`QUIZ`/`ARTICLE` sudah ada, tapi workspace selalu menampilkan editor.

- [ ] Ubah `src/app/(dashboard)/workspace/[lessonSlug]/page.tsx` agar memilih komponen berdasarkan `lessonType`
- [ ] `CODING` -> `WorkspaceShell` (existing)
- [ ] `ARTICLE` -> komponen article reader baru
- [ ] `QUIZ` -> komponen quiz runner baru (dibuat di Step 6)
- [ ] Sembunyikan Monaco/terminal untuk `ARTICLE` dan `QUIZ`

**Selesai jika:** tiga tipe lesson merender UI berbeda.

---

## Step 5 — Article lesson + completion

- [ ] Tambah `estimatedMinutes` ke model `Lesson` (Prisma)
- [ ] Buat `src/features/workspace/actions/complete-article-lesson.ts`
- [ ] Action: validasi Zod, cek session, cek lesson published, upsert progress `COMPLETED`, award XP sekali, update streak
- [ ] Buat article reader: markdown + tombol "Mark as complete" + status selesai
- [ ] `revalidatePath("/learn")` dan workspace
- [ ] Update admin form `lesson-editor-form.tsx` untuk edit `estimatedMinutes`

**Selesai jika:** article bisa diselesaikan dan XP hanya diberikan sekali.

---

## Step 6 — Quiz engine

- [ ] Tambah model `QuizQuestion` + `QuizAttempt` (atau JSON soal di `Lesson` + attempt terpisah)
- [ ] Tipe soal: single choice, multiple choice, code-output prediction
- [ ] Buat schema Zod quiz
- [ ] Buat query `getQuizByLessonSlug` (tanpa jawaban benar ke client)
- [ ] Buat action `submitQuizAttempt`: nilai di server, simpan attempt, XP sekali saat lulus
- [ ] Buat UI quiz runner: soal, pilihan, feedback, skor, tombol ulangi
- [ ] Tambah editor quiz di admin-studio

**Selesai jika:** lesson `QUIZ` bisa dikerjakan, dinilai, dan memberi XP.

---

## Step 7 — Navigasi lesson

- [ ] Buat query `getLessonNavigation(slug)` -> prev/next dalam urutan course
- [ ] Tambah tombol Prev/Next di workspace/reader/quiz
- [ ] Buat layar "Lesson complete" dengan CTA ke lesson berikutnya
- [ ] Setelah submit lulus, tampilkan tombol "Next lesson"

**Selesai jika:** user bisa berpindah lesson tanpa kembali ke `/learn`.

---

## Step 8 — Profil & settings

- [ ] Halaman `/profile`: nama, email, XP, streak, course selesai, submission terakhir
- [ ] Halaman `/settings`: ubah nama, ubah password, logout semua session, hapus akun
- [ ] Action `updateProfile`, `changePassword`, `deleteAccount` dengan Zod + scope `session.user.id`
- [ ] Tambah menu profil di `(dashboard)/layout.tsx`

**Selesai jika:** user bisa melihat dan mengelola akunnya sendiri.

---

## Step 9 — Auth lanjutan

- [ ] Aktifkan email verification di `src/lib/auth.ts`
- [ ] Aktifkan forgot/reset password (butuh provider email)
- [ ] Tambah OAuth GitHub/Google (`socialProviders`)
- [ ] Halaman `/forgot-password` dan `/reset-password`
- [ ] Tampilkan status verifikasi di settings

**Selesai jika:** user bisa reset password, verifikasi email, dan login OAuth.

---

## Step 10 — Katalog & pencarian

- [ ] Halaman `/courses`: semua course published + progress
- [ ] Search course/lesson (Prisma `contains`) + filter difficulty
- [ ] Tampilkan estimasi durasi, jumlah lesson, progress
- [ ] Tambah link katalog di navigasi

**Selesai jika:** course bisa dicari dan difilter.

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

## Step 13 — Sertifikat

- [ ] Tambah model `Certificate`
- [ ] Generate saat semua lesson course `COMPLETED`
- [ ] Halaman `/certificates/[code]` yang shareable
- [ ] Tampilkan sertifikat di profil

**Selesai jika:** course selesai menghasilkan sertifikat dengan kode unik.

---

## Step 14 — Notes & bookmark

- [ ] Model `Note` dan `Bookmark`
- [ ] Action simpan/hapus catatan per lesson
- [ ] Action bookmark lesson
- [ ] Tampilkan "Saved lessons" dan catatan di profil
- [ ] "Continue where you left off" di `/learn`

**Selesai jika:** catatan & bookmark persisten per user.

---

## Step 15 — Playground bebas

- [ ] Halaman `/playground` (butuh login)
- [ ] Reuse `RustMonacoEditor` + `runRustCode` tanpa lesson
- [ ] Pilihan edition/channel/mode (lihat Step 19)
- [ ] Simpan/share snippet (opsional, model `Snippet`)

**Selesai jika:** user bisa menulis & menjalankan Rust di luar lesson.

---

## Step 16 — Diskusi/Q&A per lesson

- [ ] Model `LessonComment` (thread/reply) + vote
- [ ] Action komentar/hapus/report
- [ ] UI diskusi di bawah lesson
- [ ] Moderasi admin

**Selesai jika:** user bisa bertanya dan membalas per lesson.

---

## Step 17 — Guided projects

- [ ] Model `Project` + `ProjectSubmission`
- [ ] Halaman project dengan langkah-langkah
- [ ] Acceptance test per project (pakai runner + harness)
- [ ] Simpan submission & status lulus
- [ ] Tampilkan project selesai di profil

**Selesai jika:** user bisa menyelesaikan project dan hasilnya tersimpan.

---

## Step 18 — Learning path

- [ ] Model `LearningPath` + `PathCourse`
- [ ] Halaman `/paths` dan `/paths/[slug]`
- [ ] Progress path dari progress course
- [ ] Seed minimal satu path "Rust Developer"

**Selesai jika:** path menampilkan urutan course dan progress total.

---

## Step 19 — Rust runner advanced

- [ ] Tambah opsi edition `2015/2018/2021/2024`, channel `stable/beta/nightly`, mode `debug/release`
- [ ] Dukung `stdin` dan `crates`
- [ ] Parse hasil `cargo test` per-test (nama test lulus/gagal)
- [ ] Simpan `testResultsJson` di `SubmissionLog`
- [ ] Tampilkan hasil per-test di terminal pane

**Selesai jika:** runner tidak lagi hardcoded dan hasil test terbaca per-test.

---

## Step 20 — Clippy, error explainer, cheatsheet

- [ ] Tampilkan link `rustc --explain <kode>` saat error compiler
- [ ] Ringkasan error umum: borrow checker, lifetime, ownership
- [ ] Halaman `/cheatsheet` dan `/glossary`
- [ ] Tautkan dari instruction pane

**Selesai jika:** user mendapat penjelasan error dan referensi Rust.

---

## Step 21 — Admin analytics & publishing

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
3. **Rilis 3 (engagement):** Step 11–14 — badge, leaderboard, sertifikat, notes.
4. **Rilis 4 (latihan mandiri):** Step 15–18 — playground, diskusi, project, path.
5. **Rilis 5 (Rust & admin):** Step 19–21 — runner advanced, error explainer, analytics.

---

## Aturan verifikasi setiap step

- [ ] `npx tsc --noEmit` lulus
- [ ] `npm run lint -- <file yang diubah>` lulus
- [ ] `npm run test:run` lulus (setelah Step 2)
- [ ] Flow manual terkait step diuji di browser
- [ ] Checkbox di dokumen ini diubah ke `[X]`
- [ ] Checkbox terkait di `project_implementation_plan_karatrust.md` diperbarui
