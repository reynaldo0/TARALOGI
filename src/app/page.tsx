"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function RootRedirectPage() {
  const router = useRouter();
  const { hydrated, user, onboarding } = useApp();

  useEffect(() => {
    if (!hydrated) return;
    if (!user) {
      router.replace("/welcome");
    } else if (!onboarding.completed) {
      router.replace("/onboarding");
    } else {
      router.replace("/home");
    }
  }, [hydrated, user, onboarding.completed, router]);

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
      <div className="h-14 w-14 rounded-2xl bg-primary-500/15 flex items-center justify-center mb-4 animate-pulse">
        <div className="h-7 w-7 rounded-xl bg-primary-500" />
      </div>
      <p className="text-sm font-medium text-ink-500">Menyiapkan ruang belajarmu...</p>
    </main>
  );
}
