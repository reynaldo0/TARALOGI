import type { FaqCategory, FaqItem } from "@/types";

export const FAQ_CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: "informasi-umum", label: "Informasi Umum" },
  { id: "materi-pembelajaran", label: "Materi Pembelajaran" },
  { id: "simulator-interaktif", label: "Simulator Interaktif" },
  { id: "visualisasi-ar", label: "Visualisasi AR" },
  { id: "quick-learning", label: "Quick Learning" },
  { id: "problem-solving", label: "Problem Solving" },
];

export const FAQS: FaqItem[] = [
  // 1. Informasi Umum
  {
    id: "faq-1",
    category: "informasi-umum",
    categoryLabel: "Informasi Umum",
    question: "Apa itu Taralogi dan untuk siapa aplikasi ini dibuat?",
    answer:
      "Taralogi adalah platform pembelajaran interaktif bagi mahasiswa Ilmu Komputer tahun pertama Universitas Negeri Jakarta. Aplikasi ini menyajikan materi ringkas, simulator interaktif, visualisasi 3D, tantangan pemecahan masalah, dan Quick Learning.",
  },
  {
    id: "faq-2",
    category: "informasi-umum",
    categoryLabel: "Informasi Umum",
    question: "Apakah progres belajar saya tersimpan otomatis?",
    answer:
      "Ya. Setiap materi yang selesai, hasil simulasi, skor challenge, dan sesi Quick Learning langsung tersimpan otomatis di perangkatmu sehingga kamu bisa melanjutkan belajar kapan saja.",
  },
  // 2. Materi Pembelajaran
  {
    id: "faq-3",
    category: "materi-pembelajaran",
    categoryLabel: "Materi Pembelajaran",
    question: "Topik apa saja yang tersedia di Katalog Materi?",
    answer:
      "Tersedia empat kategori inti: Dasar Pemrograman, Algoritma & Logika, Sistem Bilangan, dan Pengalamatan Memori. Setiap materi dilengkapi tujuan belajar, contoh kode, ringkasan, dan tautan praktik langsung.",
    relatedHref: "/learn",
    relatedLabel: "Buka Katalog Materi",
  },
  {
    id: "faq-4",
    category: "materi-pembelajaran",
    categoryLabel: "Materi Pembelajaran",
    question: "Bagaimana cara menandai materi sudah selesai?",
    answer:
      "Buka halaman detail materi lalu tekan tombol 'Tandai Selesai' di bagian bawah. Poin dan persentase progres akan langsung tersimpan dan tampil di Beranda serta Profil.",
  },
  // 3. Simulator Interaktif
  {
    id: "faq-5",
    category: "simulator-interaktif",
    categoryLabel: "Simulator Interaktif",
    question: "Konversi bilangan apa saja yang didukung Simulator?",
    answer:
      "Simulator Konversi Bilangan mendukung Desimal ke Biner, Biner ke Desimal, Desimal ke Heksadesimal, dan Heksadesimal ke Desimal lengkap dengan langkah perhitungan serta riwayat lokal.",
    relatedHref: "/simulator/number-conversion",
    relatedLabel: "Buka Simulator Konversi",
  },
  {
    id: "faq-6",
    category: "simulator-interaktif",
    categoryLabel: "Simulator Interaktif",
    question: "Apakah Simulator RAM meniru sistem operasi nyata sepenuhnya?",
    answer:
      "Simulator RAM menggunakan model edukasi partisi blok tetap (fixed-partition) agar mahasiswa mudah melihat alamat heksadesimal, blok terpakai, dan fragmentasi internal. Ini adalah model penyederhanaan untuk pembelajaran.",
    relatedHref: "/simulator/memory",
    relatedLabel: "Buka Simulator RAM",
  },
  // 4. Visualisasi AR
  {
    id: "faq-7",
    category: "visualisasi-ar",
    categoryLabel: "Visualisasi AR",
    question: "Bagaimana jika kamera perangkat saya tidak tersedia atau ditolak?",
    answer:
      "Kamu tetap bisa memakai Mode Visualisasi 3D Interaktif kapan saja tanpa izin kamera. Kamera hanya diminta saat kamu menekan tombol aktivasi kamera secara sadar, dan bila tidak tersedia akan otomatis tetap di mode 3D interaktif.",
    relatedHref: "/ar",
    relatedLabel: "Buka Visualisasi 3D",
  },
  {
    id: "faq-8",
    category: "visualisasi-ar",
    categoryLabel: "Visualisasi AR",
    question: "Objek apa saja yang bisa diamati di Visualisasi 3D?",
    answer:
      "Tersedia tiga model interaktif: Arsitektur CPU & Bus, Susunan Blok Memori RAM, serta Struktur Data Binary Search Tree yang bisa diputar, diperbesar, dan diinspeksi bagiannya.",
  },
  // 5. Quick Learning
  {
    id: "faq-9",
    category: "quick-learning",
    categoryLabel: "Quick Learning",
    question: "Bagaimana cara memakai mode Quick Learning dengan satu tangan?",
    answer:
      "Geser kartu ke kanan untuk lanjut ke konsep berikutnya atau geser ke kiri untuk meninjau ulang kartu sebelumnya. Jika tidak nyaman menggeser, tersedia tombol Sebelumnya dan Lanjut yang selalu aktif di bawah kartu.",
    relatedHref: "/quick-learn",
    relatedLabel: "Mulai Quick Learning",
  },
  {
    id: "faq-10",
    category: "quick-learning",
    categoryLabel: "Quick Learning",
    question: "Berapa lama satu sesi Quick Learning berlangsung?",
    answer:
      "Satu sesi dirancang singkat sekitar 2–3 menit berisi 5 kartu konsep inti diikuti 3 pertanyaan mini quiz sebagai rekap.",
  },
  // 6. Problem Solving Challenge
  {
    id: "faq-11",
    category: "problem-solving",
    categoryLabel: "Problem Solving",
    question: "Apakah saya mendapat penjelasan jika jawaban Challenge salah?",
    answer:
      "Ya. Setiap kali kamu mengirim jawaban, sistem langsung menampilkan status benar/salah, pembahasan langkah yang jelas, serta opsi mencoba ulang atau lanjut ke soal berikutnya.",
    relatedHref: "/challenge",
    relatedLabel: "Lihat Daftar Challenge",
  },
  {
    id: "faq-12",
    category: "problem-solving",
    categoryLabel: "Problem Solving",
    question: "Apakah poin Challenge tetap tersimpan jika browser di-refresh?",
    answer:
      "Ya, hasil dan poin setiap Challenge tersimpan pada Local Storage khusus akun lokal yang sedang aktif dan langsung muncul kembali setelah halaman dimuat ulang.",
  },
];
