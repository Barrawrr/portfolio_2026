import Image from "next/image";
import Chip from "@/app/components/ui/Chip";
import SectionFooter from "@/app/components/sections/SectionFooter";
import { Reveal } from "@/app/components/Reveal";

const tags = ["Editorial Design", "Visual Story", "Digital Imaging"];

export default function About() {
  return (
    <section id="about" className="scroll-mt-6 px-6 pt-20">
      <div className="mx-auto max-w-6xl">
        <Reveal direction="up" delay={0} duration={700}>
          <h2 className=" font-display text-[#C86D51] text-center text-4xl font-bold tracking-wide sm:text-5xl md:text-left">Tentang Saya</h2>
        </Reveal>

        <div className="mt-10 grid items-start gap-24 md:grid-cols-[20rem_1fr]">
          {/* Kolom gambar */}
          <div className="mx-auto w-80 max-w-full overflow-hidden md:mx-0">
            <Reveal direction="left" delay={0} duration={1000}>
              <div className="overflow-hidden rounded-lg border-7 border-[#262422] bg-white shadow-[6px_6px_0_0_rgba(30,41,59,0.25)]">
                <div className="relative aspect-4/5 bg-white ">
                  <Image src="/images/gbk.webp" alt="Aboutsection" fill sizes="256px" className="object-cover object-[70%]" />
                </div>
              </div>
            </Reveal>
          </div>
          {/* Kolom teks */}
          <div className="text-center md:text-left">
            <div className="flex flex-wrap items-baseline justify-center gap-x-10 gap-y-1 md:justify-start text-[#262422]">
              <p className="text-xl font-bold tracking-wide">@ak_bara_faz</p>
              <div className="flex items-baseline justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
                  <path
                    fillRule="evenodd"
                    d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                    clipRule="evenodd"
                  />
                </svg>
                <p className="text-lg tracking-wide ">Jakarta</p>
              </div>
              <div className="flex items-baseline justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
                  <path d="M11.7 2.805a.75.75 0 0 1 .6 0A60.65 60.65 0 0 1 22.83 8.72a.75.75 0 0 1-.231 1.337 49.948 49.948 0 0 0-9.902 3.912l-.003.002c-.114.06-.227.119-.34.18a.75.75 0 0 1-.707 0A50.88 50.88 0 0 0 7.5 12.173v-.224c0-.131.067-.248.172-.311a54.615 54.615 0 0 1 4.653-2.52.75.75 0 0 0-.65-1.352 56.123 56.123 0 0 0-4.78 2.589 1.858 1.858 0 0 0-.859 1.228 49.803 49.803 0 0 0-4.634-1.527.75.75 0 0 1-.231-1.337A60.653 60.653 0 0 1 11.7 2.805Z" />
                  <path d="M13.06 15.473a48.45 48.45 0 0 1 7.666-3.282c.134 1.414.22 2.843.255 4.284a.75.75 0 0 1-.46.711 47.87 47.87 0 0 0-8.105 4.342.75.75 0 0 1-.832 0 47.87 47.87 0 0 0-8.104-4.342.75.75 0 0 1-.461-.71c.035-1.442.121-2.87.255-4.286.921.304 1.83.634 2.726.99v1.27a1.5 1.5 0 0 0-.14 2.508c-.09.38-.222.753-.397 1.11.452.213.901.434 1.346.66a6.727 6.727 0 0 0 .551-1.607 1.5 1.5 0 0 0 .14-2.67v-.645a48.549 48.549 0 0 1 3.44 1.667 2.25 2.25 0 0 0 2.12 0Z" />
                  <path d="M4.462 19.462c.42-.419.753-.89 1-1.395.453.214.902.435 1.347.662a6.742 6.742 0 0 1-1.286 1.794.75.75 0 0 1-1.06-1.06Z" />
                </svg>
                <p className="text-lg tracking-wide">Mahasiswa Desain Grafis Polimedia</p>
              </div>
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed tracking-wide text-neutral-700 sm:text-base">
              Antusias pada bidang olah raga, desain, serta perkembangan teknologi. Saya senang membuat suatu karya lewat tren, kreativitas, juga riset yang matang. Selalu termotivasi untuk terus belajar hingga menjadi seorang yang
              berkompeten di bidang industri editorial.{" "}
            </p>

            {/* Pengalaman */}
            <h2 className="mt-6 font-semibold text-[#262422]">Pengalaman</h2>
            <ul className="mt-2 flex flex-col items-center gap-2.5 text-sm md:items-start md:text-left md:text-base">
              <li className="grid grid-cols-[auto_1fr] items-baseline gap-x-4">
                <time dateTime="2026-12" className="whitespace-nowrap tabular-nums text-neutral-500">
                  Agustus, 2026
                </time>
                <span className="text-[#262422]">Input data entry warehouse store Cakung</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              {tags.map((tag) => (
                <Chip key={tag} label={tag} />
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Footer*/}
      <SectionFooter centerText="Jakarta, Indonesia" rightText="02" />
    </section>
  );
}
