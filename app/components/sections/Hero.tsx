import Image from "next/image";
import Arrow from "@/app/components/ui/Arrow";
import SectionFooter from "@/app/components/sections/SectionFooter";

export default function Hero() {
  return (
    <section id="beranda" className="flex flex-col min-h-screen items-center px-6 pt-24 pb-12">
      <div className="mx-auto grid w-full max-w-5xl items-start gap-10 md:grid-cols-2">
        {/* Teks */}
        <div className="flex flex-col items-center text-center md: self-end md:items-start md:text-left">
          <p className="rounded-full bg-[#262422] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#F6F2EB]">Desainer Editorial</p>

          <h4 className="text-[#262422] mt-14 mb-2">
            <span className="opacity-0 animate-hero-fade-up [animation-delay:150ms] block md:text-3xl font-semibold leading-tight sm:text-2xl">Halo, saya</span>
          </h4>
          <h1 className=" opacity-0 animate-hero-fade-up [animation-delay:200ms] [animation-duration:800ms] font-display text-[#C86D51] font-bold leading-tight text-6xl sm:text-6xl md:text-8xl lg:text-8xl">AKBAR</h1>

          <p className="opacity-0 animate-hero-fade-up [animation-delay:450ms] [animation-duration:1000ms] max-w-xs text-sm text-[#262422] sm:text-base">Desainer Editorial • Digital Artist </p>
        </div>

        {/* Gambar*/}
        <div className="group mx-auto w-48 sm:w-56 md:w-full md:max-w-xs">
          <div className="overflow-hidden rounded-lg border shadow-md transition duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl">
            <Image src="/images/pas.webp" alt="hero-profile" width={600} height={750} priority className="h-auto w-full object-cover transition duration-500 group-hover:scale-105" />
          </div>
        </div>
      </div>
      <Arrow />
      {/* Footer*/}
      <SectionFooter centerText="Jakarta, Indonesia" rightText="01" />
    </section>
  );
}
