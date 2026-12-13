import type { PracticeExerciseSpec } from "./types";

export const PRACTICE_EXERCISES: PracticeExerciseSpec[] = [
  {
    slug: "rust-practice-hello-rust-01",
    title: "Halo Rust",
    promptMarkdown: `[Soal 1] Halo Rust

Tugas: Cetak teks \`Halo, Rust!\` ke layar.

Petunjuk: Gunakan makro \`println!()\` di dalam fungsi \`main\`.

Kode Awal:

\`\`\`rust
fn main() {
    // Tulis kode di sini
}
\`\`\``,
    starterCode: `fn main() {
    // Tulis kode di sini
}`,
    solutionCode: `fn main() {
    println!("Halo, Rust!");
}`,
    expectedOutput: "Halo, Rust!\n",
    hintsJson: [
      "Tulis makro `println!` di dalam kurung kurawal `fn main() { ... }`.",
      "Bentuknya: `println!(\"teks\");`.",
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-print-two-lines-02",
    title: "Mencetak Dua Baris",
    promptMarkdown: `[Soal 2] Mencetak Dua Baris

Tugas: Cetak \`Baris pertama\` dan \`Baris kedua\` pada baris yang terpisah.

Petunjuk: Panggil \`println!\` sebanyak dua kali.

Kode Awal:

\`\`\`rust
fn main() {
    // Tulis kode di sini
}
\`\`\``,
    starterCode: `fn main() {
    // Tulis kode di sini
}`,
    solutionCode: `fn main() {
    println!("Baris pertama");
    println!("Baris kedua");
}`,
    expectedOutput: "Baris pertama\nBaris kedua\n",
    hintsJson: [
      "Tulis satu pemanggilan `println!` untuk setiap baris.",
      "Setiap pemanggilan makro diakhiri dengan titik koma.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-single-placeholder-03",
    title: "Menggunakan Placeholder {}",
    promptMarkdown: `[Soal 3] Menggunakan Placeholder {}

Tugas: Cetak kalimat \`Umur saya 25 tahun\` dengan memasukkan angka \`25\` melalui placeholder \`{}\`.

Petunjuk: Contoh: \`println!("Angka: {}", 10);\`

Kode Awal:

\`\`\`rust
fn main() {
    // Tulis kode di sini
}
\`\`\``,
    starterCode: `fn main() {
    // Tulis kode di sini
}`,
    solutionCode: `fn main() {
    println!("Umur saya {} tahun", 25);
}`,
    expectedOutput: "Umur saya 25 tahun\n",
    hintsJson: [
      "Letakkan `{}` pada posisi angka di dalam teks.",
      "Kirim angka `25` setelah koma.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-multiple-placeholders-04",
    title: "Beberapa Placeholder Sekaligus",
    promptMarkdown: `[Soal 4] Beberapa Placeholder Sekaligus

Tugas: Cetak \`Nama: Budi, Kota: Bandung\` menggunakan dua placeholder \`{}\` dalam satu \`println!\`.

Petunjuk: Urutan argumen setelah koma mengikuti urutan tanda \`{}\`.

Kode Awal:

\`\`\`rust
fn main() {
    // Tulis kode di sini
}
\`\`\``,
    starterCode: `fn main() {
    // Tulis kode di sini
}`,
    solutionCode: `fn main() {
    println!("Nama: {}, Kota: {}", "Budi", "Bandung");
}`,
    expectedOutput: "Nama: Budi, Kota: Bandung\n",
    hintsJson: [
      "Masukkan dua placeholder `{}` ke dalam teks.",
      'Susun argumen "Budi" lalu "Bandung" agar cocok dengan urutan placeholder.',
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-code-comments-05",
    title: "Komentar Kode",
    promptMarkdown: `[Soal 5] Komentar Kode

Tugas: Buat baris kedua tidak dieksekusi oleh compiler dengan menjadikannya komentar.

Petunjuk: Gunakan tanda \`//\` di awal baris.

Kode Awal:

\`\`\`rust
fn main() {
    println!("Ini akan muncul");
    println!("Ini harus disembunyikan");
}
\`\`\``,
    starterCode: `fn main() {
    println!("Ini akan muncul");
    println!("Ini harus disembunyikan");
}`,
    solutionCode: `fn main() {
    println!("Ini akan muncul");
    // println!("Ini harus disembunyikan");
}`,
    expectedOutput: "Ini akan muncul\n",
    hintsJson: [
      "Komentar satu baris Rust dimulai dengan `//`.",
      "Tambahkan `//` di awal baris `println!` kedua.",
    ],
    estimatedMinutes: 5,
  },
];

export type { PracticeExerciseSpec } from "./types";
