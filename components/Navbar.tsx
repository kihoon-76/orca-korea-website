"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/data/site";
import { LanguageSwitcher, useLanguage } from "@/components/LanguageProvider";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { language } = useLanguage();
  const en = language === "en";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-[0_12px_40px_rgba(10,36,49,0.08)] backdrop-blur-xl">
      <nav className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-5 py-2 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/orca-logo.png"
            alt="오르카코리아"
            width={112}
            height={67}
            priority
            className="h-14 w-auto object-contain"
          />
          <span className="hidden border-l border-slate-200 pl-3 leading-tight sm:block">
            <span className="block text-[0.7rem] font-bold uppercase tracking-[0.2em] text-emerald">
              Sustainable Energy
            </span>
            <span className="mt-1 block text-xs font-medium text-slate-500">
              Biofuel Feedstock & Global Trading
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-3 lg:flex xl:gap-6">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-sm font-semibold transition hover:text-emerald ${
                  active ? "text-emerald" : "text-slate-700"
                }`}
              >
                {en ? item.labelEn : item.label}
              </Link>
            );
          })}
        </div>
        <div className="hidden lg:block">
          <LanguageSwitcher compact />
        </div>

        <Link
          href="/contact"
          className="hidden rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald xl:inline-flex"
        >
          {en ? "Trade Inquiry" : "제품·거래 문의"}
        </Link>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher compact />
          <button
            type="button"
            aria-label={en ? "Open menu" : "메뉴 열기"}
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="space-y-1.5">
              <span className="block h-0.5 w-5 bg-navy" />
              <span className="block h-0.5 w-5 bg-navy" />
              <span className="block h-0.5 w-5 bg-navy" />
            </span>
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-slate-100 bg-white px-5 py-5 shadow-xl lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                  pathname === item.href ? "bg-seafoam text-emerald" : "text-slate-700"
                }`}
                onClick={() => setOpen(false)}
              >
                {en ? item.labelEn : item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 rounded-xl bg-navy px-4 py-3 text-center text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              {en ? "Trade Inquiry" : "제품·거래 문의"}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
