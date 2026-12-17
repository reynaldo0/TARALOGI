import type { QuickCard, QuickQuizQuestion } from "@/types";

export const QUICK_CARDS: QuickCard[] = [
  {
    id: "qc-1",
    topic: "Sistem Bilangan",
    title: "1 Byte = 8 Bit",
    keyIdea:
      "Satu bit hanya menyimpan 0 atau 1. Gabungan 8 bit membentuk 1 byte yang mampu merepresentasikan 256 nilai berbeda (0–255).",
    example: "01000001 = 65 = huruf 'A' dalam ASCII",
    accent: "primary",
  },
  {
    id: "qc-2",
    topic: "Pengalamatan Memori",
    title: "Kenapa Alamat RAM Pakai Hex?",
    keyIdea:
      "Satu digit heksadesimal meringkas 4 bit biner. Alamat 32-bit yang panjangnya 32 digit biner menjadi hanya 8 digit hex yang rapi.",
    example: "1111 1111 (biner) = 0xFF (hex)",
    accent: "teal",
  },
  {
    id: "qc-3",
    topic: "Algoritma",
    title: "Binary Search Belah Dua",
    keyIdea:
      "Alih-alih mengecek data satu per satu, Binary Search selalu memeriksa titik tengah lalu membuang separuh data yang tidak relevan.",
    example: "1.024 data terurut → cukup maks 10 langkah",
    accent: "amber",
  },
  {
    id: "qc-4",
    topic: "Dasar Pemrograman",
    title: "Variabel vs Konstanta",
    keyIdea:
      "Gunakan variabel (let) untuk data yang nilainya berubah seperti skor, dan konstanta (const) untuk nilai tetap seperti batas maksimum RAM.",
    example: "const MAX_BITS = 16; let skor = 0;",
    accent: "primary",
  },
  {
    id: "qc-5",
    topic: "Arsitektur Komputer",
    title: "Siklus Fetch–Decode–Execute",
    keyIdea:
      "Setiap detik prosesor mengulang tiga tahap: ambil instruksi dari RAM, terjemahkan perintahnya, lalu eksekusi di unit aritmetika (ALU).",
    example: "RAM → Control Unit → ALU → Register",
    accent: "teal",
  },
];

export const QUICK_QUIZ: QuickQuizQuestion[] = [
  {
    id: "qq-1",
    question: "Berapa jumlah bit dalam 1 byte?",
    options: ["4 bit", "8 bit", "16 bit"],
    correctIndex: 1,
    explanation: "1 byte selalu terdiri dari 8 bit yang merepresentasikan 2⁸ = 256 kombinasi.",
  },
  {
    id: "qq-2",
    question: "Satu digit heksadesimal mewakili berapa bit biner?",
    options: ["2 bit", "4 bit", "8 bit"],
    correctIndex: 1,
    explanation: "Karena 2⁴ = 16, satu digit heksadesimal tepat mewakili 4 bit biner.",
  },
  {
    id: "qq-3",
    question: "Apa syarat utama sebelum memakai Binary Search?",
    options: ["Data harus terurut", "Data harus berupa teks", "Jumlah data ganjil"],
    correctIndex: 0,
    explanation: "Binary Search hanya dapat membuang separuh ruang pencarian jika data sudah terurut.",
  },
];
