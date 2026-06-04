"use client";

import { ArrowRight, Menu, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { href: "/", label: "トップ" },
  { href: "/case-studies", label: "導入事例" },
  { href: "/#about", label: "会社概要" },
  { href: "/#contact", label: "お問い合わせ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#050505]/80 backdrop-blur-2xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center border border-[#d7bd7f]/45 bg-[#d7bd7f]/10 text-[#e7d6ac]">
            <Sparkles size={18} />
          </span>
          <span className="text-sm font-semibold tracking-[0.34em] text-white">
            NOVA STRIDE
          </span>
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-white/58 transition hover:text-[#e7d6ac]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="/#contact"
          className="hidden items-center gap-2 border border-[#d7bd7f]/45 px-5 py-2.5 text-sm font-semibold text-[#e7d6ac] transition hover:bg-[#d7bd7f] hover:text-black md:flex"
        >
          相談する
          <ArrowRight size={16} />
        </Link>

        <button
          type="button"
          aria-label="メニュー"
          onClick={() => setOpen((value) => !value)}
          className="flex size-11 items-center justify-center border border-white/15 text-white md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#050505] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-2 py-3 text-sm text-white/75 transition hover:bg-white/8 hover:text-[#e7d6ac]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
