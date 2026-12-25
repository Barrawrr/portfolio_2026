import Link from "next/link";
import { navLinks } from "./Nav-Link";

export default function DesktopNav() {
  return (
    <ul className="hidden items-center gap-6 text-sm font-medium md:flex">
      {navLinks.map((item) => (
        <li key={item.label}>
          <Link href={item.href} className="text-neutral-600 transition hover:text-black hover:font-medium">
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
