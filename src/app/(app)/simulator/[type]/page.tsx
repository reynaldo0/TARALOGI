"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  CheckCircle2,
  Cpu,
  History,
  Info,
  Loader2,
  Play,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  type ConversionError,
  type ConversionMode,
  type ConversionOutput,
  type MemorySimError,
  type MemorySimOutput,
  runMemorySimulation,
  runNumberConversion,
} from "@/lib/simulator";
import { formatRelativeTime } from "@/lib/validation";
import { AppHeader } from "@/components/app-shell/AppHeader";
import { CoachMark } from "@/components/ui/CoachMark";
import { ErrorCard } from "@/components/ui/ErrorCard";

const CONVERSION_MODES: {
  id: ConversionMode;
  label: string;
  inputLabel: string;
  placeholder: string;
  examples: string[];
}[] = [
  {
    id: "dec-to-bin",
    label: "Desimal → Biner",
    inputLabel: "Bilangan Desimal (0–65535)",
    placeholder: "Contoh: 42",
    examples: ["13", "42", "255"],
  },
  {
    id: "bin-to-dec",
    label: "Biner → Desimal",
    inputLabel: "Bilangan Biner (maks 16 bit)",
    placeholder: "Contoh: 101101",
    examples: ["1101", "101010", "11111111"],
  },
  {
    id: "dec-to-hex",
    label: "Desimal → Hex",
    inputLabel: "Bilangan Desimal (0–65535)",
    placeholder: "Contoh: 255",
    examples: ["47", "255", "1024"],
  },
  {
    id: "hex-to-dec",
    label: "Hex → Desimal",
    inputLabel: "Bilangan Heksadesimal (0–9, A–F)",
    placeholder: "Contoh: 2F",
    examples: ["1A", "2F", "FF"],
  },
];

export default function SimulatorWorkspacePage() {
  const params = useParams<{ type: string }>();
  const router = useRouter();
  const {
    onboarding,
    dismissCoachMark,
    simulatorHistory,
    recordSimulatorRun,
    clearSimulatorHistory,
    showToast,
  } = useApp();

  const simType = typeof params?.type === "string" ? params.type : "";

  // Number conversion state
  const [convMode, setConvMode] = useState<ConversionMode>("dec-to-bin");
  const [convInput, setConvInput] = useState("42");
  const [convLoading, setConvLoading] = useState(false);
  const [convOutput, setConvOutput] = useState<ConversionOutput | null>(null);
  const [convError, setConvError] = useState<ConversionError | null>(null);

  // Memory simulation state
  const [totalRam, setTotalRam] = useState(256);
  const [blockSize, setBlockSize] = useState(32);
  const [processName, setProcessName] = useState("Editor Kode");
  const [processSize, setProcessSize] = useState("96");
  const [memLoading, setMemLoading] = useState(false);
  const [memOutput, setMemOutput] = useState<MemorySimOutput | null>(null);
  const [memError, setMemError] = useState<MemorySimError | null>(null);

  if (simType !== "number-conversion" && simType !== "memory") {
    return (
      <main className="flex flex-1 flex-col">
        <AppHeader title="Simulator Tidak Ditemukan" backHref="/simulator" />
        <div className="page-container pt-4">
          <div className="max-w-[560px]">
            <ErrorCard
              family="ar-simulator"
              title="Jenis simulator tidak dikenali"
              whatHappened={`Simulator "${simType}" tidak tersedia.`}
              nextStep="Pilih Simulator Konversi Bilangan atau Simulator Memori RAM dari Ruang Praktik."
              recoveryLabel="Kembali ke Ruang Praktik"
              onRecover={() => router.push("/simulator")}
            />
          </div>
        </div>
      </main>
    );
  }

  const activeConvSpec =
    CONVERSION_MODES.find((m) => m.id === convMode) ?? CONVERSION_MODES[0];

  const handleRunConversion = (e?: React.FormEvent) => {
    e?.preventDefault();
    setConvError(null);
    setConvLoading(true);

    window.setTimeout(() => {
      const res = runNumberConversion(convMode, convInput);
      setConvLoading(false);
      if (!res.ok) {
        setConvOutput(null);
        setConvError(res);
        return;
      }
      setConvOutput(res);
      recordSimulatorRun({
        type: "number-conversion",
        input: { mode: convMode, value: res.inputNormalized },
        result: `${res.inputNormalized} → ${res.result}`,
      });
      showToast("Simulasi konversi berhasil!", "+5 poin latihan ditambahkan.");
    }, 240);
  };

  const handleRunMemory = (e?: React.FormEvent) => {
    e?.preventDefault();
    setMemError(null);
    setMemLoading(true);

    window.setTimeout(() => {
      const parsedProc = Number(processSize);
      const res = runMemorySimulation(totalRam, blockSize, parsedProc, processName);
      setMemLoading(false);
      if (!res.ok) {
        setMemOutput(null);
        setMemError(res);
        return;
      }
      setMemOutput(res);
      recordSimulatorRun({
        type: "memory",
        input: {
          ram: totalRam,
          block: blockSize,
          process: processName,
          size: parsedProc,
        },
        result: `${res.usedKB}/${res.totalRamKB} KB (${res.utilizationPercent}%)`,
      });
      showToast("Alokasi RAM berhasil disimulasikan!", "+5 poin latihan ditambahkan.");
    }, 260);
  };

  const resetMemory = () => {
    setTotalRam(256);
    setBlockSize(32);
    setProcessName("Editor Kode");
    setProcessSize("96");
    setMemOutput(null);
    setMemError(null);
  };

  const filteredHistory = simulatorHistory.filter((r) => r.type === simType);

  return (
    <main className="flex flex-1 flex-col">
      <AppHeader
        title={
          simType === "number-conversion"
            ? "Simulator Konversi Bilangan"
            : "Simulator Memori RAM"
        }
        subtitle="Input → Proses → Hasil & Penjelasan"
        backHref="/simulator"
        showHelp
      />

      <div className="page-container pt-2 pb-6 space-y-5">
        {!onboarding.coachMarksDismissed.simulator && (
          <CoachMark
            title="Tips Simulator"
            body="Ubah nilai input atau pilih contoh cepat, lalu tekan 'Jalankan Simulasi' untuk melihat proses dan langkah perhitungannya."
            onDismiss={() => dismissCoachMark("simulator")}
          />
        )}

        <div className="space-y-5 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6 lg:space-y-0">
          {/* LEFT COLUMN: INPUT + HISTORY */}
          <div className="space-y-5 lg:col-span-5">
            {simType === "number-conversion" ? (
              <section className="rounded-[24px] border border-line bg-surface p-5 shadow-card">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-primary-50 px-3 py-1 text-[11px] font-bold text-primary-700">
                    1. Input Nilai
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setConvInput("");
                      setConvOutput(null);
                      setConvError(null);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-ink-500 hover:text-ink-900"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {CONVERSION_MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setConvMode(m.id);
                        setConvInput(m.examples[0]);
                        setConvOutput(null);
                        setConvError(null);
                      }}
                      className={`min-h-[44px] rounded-xl px-3 text-xs font-bold transition ${
                        convMode === m.id
                          ? "bg-primary-500 text-white shadow-sm"
                          : "border border-line bg-canvas text-ink-700"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleRunConversion} className="mt-4 space-y-4">
                  <div>
                    <label
                      htmlFor="sim-conv-input"
                      className="block text-xs font-semibold text-ink-700"
                    >
                      {activeConvSpec.inputLabel}
                    </label>
                    <input
                      id="sim-conv-input"
                      type="text"
                      inputMode={convMode === "hex-to-dec" ? "text" : "numeric"}
                      value={convInput}
                      onChange={(e) => setConvInput(e.target.value)}
                      placeholder={activeConvSpec.placeholder}
                      className="mt-1.5 h-[52px] w-full rounded-[14px] border border-line bg-canvas px-4 font-mono text-lg font-bold text-ink-900 placeholder:font-sans placeholder:text-sm placeholder:font-normal placeholder:text-ink-500 focus:border-primary-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold text-ink-500">Contoh cepat:</span>
                    {activeConvSpec.examples.map((ex) => (
                      <button
                        key={ex}
                        type="button"
                        onClick={() => setConvInput(ex)}
                        className="rounded-lg bg-surface-subtle px-2.5 py-1 font-mono text-xs font-bold text-ink-700 hover:bg-primary-50 hover:text-primary-700"
                      >
                        {ex}
                      </button>
                    ))}
                  </div>

                  <button
                    type="submit"
                    disabled={convLoading}
                    className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-primary-500 px-5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(99,91,255,0.28)] transition hover:bg-primary-600 disabled:opacity-60 active:scale-[0.98]"
                  >
                    {convLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Memproses Konversi...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" />
                        Jalankan Simulasi
                      </>
                    )}
                  </button>
                </form>
              </section>
            ) : (
              <>
                <div className="flex items-start gap-2.5 rounded-2xl border border-line bg-surface p-4">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary-500" />
                  <p className="text-xs leading-relaxed text-ink-700">
                    <span className="font-bold text-ink-900">Model Partisi Tetap:</span> RAM
                    dibagi menjadi blok berukuran seragam dengan blok awal (`0x00000`) untuk Sistem
                    Operasi.
                  </p>
                </div>

                <section className="rounded-[24px] border border-line bg-surface p-5 shadow-card">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold text-teal-500">
                      1. Parameter Memori
                    </span>
                    <button
                      type="button"
                      onClick={resetMemory}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-ink-500 hover:text-ink-900"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Reset
                    </button>
                  </div>

                  <form onSubmit={handleRunMemory} className="mt-4 space-y-4">
                    <div>
                      <span className="block text-xs font-semibold text-ink-700">
                        Total Kapasitas RAM (KB)
                      </span>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {[128, 256, 512].map((cap) => (
                          <button
                            key={cap}
                            type="button"
                            onClick={() => setTotalRam(cap)}
                            className={`min-h-[44px] rounded-xl text-xs font-bold tabular-nums transition ${
                              totalRam === cap
                                ? "bg-primary-500 text-white"
                                : "border border-line bg-canvas text-ink-700"
                            }`}
                          >
                            {cap} KB
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-ink-700">
                        Ukuran per Blok / Frame (KB)
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {[32, 64].map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => setBlockSize(sz)}
                            className={`min-h-[44px] rounded-xl text-xs font-bold tabular-nums transition ${
                              blockSize === sz
                                ? "bg-teal-500 text-white"
                                : "border border-line bg-canvas text-ink-700"
                            }`}
                          >
                            {sz} KB / blok
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="ram-proc-name"
                          className="block text-xs font-semibold text-ink-700"
                        >
                          Nama Proses
                        </label>
                        <input
                          id="ram-proc-name"
                          type="text"
                          value={processName}
                          onChange={(e) => setProcessName(e.target.value)}
                          placeholder="Contoh: Compiler"
                          className="mt-1.5 h-12 w-full rounded-[14px] border border-line bg-canvas px-3.5 text-sm text-ink-900 focus:border-primary-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="ram-proc-size"
                          className="block text-xs font-semibold text-ink-700"
                        >
                          Ukuran Proses (KB)
                        </label>
                        <input
                          id="ram-proc-size"
                          type="number"
                          min={1}
                          max={1024}
                          value={processSize}
                          onChange={(e) => setProcessSize(e.target.value)}
                          placeholder="96"
                          className="mt-1.5 h-12 w-full rounded-[14px] border border-line bg-canvas px-3.5 font-mono text-sm font-bold text-ink-900 focus:border-primary-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={memLoading}
                      className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-primary-500 px-5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(99,91,255,0.28)] transition hover:bg-primary-600 disabled:opacity-60 active:scale-[0.98]"
                    >
                      {memLoading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Mengalokasikan Blok...
                        </>
                      ) : (
                        <>
                          <Cpu className="h-4 w-4" />
                          Jalankan Simulasi RAM
                        </>
                      )}
                    </button>
                  </form>
                </section>
              </>
            )}

            {/* HISTORY */}
            <section className="rounded-[24px] border border-line bg-surface p-5 shadow-card">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <History className="h-4 w-4 text-primary-500" />
                  <h2 className="text-sm font-extrabold text-ink-900">
                    Riwayat Terbaru ({filteredHistory.length})
                  </h2>
                </div>
                {filteredHistory.length > 0 && (
                  <button
                    type="button"
                    onClick={clearSimulatorHistory}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-rose-500 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Hapus
                  </button>
                )}
              </div>

              {filteredHistory.length === 0 ? (
                <p className="mt-2.5 text-xs leading-relaxed text-ink-500">
                  Belum ada riwayat pada simulator ini. Tekan &ldquo;Jalankan Simulasi&rdquo; untuk
                  menyimpan percobaan pertamamu.
                </p>
              ) : (
                <div className="mt-3 space-y-2">
                  {filteredHistory.slice(0, 5).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-xl bg-canvas px-3.5 py-2.5 text-xs"
                    >
                      <span className="truncate font-mono font-bold text-ink-900">
                        {item.result}
                      </span>
                      <span className="ml-2 shrink-0 text-[11px] text-ink-500">
                        {formatRelativeTime(item.createdAt)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* RIGHT COLUMN: RESULT & STEPS */}
          <div className="space-y-5 lg:col-span-7">
            {simType === "number-conversion" ? (
              <>
                {convError && (
                  <ErrorCard
                    family="input-validation"
                    title={convError.title}
                    whatHappened={convError.whatHappened}
                    why={convError.why}
                    nextStep={convError.nextStep}
                    recoveryLabel={`Gunakan Contoh (${activeConvSpec.examples[0]})`}
                    onRecover={() => {
                      setConvInput(activeConvSpec.examples[0]);
                      setConvError(null);
                    }}
                  />
                )}

                {convOutput ? (
                  <section className="space-y-5">
                    <div className="rounded-[24px] border border-teal-500/30 bg-teal-50 p-5 sm:p-6">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/15 px-3 py-1 text-[11px] font-bold text-teal-500">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          2. Hasil Konversi
                        </span>
                        <span className="text-xs font-semibold text-ink-500">
                          {activeConvSpec.label}
                        </span>
                      </div>

                      <p className="mt-3.5 break-all font-mono text-3xl font-extrabold text-ink-900 tabular-nums lg:text-4xl">
                        {convOutput.result}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-ink-700 sm:text-[13px]">
                        {convOutput.summary}
                      </p>

                      <div className="mt-4 grid grid-cols-3 gap-2.5">
                        <div className="rounded-xl bg-surface p-3 text-center">
                          <p className="text-[10.5px] font-semibold text-ink-500">Desimal</p>
                          <p className="mt-0.5 truncate font-mono text-xs font-bold text-ink-900">
                            {convOutput.decimalValue}
                          </p>
                        </div>
                        <div className="rounded-xl bg-surface p-3 text-center">
                          <p className="text-[10.5px] font-semibold text-ink-500">Biner</p>
                          <p className="mt-0.5 truncate font-mono text-xs font-bold text-ink-900">
                            {convOutput.binaryValue}
                          </p>
                        </div>
                        <div className="rounded-xl bg-surface p-3 text-center">
                          <p className="text-[10.5px] font-semibold text-ink-500">Hex</p>
                          <p className="mt-0.5 truncate font-mono text-xs font-bold text-ink-900">
                            0x{convOutput.hexValue}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-[24px] border border-line bg-surface p-5 shadow-card sm:p-6">
                      <h2 className="text-sm font-extrabold text-ink-900">
                        3. Langkah Perhitungan ({convOutput.steps.length} tahap)
                      </h2>
                      <ol className="mt-3.5 space-y-2.5">
                        {convOutput.steps.map((s) => (
                          <li
                            key={s.stepNumber}
                            className="rounded-2xl border border-line/80 bg-canvas p-3.5"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary-500 text-[11px] font-bold text-white">
                                {s.stepNumber}
                              </span>
                              <code className="font-mono text-xs font-bold text-ink-900">
                                {s.expression}
                              </code>
                            </div>
                            <p className="mt-1.5 pl-8.5 text-xs leading-relaxed text-ink-500">
                              {s.detail}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </section>
                ) : (
                  !convError && (
                    <div className="hidden lg:flex lg:min-h-[300px] lg:flex-col lg:items-center lg:justify-center lg:rounded-[24px] lg:border lg:border-dashed lg:border-line lg:bg-surface lg:p-8 lg:text-center">
                      <p className="text-base font-bold text-ink-900">
                        Siap menjalankan simulasi
                      </p>
                      <p className="mt-1.5 max-w-[340px] text-xs leading-relaxed text-ink-500">
                        Masukkan nilai pada panel kiri lalu tekan &ldquo;Jalankan Simulasi&rdquo;
                        untuk melihat hasil konversi beserta setiap langkah perhitungannya di sini.
                      </p>
                    </div>
                  )
                )}
              </>
            ) : (
              <>
                {memError && (
                  <ErrorCard
                    family="ar-simulator"
                    title={memError.title}
                    whatHappened={memError.whatHappened}
                    why={memError.why}
                    nextStep={memError.nextStep}
                    recoveryLabel="Atur ke Ukuran Aman (96 KB)"
                    onRecover={() => {
                      setTotalRam(256);
                      setBlockSize(32);
                      setProcessSize("96");
                      setMemError(null);
                    }}
                  />
                )}

                {memOutput ? (
                  <section className="space-y-5">
                    <div className="rounded-[24px] border border-line bg-surface p-5 shadow-card sm:p-6">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold text-teal-500">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          2. Peta Blok Alamat RAM
                        </span>
                        <span className="text-xs font-extrabold text-ink-900 tabular-nums">
                          {memOutput.utilizationPercent}% terpakai
                        </span>
                      </div>

                      <div className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-surface-subtle">
                        <div
                          className="h-full rounded-full bg-primary-500 transition-all duration-500"
                          style={{ width: `${memOutput.utilizationPercent}%` }}
                        />
                      </div>
                      <div className="mt-2 flex justify-between text-[11.5px] font-semibold text-ink-500 tabular-nums">
                        <span>Terpakai: {memOutput.usedKB} KB</span>
                        <span>Kosong: {memOutput.freeKB} KB</span>
                      </div>

                      <div className="mt-4 space-y-2.5">
                        {memOutput.blocks.map((blk) => (
                          <div
                            key={blk.id}
                            className={`flex items-center justify-between rounded-2xl border px-4 py-3 ${
                              blk.color === "amber"
                                ? "border-amber-500/30 bg-amber-50"
                                : blk.color === "primary"
                                ? "border-primary-500/30 bg-primary-50"
                                : "border-dashed border-line bg-canvas"
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="truncate text-xs font-bold text-ink-900">
                                {blk.label}
                              </p>
                              <p className="font-mono text-[11px] text-ink-500">
                                {blk.startAddress} – {blk.endAddress}
                              </p>
                            </div>
                            <span className="shrink-0 rounded-lg bg-surface px-2.5 py-1 font-mono text-[11px] font-bold text-ink-700 tabular-nums">
                              {blk.sizeKB} KB
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-[24px] border border-line bg-surface p-5 shadow-card sm:p-6">
                      <h2 className="text-sm font-extrabold text-ink-900">
                        3. Penjelasan Alokasi
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-ink-700 sm:text-[13px]">
                        {memOutput.explanation}
                      </p>
                      <ul className="mt-3.5 space-y-2">
                        {memOutput.steps.map((st) => (
                          <li
                            key={st}
                            className="rounded-xl bg-canvas px-3.5 py-2.5 text-xs leading-relaxed text-ink-700"
                          >
                            {st}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>
                ) : (
                  !memError && (
                    <div className="hidden lg:flex lg:min-h-[300px] lg:flex-col lg:items-center lg:justify-center lg:rounded-[24px] lg:border lg:border-dashed lg:border-line lg:bg-surface lg:p-8 lg:text-center">
                      <p className="text-base font-bold text-ink-900">
                        Visualisasi blok RAM siap ditampilkan
                      </p>
                      <p className="mt-1.5 max-w-[340px] text-xs leading-relaxed text-ink-500">
                        Pilih kapasitas RAM, ukuran blok, dan ukuran proses pada panel kiri lalu
                        tekan &ldquo;Jalankan Simulasi RAM&rdquo;.
                      </p>
                    </div>
                  )
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
