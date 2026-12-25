"use client";

import { useState } from "react";
import Link from "next/link";
import { navLinks } from "./Nav-Link";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button type="button" onClick={() => setOpen(!open)} aria-label="Buka menu" aria-expanded={open} className="rounded-md px-3 py-2 text-xl hover:bg-neutral-100">
        {open ? "✕" : "☰"}
      </button>

      {open && (
        <ul className="absolute left-0 top-full w-full space-y-1 border-b border-neutral-400 bg-white px-6 py-4 shadow-md">
          {navLinks.map((item) => (
            <li key={item.label}>
              <Link href={item.href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
