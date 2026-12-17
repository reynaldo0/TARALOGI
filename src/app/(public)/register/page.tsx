"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, GraduationCap, Lock, Mail, UserRound } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { validateEmail, validateName, validatePassword } from "@/lib/validation";
import { SoftBlob } from "@/components/ui/Waves";
import { ErrorCard } from "@/components/ui/ErrorCard";

export default function RegisterPage() {
  const router = useRouter();
  const { hydrated, user, onboarding, register } = useApp();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!hydrated || !user) return;
    router.replace(onboarding.completed ? "/home" : "/onboarding");
  }, [hydrated, user, onboarding.completed, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const nextErrors: Record<string, string> = {};
    const nameErr = validateName(name);
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);
    if (nameErr) nextErrors.name = nameErr;
    if (emailErr) nextErrors.email = emailErr;
    if (passErr) nextErrors.password = passErr;
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = "Konfirmasi kata sandi belum sama.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const res = register(name, email, password);
    if (!res.ok) {
      setFormError(res.message);
      return;
    }
    router.push("/onboarding");
  };

  return (
    <main className="relative flex flex-1 flex-col justify-center overflow-hidden bg-canvas px-6 py-7 safe-top safe-bottom">
      <SoftBlob
        tone="teal"
        className="absolute -top-20 -right-20 h-60 w-60 opacity-65"
      />
      <SoftBlob
        tone="primary"
        className="absolute -bottom-16 -left-20 h-60 w-60 opacity-55"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-between lg:flex-initial">
        <div>
          <div className="flex items-center justify-between">
            <Link
              href="/welcome"
              aria-label="Kembali"
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-surface text-ink-900 shadow-card transition active:scale-95"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3.5 py-1.5 text-[11.5px] font-bold text-teal-500">
              <GraduationCap className="h-3.5 w-3.5" />
              Mahasiswa UNJ
            </span>
          </div>

          <div className="mt-6">
            <h1 className="text-[27px] font-extrabold tracking-tight text-ink-900">
              Buat akun Taralogi
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">
              Lengkapi data singkat di bawah untuk mulai belajar dan menyimpan progresmu.
            </p>
          </div>

          <div className="mt-6 rounded-[26px] border border-line bg-surface p-6 shadow-card">
            {formError && (
              <div className="mb-4">
                <ErrorCard
                  family="input-validation"
                  title="Pendaftaran belum berhasil"
                  whatHappened={formError}
                  nextStep="Gunakan email lain atau masuk lewat halaman Login."
                  recoveryLabel="Ke Halaman Login"
                  onRecover={() => router.push("/login")}
                />
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="reg-name" className="block text-xs font-semibold text-ink-700">
                  Nama Lengkap
                </label>
                <div className="relative mt-1.5">
                  <UserRound className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-500" />
                  <input
                    id="reg-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Bima Pratama"
                    className={`h-[50px] w-full rounded-[14px] border bg-canvas pl-11 pr-4 text-[15px] text-ink-900 placeholder:text-ink-500 focus:outline-none focus:ring-2 ${
                      errors.name
                        ? "border-rose-500 focus:ring-rose-500/20"
                        : "border-line focus:border-primary-500 focus:ring-primary-500/20"
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-xs font-semibold text-ink-700">
                  Email Mahasiswa
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-500" />
                  <input
                    id="reg-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@unj.ac.id"
                    className={`h-[50px] w-full rounded-[14px] border bg-canvas pl-11 pr-4 text-[15px] text-ink-900 placeholder:text-ink-500 focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "border-rose-500 focus:ring-rose-500/20"
                        : "border-line focus:border-primary-500 focus:ring-primary-500/20"
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="reg-pass" className="block text-xs font-semibold text-ink-700">
                  Kata Sandi (min. 6 karakter)
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-500" />
                  <input
                    id="reg-pass"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Buat kata sandi"
                    className={`h-[50px] w-full rounded-[14px] border bg-canvas pl-11 pr-12 text-[15px] text-ink-900 placeholder:text-ink-500 focus:outline-none focus:ring-2 ${
                      errors.password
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
                {errors.password && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">{errors.password}</p>
                )}
              </div>

              <div>
                <label htmlFor="reg-confirm" className="block text-xs font-semibold text-ink-700">
                  Konfirmasi Kata Sandi
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-500" />
                  <input
                    id="reg-confirm"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Ulangi kata sandi"
                    className={`h-[50px] w-full rounded-[14px] border bg-canvas pl-11 pr-4 text-[15px] text-ink-900 placeholder:text-ink-500 focus:outline-none focus:ring-2 ${
                      errors.confirmPassword
                        ? "border-rose-500 focus:ring-rose-500/20"
                        : "border-line focus:border-primary-500 focus:ring-primary-500/20"
                    }`}
                  />
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="mt-2 min-h-[52px] w-full rounded-2xl bg-primary-500 px-5 text-[15px] font-bold text-white shadow-[0_10px_24px_rgba(99,91,255,0.28)] transition hover:bg-primary-600 active:scale-[0.98]"
              >
                Daftar &amp; Mulai Belajar
              </button>
            </form>
          </div>
        </div>

        <p className="mt-7 text-center text-sm text-ink-700">
          Sudah memiliki akun?{" "}
          <Link href="/login" className="font-bold text-primary-600 hover:underline">
            Masuk di sini
          </Link>
        </p>
      </div>
    </main>
  );
}
