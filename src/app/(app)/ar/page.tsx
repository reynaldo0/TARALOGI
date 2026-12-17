"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Camera,
  CameraOff,
  Cuboid,
  Info,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AppHeader } from "@/components/app-shell/AppHeader";
import { CoachMark } from "@/components/ui/CoachMark";
import { ErrorCard } from "@/components/ui/ErrorCard";
import {
  Interactive3DCanvas,
  type Model3DId,
} from "@/components/visualization/Interactive3DCanvas";

const MODELS: {
  id: Model3DId;
  shortLabel: string;
  title: string;
  concept: string;
  parts: { name: string; desc: string }[];
}[] = [
  {
    id: "cpu-architecture",
    shortLabel: "Arsitektur CPU",
    title: "CPU, ALU, Control Unit & Cache",
    concept:
      "Menunjukkan bagaimana unit aritmetika (ALU), unit kontrol, dan memori cache L1 terhubung di atas sistem bus.",
    parts: [
      { name: "ALU (Ungu)", desc: "Menjalankan operasi aritmetika & logika biner." },
      { name: "Control Unit (Teal)", desc: "Mengatur siklus Fetch–Decode–Execute." },
      { name: "L1 Cache (Amber)", desc: "Penyangga berkecepatan tinggi dekat inti CPU." },
    ],
  },
  {
    id: "ram-blocks",
    shortLabel: "Blok RAM",
    title: "Susunan Alamat Memori RAM 3D",
    concept:
      "Memvisualisasikan blok alamat heksadesimal berurutan dari Kernel OS hingga ruang bebas yang siap dialokasikan.",
    parts: [
      { name: "0x00000 · OS", desc: "Area awal RAM yang dipesan sistem operasi." },
      { name: "0x10000 · Proses", desc: "Blok memori yang dipakai aplikasi aktif." },
      { name: "0x30000 · Kosong", desc: "Ruang siap pakai untuk alokasi berikutnya." },
    ],
  },
  {
    id: "binary-tree",
    shortLabel: "Binary Tree",
    title: "Struktur Data Binary Search Tree",
    concept:
      "Setiap simpul memiliki maksimal dua anak: nilai lebih kecil di kiri, nilai lebih besar di kanan untuk pencarian cepat.",
    parts: [
      { name: "Root (50)", desc: "Titik awal penelusuran struktur pohon." },
      { name: "Subtree Kiri (30)", desc: "Menampung seluruh nilai lebih kecil dari 50." },
      { name: "Subtree Kanan (70)", desc: "Menampung seluruh nilai lebih besar dari 50." },
    ],
  },
];

export default function ArVisualizationPage() {
  const { onboarding, dismissCoachMark, showToast } = useApp();
  const [selectedModel, setSelectedModel] = useState<Model3DId>("cpu-architecture");
  const [rotX, setRotX] = useState(0.32);
  const [rotY, setRotY] = useState(0.55);
  const [zoom, setZoom] = useState(1);
  const [autoRotate, setAutoRotate] = useState(true);

  const [cameraState, setCameraState] = useState<
    "viewer3d" | "requesting" | "active" | "error"
  >("viewer3d");
  const [cameraErrorMsg, setCameraErrorMsg] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const handleRequestCamera = async () => {
    setCameraErrorMsg(null);
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setCameraState("error");
      setCameraErrorMsg(
        "Browser atau perangkat ini tidak menyediakan akses kamera. Kamu tetap dapat menggunakan Visualisasi 3D Interaktif."
      );
      return;
    }

    setCameraState("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
      streamRef.current = stream;
      setCameraState("active");
      window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 60);
      showToast("Latar kamera aktif", "Objek 3D kini tampil di atas pratinjau kamera.", "info");
    } catch {
      setCameraState("error");
      setCameraErrorMsg(
        "Izin kamera ditolak atau perangkat kamera tidak terdeteksi. Kamu tetap bisa melanjutkan eksplorasi di mode Visualisasi 3D."
      );
    }
  };

  const handleBackTo3D = () => {
    stopCamera();
    setCameraState("viewer3d");
    setCameraErrorMsg(null);
  };

  const resetView = () => {
    setRotX(0.32);
    setRotY(0.55);
    setZoom(1);
    setAutoRotate(true);
  };

  const currentModel = MODELS.find((m) => m.id === selectedModel) ?? MODELS[0];

  return (
    <main className="flex flex-1 flex-col">
      <AppHeader
        title="Visualisasi 3D"
        subtitle={
          cameraState === "active"
            ? "Pratinjau Kamera + Objek 3D"
            : "Mode 3D Interaktif"
        }
        backHref="/simulator"
        showHelp
      />

      <div className="page-container pt-2 pb-6 space-y-5">
        {!onboarding.coachMarksDismissed.ar && (
          <CoachMark
            title="Cara Mengamati Objek 3D"
            body="Geser langsung pada kanvas untuk memutar model 3D, atau gunakan tombol Putar, Perbesar, dan Reset. Latar kamera bersifat opsional."
            onDismiss={() => dismissCoachMark("ar")}
          />
        )}

        {/* Model Selector Pills */}
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-7 sm:px-7 lg:mx-0 lg:px-0">
          {MODELS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedModel(m.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                selectedModel === m.id
                  ? "bg-primary-500 text-white shadow-sm"
                  : "border border-line bg-surface text-ink-700 hover:border-primary-500/30"
              }`}
            >
              {m.shortLabel}
            </button>
          ))}
        </div>

        <div className="space-y-5 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6 lg:space-y-0">
          {/* 3D Viewport */}
          <section className="overflow-hidden rounded-[28px] border border-line bg-[#111529] shadow-card lg:col-span-7">
            <div className="relative h-[310px] w-full lg:h-[420px]">
              {cameraState === "active" && (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="absolute inset-0 h-full w-full object-cover opacity-75"
                />
              )}

              <div className="relative z-10 h-full w-full">
                <Interactive3DCanvas
                  modelId={selectedModel}
                  rotationX={rotX}
                  rotationY={rotY}
                  zoom={zoom}
                  autoRotate={autoRotate}
                  transparentBg={cameraState === "active"}
                  onDragDelta={(dx, dy) => {
                    setAutoRotate(false);
                    setRotY((prev) => prev + dx * 0.012);
                    setRotX((prev) => Math.max(-1.1, Math.min(1.1, prev + dy * 0.012)));
                  }}
                />
              </div>

              <div className="pointer-events-none absolute top-3.5 left-3.5 z-20 flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm">
                <Cuboid className="h-3.5 w-3.5 text-teal-500" />
                {cameraState === "active"
                  ? "Kamera + Objek 3D"
                  : "Visualisasi 3D Interaktif"}
              </div>

              <div className="pointer-events-none absolute right-3.5 bottom-3.5 z-20 rounded-full bg-black/50 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-white/90">
                Zoom {Math.round(zoom * 100)}%
              </div>
            </div>

            {/* Controls Bar */}
            <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#171C36] px-4 py-3 text-white">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setAutoRotate(false);
                    setRotY((y) => y - 0.35);
                  }}
                  aria-label="Putar ke kiri"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition active:scale-95"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAutoRotate(false);
                    setRotY((y) => y + 0.35);
                  }}
                  aria-label="Putar ke kanan"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition active:scale-95"
                >
                  <RotateCw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
                  aria-label="Perkecil"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition active:scale-95"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.55, Number((z + 0.15).toFixed(2))))}
                  aria-label="Perbesar"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition active:scale-95"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setAutoRotate((v) => !v)}
                  aria-label={autoRotate ? "Hentikan putaran otomatis" : "Putar otomatis"}
                  className="flex h-10 items-center gap-1.5 rounded-xl bg-white/12 px-3 text-xs font-bold transition active:scale-95"
                >
                  {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {autoRotate ? "Jeda" : "Putar"}
                </button>
                <button
                  type="button"
                  onClick={resetView}
                  className="flex h-10 items-center rounded-xl bg-primary-500 px-3.5 text-xs font-bold transition active:scale-95"
                >
                  Reset
                </button>
              </div>
            </div>
          </section>

          {/* Info & Camera Column */}
          <div className="space-y-4 lg:col-span-5">
            {cameraState === "error" && cameraErrorMsg && (
              <ErrorCard
                family="ar-simulator"
                title="Kamera belum tersedia"
                whatHappened={cameraErrorMsg}
                why="Akses kamera membutuhkan izin browser dan perangkat kamera yang aktif."
                nextStep="Lanjutkan eksplorasi menggunakan Mode Visualisasi 3D Interaktif."
                recoveryLabel="Gunakan Visualisasi 3D"
                onRecover={handleBackTo3D}
              />
            )}

            <section className="rounded-[22px] border border-line bg-surface p-4 shadow-card sm:p-5">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary-500" />
                <p className="text-xs leading-relaxed text-ink-700">
                  Visualisasi 3D siap digunakan tanpa kamera. Aktifkan kamera secara opsional jika
                  ingin melihat objek 3D di atas latar lingkungan sekitarmu.
                </p>
              </div>
              <div className="mt-3.5">
                {cameraState === "active" ? (
                  <button
                    type="button"
                    onClick={handleBackTo3D}
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-surface-subtle px-4 text-xs font-bold text-ink-900"
                  >
                    <CameraOff className="h-4 w-4" />
                    Matikan Latar Kamera
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleRequestCamera}
                    disabled={cameraState === "requesting"}
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-primary-500/30 bg-primary-50 px-4 text-xs font-bold text-primary-700 transition active:scale-[0.98]"
                  >
                    <Camera className="h-4 w-4" />
                    {cameraState === "requesting"
                      ? "Meminta Izin Kamera..."
                      : "Aktifkan Latar Kamera (Opsional)"}
                  </button>
                )}
              </div>
            </section>

            {/* Concept Labels & Explanation */}
            <section className="rounded-[24px] border border-line bg-surface p-5 shadow-card">
              <span className="rounded-full bg-primary-50 px-3 py-1 text-[11px] font-bold text-primary-700">
                Penjelasan Konsep
              </span>
              <h2 className="mt-3 text-[18px] font-extrabold text-ink-900">
                {currentModel.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-700 sm:text-[13px]">
                {currentModel.concept}
              </p>
              <div className="mt-4 space-y-2.5">
                {currentModel.parts.map((part) => (
                  <div
                    key={part.name}
                    className="rounded-2xl bg-canvas px-4 py-3"
                  >
                    <p className="text-xs font-bold text-ink-900">{part.name}</p>
                    <p className="mt-0.5 text-xs text-ink-500">{part.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
