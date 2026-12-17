"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, GraduationCap, Lock, Mail } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { validateEmail } from "@/lib/validation";
import { SoftBlob } from "@/components/ui/Waves";
import { ErrorCard } from "@/components/ui/ErrorCard";

export default function LoginPage() {
  const router = useRouter();
  const { hydrated, user, onboarding, login, loginDemo } = useApp();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (!hydrated || !user) return;
    router.replace(onboarding.completed ? "/home" : "/onboarding");
  }, [hydrated, user, onboarding.completed, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    const emailErr = validateEmail(email);
    const passErr = password ? null : "Kata sandi wajib diisi.";
    if (emailErr || passErr) {
      setFieldErrors({ email: emailErr ?? undefined, password: passErr ?? undefined });
      return;
    }

    setFieldErrors({});
    const res = login(email, password);
    if (!res.ok) {
      setAuthError(res.message);
      return;
    }
    router.push("/home");
  };

  const handleStudentAccess = () => {
    loginDemo();
    router.push("/home");
  };

  return (
    <main className="relative flex flex-1 flex-col justify-center overflow-hidden bg-canvas px-6 py-7 safe-top safe-bottom">
      <SoftBlob
        tone="primary"
        className="absolute -top-20 -right-20 h-64 w-64 opacity-70"
      />
      <SoftBlob
        tone="teal"
        className="absolute -bottom-16 -left-20 h-60 w-60 opacity-60"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-between lg:flex-initial">
        <div>
          <div className="flex items-center justify-between">
            <Link
              href="/welcome"
              aria-label="Kembali ke halaman sambutan"
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-surface text-ink-900 shadow-card transition active:scale-95"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <span className="rounded-full bg-primary-50 px-3.5 py-1.5 text-xs font-bold text-primary-700">
              TARALOGI · UNJ
            </span>
          </div>

          <div className="mt-7">
            <h1 className="text-[28px] font-extrabold tracking-tight text-ink-900">
              Selamat datang kembali
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">
              Masuk untuk melanjutkan materi, simulator, dan progres belajarmu.
            </p>
          </div>

          <div className="mt-6 rounded-[26px] border border-line bg-surface p-6 shadow-card">
            {authError && (
              <div className="mb-5">
                <ErrorCard
                  family="session-progress"
                  title="Gagal masuk ke akun"
                  whatHappened={authError}
                  nextStep="Periksa email dan kata sandimu, atau masuk lewat Akun Mahasiswa UNJ."
                  recoveryLabel="Masuk Akun Mahasiswa"
                  onRecover={handleStudentAccess}
                />
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="login-email" className="block text-xs font-semibold text-ink-700">
                  Email Mahasiswa
                </label>
                <div className="relative mt-2">
                  <Mail className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-500" />
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nadia.putri@unj.ac.id"
                    className={`h-[52px] w-full rounded-[14px] border bg-canvas pl-11 pr-4 text-[15px] text-ink-900 placeholder:text-ink-500 focus:outline-none focus:ring-2 ${
                      fieldErrors.email
                        ? "border-rose-500 focus:ring-rose-500/20"
                        : "border-line focus:border-primary-500 focus:ring-primary-500/20"
                    }`}
                  />
                </div>
                {fieldErrors.email && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">{fieldErrors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-xs font-semibold text-ink-700"
                >
                  Kata Sandi
                </label>
                <div className="relative mt-2">
                  <Lock className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-500" />
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan kata sandi"
                    className={`h-[52px] w-full rounded-[14px] border bg-canvas pl-11 pr-12 text-[15px] text-ink-900 placeholder:text-ink-500 focus:outline-none focus:ring-2 ${
                      fieldErrors.password
                        ? "border-rose-500 focus:ring-rose-500/20"
                        : "border-line focus:border-primary-500 focus:ring-primary-500/20"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                    className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-ink-500 hover:bg-surface-subtle"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="mt-2 min-h-[52px] w-full rounded-2xl bg-primary-500 px-5 text-[15px] font-bold text-white shadow-[0_10px_24px_rgba(99,91,255,0.28)] transition hover:bg-primary-600 active:scale-[0.98]"
              >
                Masuk
              </button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-line" />
              <span className="text-xs font-medium text-ink-500">atau</span>
              <div className="h-px flex-1 bg-line" />
            </div>

            <button
              type="button"
              onClick={handleStudentAccess}
              className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl border border-primary-500/25 bg-primary-50 px-4 text-sm font-bold text-primary-700 transition hover:bg-primary-100 active:scale-[0.98]"
            >
              <GraduationCap className="h-4 w-4" />
              Masuk dengan Akun Mahasiswa UNJ
            </button>
          </div>
        </div>

        <p className="mt-7 text-center text-sm text-ink-700">
          Belum punya akun?{" "}
          <Link href="/register" className="font-bold text-primary-600 hover:underline">
            Daftar sekarang
          </Link>
        </p>
      </div>
    </main>
  );
}
