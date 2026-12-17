export type ChatbotRule = {
  id: string;
  category:
    | "learning-assistance"
    | "feature-guidance"
    | "problem-solving"
    | "recommendation"
    | "general";
  keywords: string[];
  response: string;
  recommendation?: {
    label: string;
    href: string;
  };
};

export const CHATBOT_QUICK_PROMPTS: string[] = [
  "Jelaskan konversi desimal ke biner",
  "Cara pakai Simulator RAM",
  "Rekomendasi belajar untuk pemula",
  "Kamera AR tidak bisa dibuka",
  "Tips mengerjakan Challenge",
];

export const CHATBOT_RULES: ChatbotRule[] = [
  {
    id: "rule-biner",
    category: "learning-assistance",
    keywords: ["biner", "desimal", "konversi", "basis 2", "bit"],
    response:
      "Untuk mengubah desimal ke biner, bagi bilangan desimal dengan 2 secara berulang dan catat sisa baginya (0 atau 1). Setelah hasil bagi 0, baca sisa dari bawah ke atas. Contoh: 13 → 1101₂. Kamu bisa melihat langkah lengkapnya secara otomatis di Simulator Konversi!",
    recommendation: {
      label: "Buka Simulator Konversi",
      href: "/simulator/number-conversion",
    },
  },
  {
    id: "rule-hex",
    category: "learning-assistance",
    keywords: ["heksa", "hex", "basis 16", "0x", "ff"],
    response:
      "Heksadesimal menggunakan 16 simbol: 0–9 dan A–F (A=10 hingga F=15). Setiap 1 digit heksadesimal mewakili 4 bit biner, sehingga sangat praktis untuk menyingkat alamat memori RAM.",
    recommendation: {
      label: "Pelajari Materi Heksadesimal",
      href: "/learn/bilangan-heksadesimal",
    },
  },
  {
    id: "rule-ram",
    category: "feature-guidance",
    keywords: ["ram", "memori", "alamat", "alokasi", "blok", "fragmentasi"],
    response:
      "Di Simulator Memori RAM, tentukan kapasitas RAM, ukuran blok, dan ukuran proses dalam KB, lalu tekan 'Jalankan Simulasi'. Kamu akan langsung melihat pembagian blok alamat heksadesimal, bagian OS, ruang terpakai, dan sisa ruang kosong.",
    recommendation: {
      label: "Buka Simulator RAM",
      href: "/simulator/memory",
    },
  },
  {
    id: "rule-ar",
    category: "feature-guidance",
    keywords: ["ar", "3d", "kamera", "camera", "izin", "visualisasi"],
    response:
      "Tenang, kamu tidak wajib menyalakan kamera! Halaman Visualisasi 3D langsung aktif secara interaktif dan bisa diputar, diperbesar, serta di-reset. Izin kamera hanya diminta jika kamu memilih mengaktifkan latar kamera.",
    recommendation: {
      label: "Buka Visualisasi 3D",
      href: "/ar",
    },
  },
  {
    id: "rule-challenge",
    category: "problem-solving",
    keywords: ["challenge", "tantangan", "soal", "kuis", "quiz", "poin", "skor", "salah"],
    response:
      "Di Problem Solving Challenge, kamu bisa menyaring soal berdasarkan kategori dan tingkat kesulitan (Mudah, Menengah, Sulit). Manfaatkan tombol Petunjuk bila buntu, dan baca pembahasan setelah mengirim jawaban agar konsepnya makin kuat.",
    recommendation: {
      label: "Buka Hub Challenge",
      href: "/challenge",
    },
  },
  {
    id: "rule-quick",
    category: "feature-guidance",
    keywords: ["quick", "kilat", "swipe", "geser", "kartu", "satu tangan"],
    response:
      "Quick Learning dirancang untuk sesi singkat 2–3 menit. Geser kartu ke kanan untuk lanjut, ke kiri untuk meninjau ulang, atau gunakan tombol Sebelumnya/Lanjut di bawah kartu. Di akhir sesi ada 3 mini quiz!",
    recommendation: {
      label: "Mulai Quick Learning",
      href: "/quick-learn",
    },
  },
  {
    id: "rule-recommend",
    category: "recommendation",
    keywords: ["rekomendasi", "mulai", "pemula", "bingung", "urut", "belajar apa"],
    response:
      "Untuk pemula, alur paling nyaman adalah: (1) Baca 'Variabel & Tipe Data' atau 'Sistem Bilangan Biner', (2) Praktik langsung di Simulator Konversi, (3) Coba 1 sesi Quick Learning, lalu (4) Uji pemahaman di Challenge tingkat Mudah.",
    recommendation: {
      label: "Lihat Katalog Materi",
      href: "/learn",
    },
  },
  {
    id: "rule-algo",
    category: "learning-assistance",
    keywords: ["algoritma", "binary search", "linear", "flowchart", "kompleksitas", "loop"],
    response:
      "Algoritma adalah langkah sistematis memecahkan masalah. Misalnya, Binary Search jauh lebih cepat daripada Linear Search karena membelah ruang pencarian menjadi dua di setiap langkah—dengan syarat datanya sudah terurut.",
    recommendation: {
      label: "Baca Linear vs Binary Search",
      href: "/learn/pencarian-linear-dan-biner",
    },
  },
  {
    id: "rule-storage",
    category: "general",
    keywords: ["akun", "simpan", "local", "storage", "reset", "logout", "hilang", "data"],
    response:
      "Semua progres belajarmu tersimpan otomatis di perangkat ini. Logout tidak menghapus progresmu, dan kamu bisa mengatur ulang progres kapan saja dari halaman Profil.",
    recommendation: {
      label: "Buka Halaman Profil",
      href: "/profile",
    },
  },
  {
    id: "rule-greeting",
    category: "general",
    keywords: ["halo", "hai", "hello", "pagi", "siang", "sore", "malam", "terima kasih", "makasih"],
    response:
      "Halo! Aku Asisten Belajar Taralogi. Tanyakan topik seperti konversi biner, Simulator RAM, Visualisasi 3D, Quick Learning, atau minta rekomendasi materi!",
  },
];

export function matchChatbotRule(input: string): {
  text: string;
  recommendation?: { label: string; href: string };
} {
  const normalized = input.toLowerCase().trim();
  if (!normalized) {
    return {
      text: "Tulis pertanyaan singkatmu di kolom bawah, atau pilih salah satu topik cepat agar aku bisa langsung membantumu.",
    };
  }

  let bestMatch: ChatbotRule | null = null;
  let bestScore = 0;

  for (const rule of CHATBOT_RULES) {
    let score = 0;
    for (const kw of rule.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length >= 5 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = rule;
    }
  }

  if (bestMatch) {
    return {
      text: bestMatch.response,
      recommendation: bestMatch.recommendation,
    };
  }

  return {
    text: "Maaf, aku belum menemukan jawaban spesifik untuk pertanyaan itu. Kamu bisa cek halaman FAQ atau Pusat Bantuan, atau tanyakan tentang biner, heksadesimal, Simulator RAM, Visualisasi 3D, maupun Challenge.",
    recommendation: {
      label: "Buka Halaman FAQ",
      href: "/faq",
    },
  };
}
