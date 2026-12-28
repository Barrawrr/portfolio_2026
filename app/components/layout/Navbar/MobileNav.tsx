"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { navLinks } from "./Nav-Link";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleScroll = () => {
      setOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);

  return (
    <div className="md:hidden">
      <button type="button" onClick={() => setOpen(!open)} aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} className="rounded-md px-3 py-2 text-xl hover:bg-neutral-200/60 active:scale-95 transition">
        {open ? "✕" : "☰"}
      </button>

      {open && (
        <ul className="absolute right-6 top-full mt-2 w-48 space-y-1 rounded-xl border border-neutral-300 bg-white/95 p-2 shadow-lg backdrop-blur-md">
          {navLinks.map((item) => (
            <li key={item.label}>
              <Link href={item.href} onClick={() => setOpen(false)} className="block rounded-lg px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
