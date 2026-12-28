import Link from "next/link";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-white/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 ">
        <Link href="/#beranda" className="text-md font-bold tracking-tight">
          AKBAR <br /> <span>PORTFOLIO</span>
        </Link>

        <DesktopNav />
        <MobileNav />
      </div>
    </header>
  );
}
