"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/#top" },
  { label: "Programs", href: "/programs" },
  { label: "How It Works", href: "/#process" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-ink/80 border-b border-white/5">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <Link href="/#top" className="text-xl font-display uppercase tracking-[0.3em] text-white">
          BoxSystem
        </Link>
        <nav className="hidden items-center gap-6 text-sm uppercase tracking-[0.2em] text-steel md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition text-steel hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/programs"
            className="hidden rounded-full border border-ice/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-ice transition hover:bg-ice hover:text-ink md:inline-flex"
          >
            Programs
          </Link>
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full border border-white/10 p-2 text-white md:hidden"
            aria-label="Toggle navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-ink/95 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4 text-sm uppercase tracking-[0.2em] text-steel">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition hover:text-white"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
