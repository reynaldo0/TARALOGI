import type { HelpTopic } from "@/types";

export const HELP_TOPICS: HelpTopic[] = [
  {
    id: "help-mulai",
    title: "Memulai Belajar di Taralogi",
    summary: "Panduan singkat memilih materi pertama dan memantau progres harian.",
    category: "mulai",
    steps: [
      "Buka Beranda untuk melihat ringkasan progres dan tombol Lanjutkan Belajar.",
      "Masuk ke tab Belajar untuk menelusuri 4 kategori dasar Ilmu Komputer.",
      "Tekan 'Tandai Selesai' di akhir materi untuk menyimpan poin dan memperbarui progres.",
    ],
    href: "/learn",
    actionLabel: "Buka Katalog Materi",
  },
  {
    id: "help-navigasi",
    title: "Navigasi Satu Tangan & Mode Fokus",
    summary: "Memahami menu bawah melayang dan tombol kembali di halaman praktik.",
    category: "navigasi",
    steps: [
      "Gunakan 5 menu melayang di bawah layar: Beranda, Belajar, Praktik, Kilat, dan Profil.",
      "Saat masuk ke Simulator, Visualisasi 3D, Challenge, atau Quick Learning, menu bawah disembunyikan agar fokus terjaga.",
      "Gunakan tombol panah kembali di pojok kiri atas untuk keluar dengan aman.",
    ],
  },
  {
    id: "help-simulator",
    title: "Cara Menggunakan Simulator Interaktif",
    summary: "Langkah menjalankan konversi bilangan dan alokasi blok RAM.",
    category: "fitur",
    steps: [
      "Pilih Simulator Konversi Bilangan atau Simulator Memori RAM dari tab Praktik.",
      "Masukkan angka sesuai petunjuk atau pilih tombol contoh cepat.",
      "Tekan 'Jalankan Simulasi' untuk melihat hasil, penjelasan langkah demi langkah, dan riwayat lokal.",
    ],
    href: "/simulator",
    actionLabel: "Buka Hub Simulator",
  },
  {
    id: "help-ar",
    title: "Visualisasi 3D & Izin Kamera",
    summary: "Cara memutar model 3D arsitektur komputer serta menangani kamera.",
    category: "fitur",
    steps: [
      "Mode Visualisasi 3D langsung aktif tanpa perlu izin kamera.",
      "Geser layar atau pakai tombol Putar, Perbesar, Perkecil, dan Reset untuk mengamati komponen.",
      "Jika ingin mencoba latar kamera, tekan tombol 'Aktifkan Latar Kamera'. Bila ditolak, kamu tetap bisa melanjutkan di Visualisasi 3D Interaktif.",
    ],
    href: "/ar",
    actionLabel: "Buka Visualisasi 3D",
  },
  {
    id: "help-quick",
    title: "Tips Sesi Quick Learning 2–3 Menit",
    summary: "Belajar cepat dengan kartu swipe dan mini quiz.",
    category: "fitur",
    steps: [
      "Geser kartu ke kanan untuk lanjut atau ke kiri untuk meninjau ulang.",
      "Kamu juga dapat menekan tombol Sebelumnya / Lanjut di bawah kartu.",
      "Selesaikan 3 soal mini quiz di akhir sesi untuk menambah poin progres.",
    ],
    href: "/quick-learn",
    actionLabel: "Coba Quick Learning",
  },
  {
    id: "help-challenge",
    title: "Menyelesaikan Problem Solving Challenge",
    summary: "Pilih tingkat kesulitan, gunakan petunjuk, dan pelajari pembahasan.",
    category: "fitur",
    steps: [
      "Pilih kategori (Logika, Algoritma, Pemrograman, Sistem Bilangan) dan tingkat kesulitan.",
      "Jika ragu, buka tombol Petunjuk sebelum mengirim jawaban.",
      "Pelajari pembahasan setelah mengirim jawaban lalu lanjut ke soal berikutnya.",
    ],
    href: "/challenge",
    actionLabel: "Buka Challenge",
  },
];
