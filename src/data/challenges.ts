import type { ChallengeCategory, ChallengeItem } from "@/types";

export const CHALLENGE_CATEGORIES: {
  id: ChallengeCategory;
  label: string;
  description: string;
}[] = [
  {
    id: "logic",
    label: "Logika",
    description: "Gerbang logika, tabel kebenaran, dan penalaran boolean.",
  },
  {
    id: "algorithms",
    label: "Algoritma",
    description: "Analisis langkah, pencarian, dan efisiensi alur.",
  },
  {
    id: "programming",
    label: "Pemrograman",
    description: "Trace output kode, variabel, dan kontrol alur.",
  },
  {
    id: "number-systems",
    label: "Sistem Bilangan",
    description: "Konversi biner, desimal, dan heksadesimal.",
  },
];

export const CHALLENGES: ChallengeItem[] = [
  // LOGIC (3)
  {
    id: "ch-logic-1",
    category: "logic",
    categoryLabel: "Logika",
    difficulty: "mudah",
    title: "Gerbang AND & OR",
    prompt:
      "Jika A = true dan B = false, berapakah hasil ekspresi logika (A AND B) OR A?",
    type: "multiple-choice",
    options: [
      { id: "true", label: "true" },
      { id: "false", label: "false" },
      { id: "null", label: "null (tidak terdefinisi)" },
      { id: "error", label: "Terjadi syntax error" },
    ],
    correctAnswer: "true",
    points: 30,
    durationMinutes: 2,
    hint: "Evaluasi bagian dalam kurung (A AND B) terlebih dahulu, lalu gabungkan dengan OR A.",
    explanation:
      "A AND B menghasilkan false karena B bernilai false. Selanjutnya false OR true menghasilkan true karena operator OR hanya membutuhkan minimal satu nilai true.",
  },
  {
    id: "ch-logic-2",
    category: "logic",
    categoryLabel: "Logika",
    difficulty: "menengah",
    title: "Hukum De Morgan",
    prompt:
      "Ekspresi NOT (P OR Q) secara logika selalu setara dengan ekspresi mana?",
    type: "multiple-choice",
    options: [
      { id: "a", label: "(NOT P) AND (NOT Q)" },
      { id: "b", label: "(NOT P) OR (NOT Q)" },
      { id: "c", label: "P AND (NOT Q)" },
      { id: "d", label: "NOT (P AND Q)" },
    ],
    correctAnswer: "a",
    points: 45,
    durationMinutes: 3,
    hint: "Saat negasi masuk ke dalam kurung, operator OR berubah menjadi AND.",
    explanation:
      "Menurut Hukum De Morgan, negasi dari gabungan OR menjadi konjungsi AND dari masing-masing negasi: ¬(P ∨ Q) ≡ (¬P) ∧ (¬Q).",
  },
  {
    id: "ch-logic-3",
    category: "logic",
    categoryLabel: "Logika",
    difficulty: "sulit",
    title: "Operator XOR",
    prompt:
      "Dua bit input masuk ke gerbang XOR: bit pertama 1 dan bit kedua 1. Berapakah bit keluarannya? (Ketik 0 atau 1)",
    type: "short-input",
    correctAnswer: "0",
    acceptedAnswers: ["0", "false"],
    points: 60,
    durationMinutes: 2,
    hint: "XOR (Exclusive OR) hanya bernilai 1 jika kedua input berbeda.",
    explanation:
      "Gerbang XOR menghasilkan 1 bila kedua input berbeda (0 dan 1). Karena kedua input sama-sama 1, keluarannya adalah 0.",
  },

  // ALGORITHMS (3)
  {
    id: "ch-algo-1",
    category: "algorithms",
    categoryLabel: "Algoritma",
    difficulty: "mudah",
    title: "Syarat Binary Search",
    prompt:
      "Agar algoritma Binary Search dapat bekerja dengan benar pada sebuah array, syarat utama apakah yang harus dipenuhi?",
    type: "multiple-choice",
    options: [
      { id: "sorted", label: "Data dalam array harus sudah terurut" },
      { id: "even", label: "Jumlah elemen array harus genap" },
      { id: "unique", label: "Semua elemen harus bilangan positif" },
      { id: "small", label: "Panjang array maksimal 100 elemen" },
    ],
    correctAnswer: "sorted",
    points: 30,
    durationMinutes: 2,
    hint: "Binary Search membuang separuh ruang pencarian berdasarkan perbandingan lebih besar atau lebih kecil.",
    explanation:
      "Binary Search membandingkan target dengan elemen tengah untuk memutuskan mencari ke kiri atau kanan. Ini hanya valid jika data sudah terurut.",
  },
  {
    id: "ch-algo-2",
    category: "algorithms",
    categoryLabel: "Algoritma",
    difficulty: "menengah",
    title: "Langkah Maksimal Binary Search",
    prompt:
      "Pada daftar terurut berisi 16 angka, berapa maksimal perbandingan yang dibutuhkan Binary Search untuk menemukan (atau memastikan tidak ada) sebuah nilai?",
    type: "short-input",
    correctAnswer: "5",
    acceptedAnswers: ["4", "5"],
    points: 50,
    durationMinutes: 3,
    hint: "Hitung berapa kali 16 bisa dibagi dua sampai tersisa 1 elemen (log₂ 16 + 1).",
    explanation:
      "16 → 8 → 4 → 2 → 1. Dengan pembulatan batas paling buruk pada 16 elemen, dibutuhkan sekitar 4 hingga 5 perbandingan (⌊log₂ 16⌋ + 1 = 5).",
  },
  {
    id: "ch-algo-3",
    category: "algorithms",
    categoryLabel: "Algoritma",
    difficulty: "sulit",
    title: "Kompleksitas Loop Bersarang",
    prompt:
      "Sebuah fungsi memiliki loop for dari 1 sampai n, dan di dalamnya terdapat loop for lagi dari 1 sampai n. Berapa kompleksitas waktunya?",
    type: "multiple-choice",
    options: [
      { id: "on", label: "O(n)" },
      { id: "on2", label: "O(n²)" },
      { id: "ologn", label: "O(log n)" },
      { id: "o1", label: "O(1)" },
    ],
    correctAnswer: "on2",
    points: 60,
    durationMinutes: 3,
    hint: "Setiap 1 iterasi loop luar menjalankan n iterasi loop dalam.",
    explanation:
      "Total operasi adalah n × n = n², sehingga pertumbuhan waktu eksekusinya adalah kuadratik O(n²).",
  },

  // PROGRAMMING (3)
  {
    id: "ch-prog-1",
    category: "programming",
    categoryLabel: "Pemrograman",
    difficulty: "mudah",
    title: "Trace Nilai Variabel",
    prompt: "Berapakah nilai akhir variabel total setelah kode berikut dijalankan?",
    codeSnippet: `let total = 4;\ntotal = total + 6;\ntotal = total * 2;`,
    type: "short-input",
    correctAnswer: "20",
    acceptedAnswers: ["20"],
    points: 30,
    durationMinutes: 2,
    hint: "Ikuti baris demi baris dari atas ke bawah.",
    explanation:
      "Awalnya total = 4. Baris kedua menjumlahkan 4 + 6 = 10. Baris ketiga mengalikan 10 × 2 = 20.",
  },
  {
    id: "ch-prog-2",
    category: "programming",
    categoryLabel: "Pemrograman",
    difficulty: "menengah",
    title: "Output Perulangan For",
    prompt: "Berapa kali kata \"UNJ\" akan dicetak oleh potongan kode di bawah ini?",
    codeSnippet: `for (let i = 0; i < 4; i++) {\n  console.log("UNJ");\n}`,
    type: "multiple-choice",
    options: [
      { id: "3", label: "3 kali" },
      { id: "4", label: "4 kali" },
      { id: "5", label: "5 kali" },
      { id: "0", label: "Tidak tercetak sama sekali" },
    ],
    correctAnswer: "4",
    points: 45,
    durationMinutes: 2,
    hint: "Hitung nilai i yang memenuhi syarat i < 4 mulai dari 0.",
    explanation:
      "Nilai i berjalan pada 0, 1, 2, dan 3. Saat i = 4 kondisi i < 4 bernilai false sehingga loop berhenti. Total tercetak 4 kali.",
  },
  {
    id: "ch-prog-3",
    category: "programming",
    categoryLabel: "Pemrograman",
    difficulty: "sulit",
    title: "Percabangan Modulo",
    prompt: "Apa hasil akhir variabel hasil dari potongan kode berikut?",
    codeSnippet: `let hasil = 0;\nfor (let i = 1; i <= 6; i++) {\n  if (i % 2 === 0) hasil += i;\n}`,
    type: "short-input",
    correctAnswer: "12",
    acceptedAnswers: ["12"],
    points: 65,
    durationMinutes: 3,
    hint: "Operator % (modulo) mengecek sisa bagi. i % 2 === 0 berarti bilangan genap.",
    explanation:
      "Bilangan genap dari 1 sampai 6 adalah 2, 4, dan 6. Penjumlahannya 2 + 4 + 6 = 12.",
  },

  // NUMBER SYSTEMS (3)
  {
    id: "ch-num-1",
    category: "number-systems",
    categoryLabel: "Sistem Bilangan",
    difficulty: "mudah",
    title: "Konversi Desimal ke Biner",
    prompt: "Berapakah representasi biner (basis 2) dari bilangan desimal 13?",
    type: "multiple-choice",
    options: [
      { id: "1101", label: "1101" },
      { id: "1011", label: "1011" },
      { id: "1110", label: "1110" },
      { id: "1001", label: "1001" },
    ],
    correctAnswer: "1101",
    points: 40,
    durationMinutes: 2,
    hint: "Pecah 13 menjadi penjumlahan pangkat dua: 8 + 4 + 1.",
    explanation:
      "13 = 8 + 4 + 0 + 1 = (1×2³) + (1×2²) + (0×2¹) + (1×2⁰), sehingga binernya adalah 1101.",
  },
  {
    id: "ch-num-2",
    category: "number-systems",
    categoryLabel: "Sistem Bilangan",
    difficulty: "menengah",
    title: "Nilai Desimal dari Heksadesimal",
    prompt: "Ubah bilangan heksadesimal 1A menjadi desimal (ketik angkanya saja).",
    type: "short-input",
    correctAnswer: "26",
    acceptedAnswers: ["26"],
    points: 50,
    durationMinutes: 3,
    hint: "Ingat bahwa huruf A dalam heksadesimal bernilai 10.",
    explanation:
      "1A₁₆ = (1 × 16¹) + (10 × 16⁰) = 16 + 10 = 26 dalam sistem desimal.",
  },
  {
    id: "ch-num-3",
    category: "number-systems",
    categoryLabel: "Sistem Bilangan",
    difficulty: "sulit",
    title: "Biner ke Heksadesimal",
    prompt: "Bilangan biner 11110010 setara dengan nilai heksadesimal berapa?",
    type: "multiple-choice",
    options: [
      { id: "F2", label: "F2" },
      { id: "E2", label: "E2" },
      { id: "F4", label: "F4" },
      { id: "D2", label: "D2" },
    ],
    correctAnswer: "F2",
    points: 65,
    durationMinutes: 3,
    hint: "Pisahkan menjadi dua kelompok 4 bit: 1111 dan 0010.",
    explanation:
      "1111₂ = 15 = F₁₆, dan 0010₂ = 2 = 2₁₆. Jika digabung menghasilkan F2₁₆.",
  },
];

export function getChallengeById(id: string): ChallengeItem | undefined {
  return CHALLENGES.find((c) => c.id === id);
}
