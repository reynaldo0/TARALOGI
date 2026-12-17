"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { BookOpen, FlaskConical, House, UserRound, Zap } from "lucide-react";

const NAV_ITEMS = [
  { href: "/home", label: "Beranda", icon: House, matchPrefix: "/home" },
  { href: "/learn", label: "Belajar", icon: BookOpen, matchPrefix: "/learn" },
  { href: "/simulator", label: "Praktik", icon: FlaskConical, matchPrefix: "/simulator" },
  { href: "/quick-learn", label: "Kilat", icon: Zap, matchPrefix: "/quick-learn" },
  { href: "/profile", label: "Profil", icon: UserRound, matchPrefix: "/profile" },
] as const;

export function FloatingBottomNav() {
  const pathname = usePathname();

  const isActiveItem = (prefix: string) => {
    if (prefix === "/simulator") {
      return (
        pathname === "/simulator" ||
        pathname === "/challenge" ||
        pathname.startsWith("/simulator/")
      );
    }
    return pathname === prefix || pathname.startsWith(`${prefix}/`);
  };

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-28px)] max-w-[420px] -translate-x-1/2 lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="flex h-[70px] items-center justify-between rounded-[999px] border border-line/90 bg-surface/95 px-2 shadow-floating backdrop-blur-md">
        {NAV_ITEMS.map((item) => {
          const active = isActiveItem(item.matchPrefix);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className="relative flex h-[54px] flex-1 flex-col items-center justify-center rounded-full transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-primary-500"
            >
              {active && (
                <motion.span
                  layoutId="floating-nav-active-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-x-1 inset-y-0.5 rounded-full bg-primary-500 shadow-[0_6px_18px_rgba(99,91,255,0.34)]"
                />
              )}
              <Icon
                className={`relative z-10 h-[21px] w-[21px] transition-colors duration-200 ${
                  active ? "text-white" : "text-ink-500"
                }`}
                strokeWidth={active ? 2.3 : 1.9}
              />
              <span
                className={`relative z-10 mt-1 text-[10.5px] leading-none font-semibold transition-colors duration-200 ${
                  active ? "text-white" : "text-ink-500"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
