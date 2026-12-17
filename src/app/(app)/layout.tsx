"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { FloatingBottomNav } from "@/components/navigation/FloatingBottomNav";
import { DesktopSidebarNav } from "@/components/navigation/DesktopSidebarNav";
import { ChatbotWidget } from "@/components/support/ChatbotWidget";

function shouldHideBottomNav(pathname: string): boolean {
  if (pathname === "/onboarding") return true;
  if (pathname === "/quick-learn") return true;
  if (pathname === "/ar") return true;
  if (pathname.startsWith("/simulator/")) return true;
  if (pathname.startsWith("/challenge/")) return true;
  return false;
}

export default function ProtectedAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { hydrated, user } = useApp();

  useEffect(() => {
    if (!hydrated) return;
    if (!user) {
      router.replace("/login");
    }
  }, [hydrated, user, router]);

  if (!hydrated || !user) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/15 animate-pulse">
          <div className="h-6 w-6 rounded-lg bg-primary-500" />
        </div>
        <p className="text-sm font-medium text-ink-500">Memuat ruang belajarmu...</p>
      </main>
    );
  }

  const hideMobileNav = shouldHideBottomNav(pathname);
  const hideDesktopSidebar = pathname === "/onboarding";
  const showChatbot = pathname !== "/onboarding";

  return (
    <div className="relative flex flex-1 flex-col lg:flex-row">
      {!hideDesktopSidebar && <DesktopSidebarNav />}
      <div
        className={`flex min-w-0 flex-1 flex-col ${
          hideMobileNav ? "pb-8 lg:pb-10" : "pb-[112px] lg:pb-12"
        }`}
      >
        {children}
      </div>
      {!hideMobileNav && <FloatingBottomNav />}
      {showChatbot && <ChatbotWidget offsetForNav={!hideMobileNav} />}
    </div>
  );
}
