import type { Lesson, TopicCategory } from "@/types";

export const TOPIC_CATEGORIES: {
  id: TopicCategory;
  label: string;
  shortLabel: string;
  description: string;
  accent: "primary" | "teal" | "amber" | "indigo";
}[] = [
  {
    id: "programming",
    label: "Dasar Pemrograman",
    shortLabel: "Pemrograman",
    description: "Variabel, tipe data, percabangan, dan perulangan.",
    accent: "primary",
  },
  {
    id: "algorithms",
    label: "Algoritma & Logika",
    shortLabel: "Algoritma",
    description: "Flowchart, kompleksitas dasar, dan pola pemecahan masalah.",
    accent: "teal",
  },
  {
    id: "number-systems",
    label: "Sistem Bilangan",
    shortLabel: "Bilangan",
    description: "Desimal, biner, heksadesimal, dan representasi bit.",
    accent: "amber",
  },
  {
    id: "memory-addressing",
    label: "Pengalamatan Memori",
    shortLabel: "Memori",
    description: "Cara RAM menyimpan data, blok alamat, dan alokasi proses.",
    accent: "indigo",
  },
];

export const LESSONS: Lesson[] = [
  {
    slug: "dasar-variabel-tipe-data",
    category: "programming",
    categoryLabel: "Dasar Pemrograman",
    title: "Variabel & Tipe Data Dasar",
    subtitle: "Memahami bagaimana program menyimpan dan memberi nama pada nilai.",
    durationMinutes: 5,
    difficulty: "Pemula",
    points: 50,
    objective:
      "Kamu akan mampu membedakan tipe data angka, teks, dan boolean serta memilih nama variabel yang bersih.",
    sections: [
      {
        heading: "Apa itu variabel?",
        body: "Bayangkan variabel seperti kotak penyimpanan berlabel di dalam memori komputer. Labelnya memudahkan kita memanggil atau mengubah isi kotak kapan saja dibutuhkan.",
        code: `let namaMahasiswa = "Nadia";\nlet semester = 1;\nlet aktifBelajar = true;`,
      },
      {
        heading: "Empat tipe data yang paling sering dipakai",
        body: "Di tahun pertama Ilmu Komputer, hampir semua program dasar dibangun dari kombinasi Number (angka), String (teks), Boolean (benar/salah), dan Array (daftar nilai).",
        callout:
          "Tips: Pilih nama variabel yang menjelaskan maksudnya, misalnya jumlahSks daripada x1.",
      },
      {
        heading: "Mengapa tipe data penting?",
        body: "Komputer memperlakukan teks \"10\" berbeda dengan angka 10. Menjumlahkan teks menghasilkan gabungan kata, sedangkan menjumlahkan angka menghasilkan operasi matematika.",
      },
    ],
    summary: [
      "Variabel menyimpan nilai sementara di memori dengan nama yang mudah dibaca.",
      "Tipe data menentukan operasi apa yang valid dilakukan pada suatu nilai.",
      "Penamaan yang konsisten mengurangi bug sejak baris kode pertama.",
    ],
    relatedPractice: {
      label: "Coba Tantangan Pemrograman",
      href: "/challenge/ch-prog-1",
      type: "challenge",
    },
  },
  {
    slug: "percabangan-dan-perulangan",
    category: "programming",
    categoryLabel: "Dasar Pemrograman",
    title: "Percabangan & Perulangan",
    subtitle: "Mengatur keputusan dan mengulang instruksi secara efisien.",
    durationMinutes: 6,
    difficulty: "Pemula",
    points: 60,
    objective:
      "Kamu akan memahami cara kerja if-else untuk pengambilan keputusan dan loop for untuk pengulangan terukur.",
    sections: [
      {
        heading: "Percabangan if-else",
        body: "Program tidak selalu berjalan lurus dari atas ke bawah. Dengan if-else, program dapat memilih jalur berbeda berdasarkan kondisi tertentu.",
        code: `if (nilai >= 75) {\n  status = "Lulus";\n} else {\n  status = "Perlu Latihan";\n}`,
      },
      {
        heading: "Perulangan for",
        body: "Saat perlu mencetak 100 nomor urut, menulis instruksi satu per satu tidak efisien. Perulangan menjalankan blok kode yang sama selama kondisi berhenti belum tercapai.",
        code: `for (let i = 1; i <= 5; i++) {\n  console.log("Langkah ke-" + i);\n}`,
      },
    ],
    summary: [
      "Percabangan mengarahkan alur program berdasarkan kondisi boolean.",
      "Perulangan mencegah duplikasi kode saat mengolah data berulang.",
      "Selalu pastikan kondisi berhenti loop dapat tercapai agar tidak terjadi infinite loop.",
    ],
    relatedPractice: {
      label: "Latihan Challenge Logika",
      href: "/challenge/ch-logic-1",
      type: "challenge",
    },
  },
  {
    slug: "alur-algoritma-flowchart",
    category: "algorithms",
    categoryLabel: "Algoritma & Logika",
    title: "Alur Algoritma & Flowchart",
    subtitle: "Menyusun langkah sistematis sebelum menulis kode.",
    durationMinutes: 5,
    difficulty: "Pemula",
    points: 50,
    objective:
      "Kamu dapat merancang langkah pemecahan masalah yang runtut menggunakan urutan, keputusan, dan pengulangan.",
    sections: [
      {
        heading: "Algoritma bukan bahasa pemrograman",
        body: "Algoritma adalah resep langkah demi langkah untuk menyelesaikan masalah. Resep yang jelas bisa diterjemahkan ke Python, Java, C++, maupun JavaScript.",
      },
      {
        heading: "Tiga struktur dasar flowchart",
        body: "Setiap algoritma pada dasarnya tersusun dari tiga blok: Sekuensial (berurutan), Seleksi (simbol belah ketupat untuk keputusan), dan Iterasi (panah kembali untuk perulangan).",
        callout:
          "Biasakan menulis langkah besar di kertas atau pseudocode sebelum membuka editor kode.",
      },
    ],
    summary: [
      "Algoritma harus memiliki input jelas, langkah terhingga, dan output pasti.",
      "Flowchart membantu memvisualisasikan alur sebelum implementasi.",
      "Memecah masalah besar menjadi sub-masalah kecil menekan beban kognitif.",
    ],
    relatedPractice: {
      label: "Buka Challenge Algoritma",
      href: "/challenge/ch-algo-1",
      type: "challenge",
    },
  },
  {
    slug: "pencarian-linear-dan-biner",
    category: "algorithms",
    categoryLabel: "Algoritma & Logika",
    title: "Linear Search vs Binary Search",
    subtitle: "Membandingkan dua strategi mencari data dalam daftar.",
    durationMinutes: 7,
    difficulty: "Menengah",
    points: 70,
    objective:
      "Kamu memahami kapan memakai pencarian berurutan dan mengapa pencarian biner jauh lebih cepat pada data terurut.",
    sections: [
      {
        heading: "Linear Search: cek satu per satu",
        body: "Cocok untuk daftar kecil atau data yang belum diurutkan. Pada kasus terburuk, kamu memeriksa seluruh elemen dari awal hingga akhir.",
      },
      {
        heading: "Binary Search: belah dua setiap langkah",
        body: "Jika data sudah terurut, cukup periksa elemen tengah. Bila target lebih kecil, buang seluruh sisi kanan. Dalam 1.000 data, kamu hanya perlu maksimal 10 langkah!",
        code: `// Syarat utama: array sudah terurut naik\nmid = Math.floor((low + high) / 2);`,
      },
    ],
    summary: [
      "Linear Search fleksibel namun melambat seiring bertambahnya data (O(n)).",
      "Binary Search sangat cepat (O(log n)) tetapi mewajibkan data terurut.",
    ],
    relatedPractice: {
      label: "Uji di Challenge Algoritma",
      href: "/challenge/ch-algo-2",
      type: "challenge",
    },
  },
  {
    slug: "sistem-bilangan-biner",
    category: "number-systems",
    categoryLabel: "Sistem Bilangan",
    title: "Sistem Bilangan Biner",
    subtitle: "Mengapa komputer hanya mengenal angka 0 dan 1.",
    durationMinutes: 5,
    difficulty: "Pemula",
    points: 50,
    objective:
      "Kamu mampu mengonversi bilangan desimal ke biner dan sebaliknya dengan metode pembagian berulang dan bobot pangkat dua.",
    sections: [
      {
        heading: "Bahasa asli perangkat keras",
        body: "Di dalam prosesor, jutaan transistor bekerja seperti sakelar: mati (0) atau menyala (1). Kombinasi digit 0 dan 1 disebut bit.",
      },
      {
        heading: "Bobot pangkat dua",
        body: "Setiap posisi bit dari kanan ke kiri memiliki bobot 1, 2, 4, 8, 16, dan seterusnya. Jadi biner 1010 berarti (1×8) + (0×4) + (1×2) + (0×1) = 10.",
        code: `Desimal 13 -> Biner\n13 ÷ 2 = 6 sisa 1\n 6 ÷ 2 = 3 sisa 0\n 3 ÷ 2 = 1 sisa 1\n 1 ÷ 2 = 0 sisa 1\nBaca dari bawah: 1101`,
      },
    ],
    summary: [
      "Biner menggunakan basis 2 (digit 0 dan 1).",
      "Desimal ke biner dilakukan dengan membagi 2 berulang dan membaca sisa dari bawah.",
      "Biner ke desimal menjumlahkan setiap bit 1 dikali pangkat dua posisinya.",
    ],
    relatedPractice: {
      label: "Praktik di Simulator Konversi",
      href: "/simulator/number-conversion",
      type: "simulator",
    },
  },
  {
    slug: "bilangan-heksadesimal",
    category: "number-systems",
    categoryLabel: "Sistem Bilangan",
    title: "Mengenal Heksadesimal (Basis 16)",
    subtitle: "Cara ringkas membaca bit panjang dan alamat memori.",
    durationMinutes: 6,
    difficulty: "Menengah",
    points: 60,
    objective:
      "Kamu memahami simbol A–F pada heksadesimal dan hubungannya dengan pengelompokan 4 bit biner.",
    sections: [
      {
        heading: "Mengapa butuh basis 16?",
        body: "Menulis 32 bit biner rentan salah baca. Satu digit heksadesimal mewakili tepat 4 bit biner, sehingga 11111111 cukup ditulis FF.",
      },
      {
        heading: "Simbol A sampai F",
        body: "Setelah angka 9, heksadesimal memakai huruf A (10), B (11), C (12), D (13), E (14), dan F (15). Kamu sering menjumpainya pada kode warna CSS dan alamat memori RAM.",
        code: `0x2F = (2 × 16¹) + (15 × 16⁰) = 32 + 15 = 47`,
      },
    ],
    summary: [
      "Heksadesimal menggunakan 16 simbol: 0–9 dan A–F.",
      "Satu digit hex sama dengan 4 bit biner (1 nibble).",
      "Prefiks 0x sering digunakan untuk menandai bilangan heksadesimal.",
    ],
    relatedPractice: {
      label: "Coba Konversi di Simulator",
      href: "/simulator/number-conversion",
      type: "simulator",
    },
  },
  {
    slug: "pengalamatan-memori-ram",
    category: "memory-addressing",
    categoryLabel: "Pengalamatan Memori",
    title: "Cara Kerja Alamat Memori RAM",
    subtitle: "Melihat bagaimana data dan program ditempatkan di blok RAM.",
    durationMinutes: 6,
    difficulty: "Pemula",
    points: 60,
    objective:
      "Kamu memahami konsep alamat memori heksadesimal, blok alokasi, dan ruang kosong pada RAM.",
    sections: [
      {
        heading: "RAM seperti deretan loker bernomor",
        body: "Setiap sel memori memiliki alamat unik (biasanya ditulis dalam heksadesimal seperti 0x00000). CPU mengakses data secara acak dengan cepat karena langsung menuju nomor alamatnya.",
      },
      {
        heading: "Alokasi blok tetap & fragmentasi",
        body: "Pada model edukasi blok tetap, RAM dibagi menjadi beberapa frame berukuran sama. Jika proses berukuran 80 KB masuk ke blok 64 KB, ia membutuhkan 2 blok (128 KB) dan menyisakan 48 KB ruang internal.",
        callout:
          "Coba langsung di Simulator Memori untuk melihat alamat awal dan akhir setiap blok!",
      },
    ],
    summary: [
      "Setiap lokasi RAM punya alamat unik dalam notasi heksadesimal.",
      "Sistem operasi umumnya menempati area awal memori.",
      "Pengukuran kebutuhan memori mencegah kekurangan ruang (out of memory).",
    ],
    relatedPractice: {
      label: "Buka Simulator Memori RAM",
      href: "/simulator/memory",
      type: "simulator",
    },
  },
  {
    slug: "arsitektur-cpu-dan-memori",
    category: "memory-addressing",
    categoryLabel: "Pengalamatan Memori",
    title: "Interaksi CPU, Bus, dan RAM",
    subtitle: "Bagaimana instruksi diambil, diproses, lalu disimpan kembali.",
    durationMinutes: 6,
    difficulty: "Menengah",
    points: 60,
    objective:
      "Kamu memahami jalur komunikasi antara CPU, Cache, dan RAM melalui Address Bus dan Data Bus.",
    sections: [
      {
        heading: "Siklus Fetch–Decode–Execute",
        body: "CPU mengambil instruksi dari RAM (Fetch), menerjemahkan maksudnya (Decode), lalu menjalankannya di ALU (Execute).",
      },
      {
        heading: "Peran Address Bus & Data Bus",
        body: "Address Bus membawa nomor alamat yang dicari CPU, sedangkan Data Bus membawa isi datanya bolak-balik antara RAM dan prosesor.",
      },
    ],
    summary: [
      "CPU dan RAM terhubung lewat jalur bus alamat, data, dan kontrol.",
      "Cache berfungsi sebagai penyangga super cepat di dekat inti CPU.",
    ],
    relatedPractice: {
      label: "Lihat Visualisasi 3D Arsitektur",
      href: "/ar",
      type: "ar",
    },
  },
];

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}

export function getLessonsByCategory(category: TopicCategory): Lesson[] {
  return LESSONS.filter((l) => l.category === category);
}
