export type ConversionMode =
  | "dec-to-bin"
  | "bin-to-dec"
  | "dec-to-hex"
  | "hex-to-dec";

export type ConversionStep = {
  stepNumber: number;
  expression: string;
  detail: string;
};

export type ConversionOutput = {
  ok: true;
  inputNormalized: string;
  result: string;
  decimalValue: number;
  binaryValue: string;
  hexValue: string;
  steps: ConversionStep[];
  summary: string;
};

export type ConversionError = {
  ok: false;
  title: string;
  whatHappened: string;
  why: string;
  nextStep: string;
};

export function runNumberConversion(
  mode: ConversionMode,
  rawInput: string
): ConversionOutput | ConversionError {
  const cleaned = rawInput.trim().toUpperCase();
  if (!cleaned) {
    return {
      ok: false,
      title: "Input masih kosong",
      whatHappened: "Belum ada nilai yang dimasukkan untuk dikonversi.",
      why: "Simulator membutuhkan angka awal sesuai basis yang dipilih.",
      nextStep: "Masukkan angka pada kolom input atau pilih salah satu contoh cepat.",
    };
  }

  if (mode === "dec-to-bin" || mode === "dec-to-hex") {
    if (!/^\d+$/.test(cleaned)) {
      return {
        ok: false,
        title: "Format desimal tidak valid",
        whatHappened: `Nilai "${cleaned}" mengandung karakter selain angka 0–9.`,
        why: "Bilangan desimal (basis 10) hanya menggunakan digit 0 sampai 9 tanpa spasi atau simbol.",
        nextStep: "Hapus huruf atau simbol, lalu masukkan bilangan bulat positif (contoh: 42).",
      };
    }
    const num = Number.parseInt(cleaned, 10);
    if (Number.isNaN(num) || num > 65535) {
      return {
        ok: false,
        title: "Nilai melebihi batas simulasi",
        whatHappened: "Angka yang dimasukkan terlalu besar untuk ditampilkan langkah demi langkah.",
        why: "Simulator edukasi membatasi nilai desimal hingga 65.535 (16-bit) agar langkah tetap ringkas.",
        nextStep: "Gunakan bilangan antara 0 sampai 65535.",
      };
    }

    const base = mode === "dec-to-bin" ? 2 : 16;
    const baseName = mode === "dec-to-bin" ? "biner (basis 2)" : "heksadesimal (basis 16)";
    const digits = "0123456789ABCDEF";
    const steps: ConversionStep[] = [];

    if (num === 0) {
      steps.push({
        stepNumber: 1,
        expression: `0 ÷ ${base} = 0 sisa 0`,
        detail: "Nilai nol pada basis 10 tetap bernilai 0 pada semua basis bilangan.",
      });
    } else {
      let current = num;
      let idx = 1;
      while (current > 0) {
        const quotient = Math.floor(current / base);
        const remainder = current % base;
        const symbol = digits[remainder];
        steps.push({
          stepNumber: idx,
          expression: `${current} ÷ ${base} = ${quotient} sisa ${remainder}${
            base === 16 && remainder >= 10 ? ` (${symbol})` : ""
          }`,
          detail: `Catat digit sisa ${symbol}, lalu lanjutkan membagi hasil bagi ${quotient}.`,
        });
        current = quotient;
        idx += 1;
      }
    }

    const binaryValue = num.toString(2);
    const hexValue = num.toString(16).toUpperCase();
    const result = mode === "dec-to-bin" ? binaryValue : hexValue;

    return {
      ok: true,
      inputNormalized: String(num),
      result,
      decimalValue: num,
      binaryValue,
      hexValue,
      steps,
      summary: `Dengan membaca seluruh sisa pembagian dari bawah ke atas, desimal ${num} setara dengan ${result} dalam ${baseName}.`,
    };
  }

  if (mode === "bin-to-dec") {
    if (!/^[01]+$/.test(cleaned)) {
      return {
        ok: false,
        title: "Bukan bilangan biner",
        whatHappened: `Nilai "${cleaned}" memiliki digit selain 0 dan 1.`,
        why: "Sistem bilangan biner (basis 2) hanya mengenal bit 0 dan 1.",
        nextStep: "Gunakan kombinasi angka 0 dan 1 saja, misalnya 101101.",
      };
    }
    if (cleaned.length > 16) {
      return {
        ok: false,
        title: "Panjang bit melebihi 16-bit",
        whatHappened: "Input biner lebih dari 16 bit.",
        why: "Simulator dibatasi hingga 16-bit agar setiap bobot pangkat dua tetap mudah dibaca.",
        nextStep: "Masukkan maksimal 16 digit biner.",
      };
    }

    const steps: ConversionStep[] = [];
    let total = 0;
    const len = cleaned.length;
    for (let i = 0; i < len; i += 1) {
      const bit = Number(cleaned[i]);
      const power = len - 1 - i;
      const contribution = bit * 2 ** power;
      total += contribution;
      steps.push({
        stepNumber: i + 1,
        expression: `${bit} × 2^${power} = ${contribution}`,
        detail:
          bit === 1
            ? `Bit ke-${power} bernilai 1, tambahkan ${contribution} ke total (${total}).`
            : `Bit ke-${power} bernilai 0, tidak menambah total (${total}).`,
      });
    }

    return {
      ok: true,
      inputNormalized: cleaned,
      result: String(total),
      decimalValue: total,
      binaryValue: cleaned,
      hexValue: total.toString(16).toUpperCase(),
      steps,
      summary: `Jumlahkan seluruh hasil perkalian bit dengan pangkat dua untuk mendapatkan nilai desimal ${total}.`,
    };
  }

  // hex-to-dec
  if (!/^[0-9A-F]+$/.test(cleaned)) {
    return {
      ok: false,
      title: "Format heksadesimal tidak valid",
      whatHappened: `Nilai "${cleaned}" mengandung karakter di luar 0–9 dan A–F.`,
      why: "Bilangan heksadesimal (basis 16) hanya menggunakan digit 0–9 dan huruf A–F (mewakili 10–15).",
      nextStep: "Masukkan karakter 0–9 atau A–F saja, misalnya 2F atau 1A4.",
    };
  }
  if (cleaned.length > 4) {
    return {
      ok: false,
      title: "Maksimal 4 digit heksadesimal",
      whatHappened: "Input heksadesimal lebih dari 4 digit (16-bit).",
      why: "Batas 4 digit (maksimum FFFF = 65.535) menjaga tampilan langkah tetap nyaman di layar mobile.",
      nextStep: "Gunakan hingga 4 digit heksadesimal (contoh: 1F4).",
    };
  }

  const digits = "0123456789ABCDEF";
  const steps: ConversionStep[] = [];
  let total = 0;
  const len = cleaned.length;
  for (let i = 0; i < len; i += 1) {
    const ch = cleaned[i];
    const val = digits.indexOf(ch);
    const power = len - 1 - i;
    const contribution = val * 16 ** power;
    total += contribution;
    steps.push({
      stepNumber: i + 1,
      expression: `${ch} (${val}) × 16^${power} = ${contribution}`,
      detail: `Digit ${ch} bernilai ${val} pada posisi 16^${power}, total sementara ${total}.`,
    });
  }

  return {
    ok: true,
    inputNormalized: cleaned,
    result: String(total),
    decimalValue: total,
    binaryValue: total.toString(2),
    hexValue: cleaned,
    steps,
    summary: `Total penjumlahan setiap digit heksadesimal dikali pangkat 16 menghasilkan desimal ${total}.`,
  };
}

export type MemoryBlock = {
  id: string;
  label: string;
  startAddress: string;
  endAddress: string;
  sizeKB: number;
  status: "allocated" | "free";
  color: "primary" | "teal" | "amber" | "free";
};

export type MemorySimOutput = {
  ok: true;
  totalRamKB: number;
  usedKB: number;
  freeKB: number;
  utilizationPercent: number;
  blocks: MemoryBlock[];
  steps: string[];
  explanation: string;
};

export type MemorySimError = {
  ok: false;
  title: string;
  whatHappened: string;
  why: string;
  nextStep: string;
};

export function runMemorySimulation(
  totalRamKB: number,
  blockSizeKB: number,
  processSizeKB: number,
  processName: string
): MemorySimOutput | MemorySimError {
  const cleanName = processName.trim() || "Proses A";

  if (!Number.isFinite(totalRamKB) || totalRamKB < 64 || totalRamKB > 1024) {
    return {
      ok: false,
      title: "Total RAM di luar rentang",
      whatHappened: "Kapasitas RAM simulasi harus antara 64 KB dan 1024 KB.",
      why: "Model edukasi ini menggunakan RAM kecil agar setiap blok alamat memori dapat divisualisasikan jelas.",
      nextStep: "Pilih kapasitas RAM seperti 128 KB, 256 KB, atau 512 KB.",
    };
  }
  if (!Number.isFinite(blockSizeKB) || blockSizeKB < 16 || blockSizeKB > totalRamKB) {
    return {
      ok: false,
      title: "Ukuran blok tidak sesuai",
      whatHappened: "Ukuran per blok memori harus minimal 16 KB dan tidak melebihi total RAM.",
      why: "Setiap blok mewakili satu partisi alamat tetap (fixed-size frame).",
      nextStep: "Atur ukuran blok ke 32 KB atau 64 KB.",
    };
  }
  if (!Number.isFinite(processSizeKB) || processSizeKB <= 0) {
    return {
      ok: false,
      title: "Ukuran proses harus lebih dari 0 KB",
      whatHappened: "Proses tidak dapat dialokasikan dengan ukuran 0 KB atau negatif.",
      why: "Setiap program membutuhkan minimal 1 KB ruang memori.",
      nextStep: "Masukkan ukuran proses positif, misalnya 96 KB.",
    };
  }

  const osReservedKB = blockSizeKB;
  const availableForProcess = totalRamKB - osReservedKB;

  if (processSizeKB > availableForProcess) {
    return {
      ok: false,
      title: "Memori tidak mencukupi",
      whatHappened: `${cleanName} membutuhkan ${processSizeKB} KB, sedangkan ruang bebas tersisa ${availableForProcess} KB.`,
      why: `Sebanyak ${osReservedKB} KB sudah digunakan oleh Kernel OS pada blok alamat awal (0x0000).`,
      nextStep: "Perkecil ukuran proses atau perbesar total RAM simulasi.",
    };
  }

  const totalBlocks = Math.floor(totalRamKB / blockSizeKB);
  const processBlocks = Math.ceil(processSizeKB / blockSizeKB);
  const internalFragmentation = processBlocks * blockSizeKB - processSizeKB;
  const blocks: MemoryBlock[] = [];

  for (let i = 0; i < totalBlocks; i += 1) {
    const startByte = i * blockSizeKB * 1024;
    const endByte = (i + 1) * blockSizeKB * 1024 - 1;
    const startAddress = `0x${startByte.toString(16).toUpperCase().padStart(5, "0")}`;
    const endAddress = `0x${endByte.toString(16).toUpperCase().padStart(5, "0")}`;

    if (i === 0) {
      blocks.push({
        id: `blk-${i}`,
        label: "Sistem Operasi",
        startAddress,
        endAddress,
        sizeKB: blockSizeKB,
        status: "allocated",
        color: "amber",
      });
    } else if (i <= processBlocks) {
      blocks.push({
        id: `blk-${i}`,
        label: `${cleanName} (Blok ${i})`,
        startAddress,
        endAddress,
        sizeKB: blockSizeKB,
        status: "allocated",
        color: "primary",
      });
    } else {
      blocks.push({
        id: `blk-${i}`,
        label: "Ruang Kosong",
        startAddress,
        endAddress,
        sizeKB: blockSizeKB,
        status: "free",
        color: "free",
      });
    }
  }

  const usedKB = (1 + processBlocks) * blockSizeKB;
  const freeKB = Math.max(0, totalBlocks * blockSizeKB - usedKB);
  const utilizationPercent = Math.round((usedKB / (totalBlocks * blockSizeKB)) * 100);

  return {
    ok: true,
    totalRamKB: totalBlocks * blockSizeKB,
    usedKB,
    freeKB,
    utilizationPercent,
    blocks,
    steps: [
      `RAM ${totalBlocks * blockSizeKB} KB dibagi menjadi ${totalBlocks} blok berukuran ${blockSizeKB} KB.`,
      `Blok pertama (0x00000) dialokasikan untuk Sistem Operasi (${blockSizeKB} KB).`,
      `${cleanName} (${processSizeKB} KB) menempati ${processBlocks} blok berurutan mulai dari ${blocks[1]?.startAddress ?? "0x00000"}.`,
      internalFragmentation > 0
        ? `Terdapat sisa ruang internal (internal fragmentation) sebesar ${internalFragmentation} KB di blok terakhir proses.`
        : `Ukuran proses pas dengan kelipatan blok, sehingga tidak ada fragmentasi internal.`,
    ],
    explanation: `Pada model alokasi blok tetap (fixed-partition), ${cleanName} menggunakan ${processBlocks} blok (${
      processBlocks * blockSizeKB
    } KB) dan menyisakan ${freeKB} KB memori kosong untuk proses berikutnya.`,
  };
}
