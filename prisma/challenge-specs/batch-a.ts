import type { ChallengeSpec } from "./types";
import { makeSpec } from "./make-spec";

export const BATCH_A: ChallengeSpec[] = [
  makeSpec(
    1,
    "rust-fundamentals-printing-hello-world-01",
    "Printing Hello World",
    0,
    "BEGINNER",
    `# Printing Hello World

## Kenali \`println!\`

\`println!\` adalah macro Rust untuk menampilkan tulisan di layar. Tanda \`!\` menunjukkan bahwa ini macro, bukan function. Untuk latihan ini, kamu cukup memakai perintahnya.

## Tugas

Di dalam \`fn main()\`, tampilkan tulisan berikut menggunakan \`println!\`:

## Hasil yang diharapkan

\`\`\`text
Hello, world!
\`\`\`

Tambahkan perintah tersebut di antara kurung kurawal yang sudah disediakan, lalu jalankan program.`,
    `fn main() {
    // Tampilkan tulisan: Hello, world!
}`,
    `fn main() {
    println!("Hello, world!");
}`,
    "",
    [
      "Tulis perintah di dalam kurung kurawal \`fn main() { ... }\`.",
      "Bentuk perintahnya: \`println!(\"tulisan\");\`",
    ],
    "Hello, world!\n",
  ),
  makeSpec(
    2,
    "rust-fundamentals-declaring-variables-02",
    "Variables",
    0,
    "BEGINNER",
    `# Variables

Variable adalah nama untuk menyimpan sebuah nilai. Buat variable bernama \`name\` yang berisi \`"Rust"\`, lalu tampilkan kalimat:

\`\`\`text
Saya belajar Rust!
\`\`\`

Gunakan \`println!\` untuk menampilkan nilai variable tersebut.`,
    `fn main() {
    // Buat variable name dengan isi "Rust"
    // Tampilkan: Saya belajar Rust!
}`,
    `fn main() {
    let name = "Rust";
    println!("Saya belajar {}!", name);
}`,
    "",
    [
      "Buat variable dengan \`let name = \"Rust\";\`.",
      "Di dalam teks \`println!\`, \`{}\` adalah tempat untuk menampilkan nilai variable.",
    ],
    "Saya belajar Rust!\n",
  ),
  makeSpec(
    3,
    "rust-fundamentals-mutable-variables-03",
    "Changing a Variable",
    0,
    "BEGINNER",
    `# Changing a Variable

Biasanya nilai variable Rust tidak berubah. Tambahkan kata \`mut\` agar nilainya boleh diubah.

Buat variable \`score\` dengan nilai awal \`1\`, ubah nilainya menjadi \`2\`, lalu tampilkan:

\`\`\`text
Score: 2
\`\`\``,
    `fn main() {
    // Buat score yang nilainya boleh diubah
    // Ubah nilainya menjadi 2
    // Tampilkan nilai score
}`,
    `fn main() {
    let mut score = 1;
    score = 2;
    println!("Score: {}", score);
}`,
    "",
    [
      "Tambahkan \`mut\` setelah \`let\`: \`let mut score = 1;\`.",
      "Ubah nilai dengan menulis \`score = 2;\`.",
    ],
    "Score: 2\n",
  ),
  makeSpec(
    4,
    "rust-fundamentals-numbers-04",
    "Numbers",
    0,
    "BEGINNER",
    `# Numbers

Untuk saat ini, kita gunakan tipe \`u8\` untuk bilangan bulat kecil yang tidak negatif.

Buat variable bernama \`age\` bertipe \`u8\` dengan nilai \`20\`, lalu tampilkan:

\`\`\`text
Age: 20
\`\`\``,
    `fn main() {
    // Buat variable age bertipe u8
    // Tampilkan nilainya
}`,
    `fn main() {
    let age: u8 = 20;
    println!("Age: {}", age);
}`,
    "",
    [
      "Tulis tipe setelah nama variable: \`let age: u8 = 20;\`.",
      "Gunakan \`{}\` di dalam \`println!\` untuk menampilkan nilai variable.",
    ],
    "Age: 20\n",
  ),
  makeSpec(
    5,
    "rust-fundamentals-constants-05",
    "Constants",
    0,
    "BEGINNER",
    `# Constants

Constant adalah nilai tetap yang tidak diubah saat program berjalan. Buat constant bernama \`DAYS_IN_WEEK\` dengan nilai \`7\`, lalu tampilkan:

\`\`\`text
Days in a week: 7
\`\`\``,
    `fn main() {
    // Buat constant DAYS_IN_WEEK
    // Tampilkan nilainya
}`,
    `fn main() {
    const DAYS_IN_WEEK: u8 = 7;
    println!("Days in a week: {}", DAYS_IN_WEEK);
}`,
    "",
    [
      "Constant memakai kata \`const\` dan harus memiliki tipe, contohnya \`const COUNT: u8 = 7;\`.",
      "Tipe \`u8\` sudah dikenalkan pada soal sebelumnya.",
    ],
    "Days in a week: 7\n",
  ),
  makeSpec(
    6,
    "rust-fundamentals-mathematical-operations-06",
    "Adding Numbers",
    0,
    "BEGINNER",
    `# Adding Numbers

Operator \`+\` digunakan untuk menjumlahkan bilangan.

Buat dua variable bernilai \`8\` dan \`4\`. Jumlahkan keduanya dan tampilkan:

\`\`\`text
12
\`\`\``,
    `fn main() {
    let first = 8;
    let second = 4;
    // Tampilkan hasil penjumlahan first dan second
}`,
    `fn main() {
    let first = 8;
    let second = 4;
    println!("{}", first + second);
}`,
    "",
    [
      "Tanda tambah ditulis \`+\`.",
      "Masukkan \`first + second\` ke dalam kurung \`println!\`.",
    ],
    "12\n",
  ),
  makeSpec(
    7,
    "rust-fundamentals-converting-numerical-types-07",
    "Whole Numbers and Decimal Numbers",
    0,
    "BEGINNER",
    `# Whole Numbers and Decimal Numbers

Variable \`whole_number\` menyimpan bilangan bulat. Ubah nilainya menjadi bilangan desimal dengan \`as f64\`, tambahkan \`0.5\`, lalu tampilkan hasilnya:

\`\`\`text
5.5
\`\`\``,
    `fn main() {
    let whole_number = 5;
    // Ubah ke f64, tambahkan 0.5, lalu tampilkan
}`,
    `fn main() {
    let whole_number = 5;
    let decimal_number = whole_number as f64;
    println!("{}", decimal_number + 0.5);
}`,
    "",
    [
      "Gunakan \`whole_number as f64\` untuk mengubah bilangan bulat menjadi desimal.",
      "Simpan hasil perubahan ke variable baru, lalu tambahkan \`0.5\`.",
    ],
    "5.5\n",
  ),
  makeSpec(
    8,
    "rust-fundamentals-functions-08",
    "Calling a Function",
    0,
    "BEGINNER",
    `# Calling a Function

Function adalah kumpulan perintah yang bisa dipanggil. Lengkapi program agar function \`say_hello\` menampilkan \`Halo dari function!\`, lalu panggil function itu dari \`main\`.`,
    `fn say_hello() {
    // Tampilkan: Halo dari function!
}

fn main() {
    // Panggil say_hello
}`,
    `fn say_hello() {
    println!("Halo dari function!");
}

fn main() {
    say_hello();
}`,
    "",
    [
      "Perintah di dalam function ditulis di antara \`{\` dan \`}\`.",
      "Panggil function dengan menulis namanya diikuti kurung: \`say_hello();\`.",
    ],
    "Halo dari function!\n",
  ),
  makeSpec(
    9,
    "rust-fundamentals-control-flow-09",
    "Making a Choice",
    0,
    "BEGINNER",
    `# Making a Choice

Program bisa memilih tindakan dengan \`if\` dan \`else\`.

Jika \`age\` bernilai \`18\` atau lebih, tampilkan \`Adult\`. Jika kurang dari \`18\`, tampilkan \`Not an adult yet\`. Untuk contoh ini, \`age\` bernilai \`16\`.`,
    `fn main() {
    let age = 16;

    // Jika age >= 18, tampilkan "Adult"
    // Jika tidak, tampilkan "Not an adult yet"
}`,
    `fn main() {
    let age = 16;

    if age >= 18 {
        println!("Adult");
    } else {
        println!("Not an adult yet");
    }
}`,
    "",
    [
      "Kondisi ditulis setelah \`if\`, contohnya \`if age >= 18 {\`.",
      "Tulis pilihan lainnya di dalam blok \`else { ... }\`.",
    ],
    "Not an adult yet\n",
  ),
  makeSpec(
    10,
    "rust-fundamentals-loops-10",
    "Repeating Instructions",
    0,
    "BEGINNER",
    `# Repeating Instructions

Loop mengulang perintah. Gunakan \`for\` untuk menampilkan angka \`1\`, \`2\`, lalu \`3\`, masing-masing pada baris baru. Range \`1..=3\` berarti mulai dari 1 sampai dan termasuk 3.`,
    `fn main() {
    // Ulangi perintah untuk angka 1 sampai 3
    // Tampilkan setiap angka
}`,
    `fn main() {
    for number in 1..=3 {
        println!("{}", number);
    }
}`,
    "",
    [
      "Bentuk sederhananya: \`for number in 1..=3 {\`.",
      "Letakkan \`println!(\"{}\", number);\` di dalam loop.",
    ],
    "1\n2\n3\n",
  ),
  makeSpec(
    11,
    "rust-fundamentals-arrays-11",
    "Arrays",
    0,
    "BEGINNER",
    `# Arrays

Array menyimpan beberapa nilai dengan tipe yang sama. Pada contoh ini, angka pertama berada di posisi \`0\` dan angka kedua di posisi \`1\`.

Buat array berisi \`10\`, \`20\`, dan \`30\`, lalu tampilkan angka kedua.`,
    `fn main() {
    // Buat array berisi 10, 20, 30
    // Tampilkan angka kedua
}`,
    `fn main() {
    let numbers = [10, 20, 30];
    println!("{}", numbers[1]);
}`,
    "",
    [
      "Tulis array dengan kurung siku: \`[10, 20, 30]\`.",
      "Posisi kedua bernomor \`1\`, jadi gunakan \`numbers[1]\`.",
    ],
    "20\n",
  ),
  makeSpec(
    12,
    "rust-fundamentals-tuples-12",
    "Tuples",
    0,
    "BEGINNER",
    `# Tuples

Tuple mengelompokkan beberapa nilai. Buat tuple yang berisi nama \`Budi\` dan umur \`12\`. Tampilkan:

\`\`\`text
Budi is 12 years old.
\`\`\`

Nilai pertama diakses dengan \`.0\`, dan nilai kedua dengan \`.1\`.`,
    `fn main() {
    // Buat tuple berisi "Budi" dan 12
    // Tampilkan nama dan umur
}`,
    `fn main() {
    let student = ("Budi", 12);
    println!("{} is {} years old.", student.0, student.1);
}`,
    "",
    [
      "Buat tuple seperti ini: \`(\"Budi\", 12)\`.",
      "Gunakan \`student.0\` untuk nama dan \`student.1\` untuk umur.",
    ],
    "Budi is 12 years old.\n",
  ),
];
