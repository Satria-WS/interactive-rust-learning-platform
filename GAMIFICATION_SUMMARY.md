# Gamifikasi

Ringkasan singkat sistem gamifikasi KaratRust. Sumber kebenaran tetap kode:
`src/lib/gamification.ts` dan `prisma/schema.prisma`.

## Model data

- `Achievement` — definisi badge: `slug` (unik), `title`, `description`, `icon`, `xpReward`.
- `UserAchievement` — badge yang sudah dimiliki user, unik per `(userId, achievementId)`.
- `UserDailyActivity` — XP per hari, unik per `(userId, date)`; `date` selalu tengah malam UTC.
- `User.totalXp` — satu-satunya sumber XP. Level **tidak** disimpan di kolom, selalu dihitung
  saat baca supaya tidak ada dua sumber kebenaran yang bisa melenceng.

## Level

- Ambang level: `getXpForLevel(n) = round(100 * (n - 1) ^ 1.5)`; level 1 mulai dari 0 XP.
- `calculateLevel(totalXp)` menaikkan level tepat pada ambang tersebut (level 2 = 100 XP,
  level 3 = 283 XP, level 5 = 800 XP), jadi lesson pertama (50 XP) belum menaikkan level.
- `getLevelProgress(totalXp)` mengembalikan `level`, `xpIntoLevel`, `xpForNextLevel`,
  `xpToNextLevel`, `progressPercentage` untuk progress bar.
- Kurva dan invers-nya diuji di `src/lib/gamification.test.ts`.

## Badge otomatis

`getEligibleAchievementSlugs()` menilai syarat dari data yang sudah ada di dalam transaksi,
lalu `awardAchievements()` menyimpan badge + XP. Syarat saat ini:

- `first-lesson` — lesson pertama selesai.
- `ten-lessons` — 10 lesson selesai.
- `seven-day-streak` — streak 7 hari.
- `course-complete` — lesson terakhir menutup sebuah course.
- `no-hint-solve` — menyelesaikan lesson `CODING` pertama kali tanpa membuka hint.

Pemberian badge idempoten: kepemilikan dicek dulu di transaksi yang sama sebelum insert
(SQLite tidak mendukung `skipDuplicates`), jadi action yang diulang tidak memberi XP ganda.

## Hook

`src/features/workspace/actions/{submit-lesson-solution,complete-article-lesson,submit-quiz-attempt}.ts`
menjalankan `recordDailyActivity` + `awardAchievements` di `$transaction` yang sama dengan
update progress/XP, lalu mengembalikan `awardedBadges` untuk umpan balik di UI. Hint yang
dibuka dicatat `record-hint-view.ts` (menaikkan `hintsCount`) agar `no-hint-solve` bisa dinilai.

## UI

- `/learn` — kartu level + progress ke level berikutnya, XP, streak, strip badge.
- `/profile` — kartu level/XP/streak/badge, kalender 30 hari (kolom = minggu, 4 tingkat
  intensitas), grid badge dengan deskripsi dan XP.

## Setup

```bash
npx prisma db push            # menyiapkan tabel gamifikasi
npx tsx prisma/seed-badges.ts # seed/upsert 5 badge (aman dijalankan ulang)
```
