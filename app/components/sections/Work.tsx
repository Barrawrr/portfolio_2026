import Image from "next/image";
import SectionFooter from "@/app/components/sections/SectionFooter";
import { Reveal } from "@/app/components/Reveal";

export default function Work() {
  return (
    <section id="work" className="scroll-mt-20 px-6 py-20 flex flex-col">
      <div className="mx-auto max-w-6xl">
        <Reveal direction="up" delay={0} duration={2000}>
          <h2 className="font-poppins text-center text-3xl font-black tracking-tighter text-[#C86D51] sm:text-5xl md:text-left">karya</h2>
        </Reveal>

        <div className="mt-12 space-y-24">
          {/* Karya 1: Erwin Rommel */}
          <article className="text-[#262422] grid items-start gap-10 md:grid-cols-2 md:gap-14">
            {/* Teks */}
            <div className="text-center md:text-left">
              <Reveal direction="right" delay={0} duration={2000}>
                <h3 className="text-3xl font-bold ">Erwin Rommel: The Desert Fox</h3>
              </Reveal>
              <Reveal direction="right" delay={0} duration={3000}>
                <p className="font-semibold mt-2 text-[#262422]">[Project Mata Kuliah]</p>
              </Reveal>
              <Reveal direction="right" delay={0} duration={4000}>
                <p className="mx-auto mt-5 max-w-md text-[#262422] md:mx-0">Personal branding tokoh berpengaruh ditinjau dari aspek nilai, pengaruh, maupun sejarah kehidupannya.</p>
              </Reveal>

              <Reveal direction="right" delay={0} duration={5000}>
                <ul className="font-light mt-6 space-y-3">
                  <li className="flex items-center justify-center gap-3 md:justify-start">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#262422]" />
                    <span className="text-[#262422]">Artikel sejarah tokoh</span>
                  </li>
                  <li className="flex items-center justify-center gap-3 md:justify-start">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#262422]" />
                    <span className="text-[#262422]">Alternatif Poster</span>
                  </li>
                </ul>
              </Reveal>
            </div>

            {/* Grid gambar */}
            <Reveal direction="up" delay={0} duration={5000}>
              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
                <div className="mx-auto w-[80%] overflow-hidden p-3  bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/rommel-1.webp" alt="Poster Erwin Rommel" width={1200} height={1500} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
                <div className="mx-auto w-[80%] overflow-hidden  p-3  bg-white * transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/rommel-2.webp" alt="Katalog Erwin Rommel" width={1200} height={1500} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
              </div>
            </Reveal>
          </article>

          {/* Karya 2: Infografik */}
          <article className="text-[#262422] grid items-start gap-10 md:grid-cols-2 md:gap-14">
            {/* Teks */}
            <div className="text-center md:text-left">
              <Reveal direction="left" delay={0} duration={2000}>
                <h3 className="text-3xl font-bold ">Infografik</h3>
              </Reveal>
              <Reveal direction="left" delay={0} duration={3000}>
                <p className="font-semibold mt-2 text-[#262422]">[Project Mata Kuliah]</p>
              </Reveal>
              <Reveal direction="left" delay={0} duration={4000}>
                <p className="mx-auto mt-5 max-w-md text-[#262422] md:mx-0">Visualisasi biografi tokoh berbasis media infografik statis plus motion grafik bergaya vox-vintage.</p>
              </Reveal>

              <Reveal direction="left" delay={0} duration={5000}>
                <ul className="font-light mt-6 space-y-3">
                  <li className="flex items-center justify-center gap-3 md:justify-start">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#262422]" />
                    <span className="text-[#262422]">Infografik statis</span>
                  </li>
                  <li className="flex items-center justify-center gap-3 md:justify-start">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#262422]" />
                    <span className="text-[#262422]">Motion grafik</span>
                  </li>
                </ul>
              </Reveal>
            </div>

            {/* Grid gambar */}
            <Reveal direction="up" delay={0} duration={5000}>
              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
                <div className="mx-auto w-[80%] overflow-hidden  p-3  bg-white  transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/infografik.webp" alt="infografik" width={1200} height={1500} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>

                <div className="mx-auto w-[80%] overflow-hidden  p-3  bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <video autoPlay loop muted playsInline preload="metadata" poster="/images/motiongrafik.webp" className="h-auto w-full object-contain block">
                    <source src="/images/motiongrafik.mp4" type="video/mp4" />
                  </video>{" "}
                </div>
              </div>
            </Reveal>
          </article>

          {/* Karya 3: EPUB  */}
          <article className="text-[#262422] grid items-start gap-10 md:grid-cols-2 md:gap-14">
            {/* Teks */}
            <div className="text-center md:text-left">
              <Reveal direction="right" delay={0} duration={2000}>
                <h3 className="text-3xl font-bold ">EPUB Interaktif</h3>
              </Reveal>
              <Reveal direction="right" delay={0} duration={3000}>
                <p className="font-semibold mt-2 text-[#262422]">[Project Mata Kuliah]</p>
              </Reveal>
              <Reveal direction="right" delay={0} duration={4000}>
                <p className="mx-auto mt-5 max-w-md text-[#262422] md:mx-0">
                  Produk komunikasi visual interaktif anak dilengkapi audio untuk mendukung kemampuan literasi belajar bahasa asing plus cerita pendek berbasis multi-state object .
                </p>
              </Reveal>

              <Reveal direction="right" delay={0} duration={5000}>
                <ul className="font-light mt-6 space-y-3">
                  <li className="flex items-center justify-center gap-3 md:justify-start">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#262422]" />
                    <span className="text-[#262422]">Interaktif: Belajar Bahasa Skotlandia</span>
                  </li>
                  <li className="flex items-center justify-center gap-3 md:justify-start">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#262422]" />
                    <span className="text-[#262422]k">Interaktif: Christmas Truce 1914</span>
                  </li>
                </ul>
              </Reveal>
            </div>

            {/* Grid gambar */}
            <Reveal direction="up" delay={0} duration={5000}>
              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
                {/* Interaktif 1 */}
                <div className="mx-auto w-[80%] overflow-hidden  p-3  bg-white  transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/interaktif-1-1.webp" alt="epub-1-1" width={1200} height={1500} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
                <div className="mx-auto w-[80%] overflow-hidden  p-3  bg-white  transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/interaktif-1-2.webp" alt="epub-1-2" width={1200} height={1500} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>

                {/* Interaktif 2 */}
                <div className="mx-auto w-[80%] overflow-hidden p-3  bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/interaktif-2-1.webp" alt="epub-2-1" width={1600} height={1200} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
                <div className="mx-auto w-[80%] overflow-hidden p-3  bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/interaktif-2-2.webp" alt="epub-2-2" width={1600} height={1200} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
                <div className="mx-auto w-[80%] overflow-hidden p-3  bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/interaktif-2-3.webp" alt="epub-2-3" width={1600} height={1200} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
                <div className="mx-auto w-[80%] overflow-hidden p-3  bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/interaktif-2-4.webp" alt="epub-2-4" width={1600} height={1200} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
              </div>
            </Reveal>
          </article>

          {/* Karya 4: Majalah */}
          <article className="text-[#262422] grid items-start gap-10 md:grid-cols-2 md:gap-14">
            {/* Teks */}
            <div className="text-center md:text-left">
              <Reveal direction="left" delay={0} duration={2000}>
                <h3 className="text-3xl font-bold ">Editorial</h3>
              </Reveal>
              <Reveal direction="left" delay={0} duration={3000}>
                <p className="font-semibold mt-2 text-[#262422]">[Project Mata Kuliah]</p>
              </Reveal>
              <Reveal direction="left" delay={0} duration={4000}>
                <p className="mx-auto mt-5 max-w-md text-[#262422] md:mx-0">Layout editorial majalah tema olah raga menggunakan standar industri penerbitan media.</p>
              </Reveal>

              <Reveal direction="left" delay={0} duration={5000}>
                <ul className="font-light mt-6 space-y-3">
                  <li className="flex items-center justify-center gap-3 md:justify-start">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#262422]" />
                    <span className="text-[#262422]">Table style</span>
                  </li>
                  <li className="flex items-center justify-center gap-3 md:justify-start">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#1f2a44]" />
                    <span className="text-[#262422]">Numbering style</span>
                  </li>
                </ul>
              </Reveal>
            </div>

            {/* Grid gambar */}
            <Reveal direction="up" delay={0} duration={5000}>
              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
                <div className="mx-auto w-[80%] overflow-hidden  p-3  bg-white  transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/magz-1.webp" alt="magz-1" width={1200} height={1500} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>

                <div className="mx-auto w-[80%] overflow-hidden  p-3  bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/magz-2.webp" alt="magz-2" width={1600} height={1200} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
              </div>
            </Reveal>
          </article>

          {/* Karya 5: Piala Dunia 2026*/}
          <article className="text-[#262422] grid items-start gap-10 md:grid-cols-2 md:gap-14">
            {/* Teks */}
            <div className="text-center md:text-left">
              <Reveal direction="right" delay={0} duration={2000}>
                <h3 className="text-3xl font-bold ">Piala Dunia 2026</h3>
              </Reveal>
              <Reveal direction="right" delay={0} duration={3000}>
                <p className="font-semibold mt-2 text-[#262422]">[Project Individual]</p>
              </Reveal>
              <Reveal direction="right" delay={0} duration={4000}>
                <p className="mx-auto mt-5 max-w-md text-[#262422]k md:mx-0">Seri poster matchday kompetisi Piala Dunia 2026 untuk keperluan publikasi media sosial asosiasi klub maupun personal.</p>
              </Reveal>

              <Reveal direction="right" delay={0} duration={5000}>
                <ul className="font-light mt-6 space-y-3">
                  <li className="flex items-center justify-center gap-3 md:justify-start">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#262422]" />
                    <span className="text-[#262422]">Poster Matchday Prancis v Inggris</span>
                  </li>
                  <li className="flex items-center justify-center gap-3 md:justify-start">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#262422]" />
                    <span className="text-[#262422]">Poster Matchday Inggris v Norwegia</span>
                  </li>
                  <li className="flex items-center justify-center gap-3 md:justify-start">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#262422]" />
                    <span className="text-[#262422]">Jude Bellingham Poster</span>
                  </li>
                  <li className="flex items-center justify-center gap-3 md:justify-start">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#262422]" />
                    <span className="text-[#262422]">Poster Matchday Belanda v Maroko</span>
                  </li>
                </ul>
              </Reveal>

              <Reveal direction="right" delay={0} duration={4000}>
                <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
                  <a
                    href="https://www.instagram.com/ak.bara.faz?hvrq=MW5mMm4wdWQ2M3BqZA=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-neutral-800 px-6 py-2.5 text-sm font-medium text-neutral-800 transition-colors duration-200 hover:bg-neutral-800 hover:text-neutral-100"
                  >
                    Lihat karya
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Grid gambar */}
            <Reveal direction="up" delay={0} duration={5000}>
              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
                <div className="mx-auto w-[80%] overflow-hidden  p-3  bg-white  transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/pialadunia-1.webp" alt="Pildun-1" width={1200} height={1500} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
                <div className="mx-auto w-[80%] overflow-hidden  p-3  bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/pialadunia-2.webp" alt="Pildun-2" width={1600} height={1200} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
                <div className="mx-auto w-[80%] overflow-hidden  p-3  bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/pialadunia-3.webp" alt="Pildun-3" width={1600} height={1200} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
                <div className="mx-auto w-[80%] overflow-hidden  p-3  bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/pialadunia-4.webp" alt="Pildun-4" width={1600} height={1200} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
              </div>
            </Reveal>
          </article>

          {/* Karya 6: Perspektif Ilustrasi */}
          <article className="text-[#262422] grid items-start gap-10 md:grid-cols-2 md:gap-14">
            {/* Teks */}
            <div className="text-center md:text-left">
              <Reveal direction="left" delay={0} duration={2000}>
                <h3 className="text-3xl font-bold ">Perspektif Ilustrasi</h3>
              </Reveal>
              <Reveal direction="left" delay={0} duration={3000}>
                <p className="font-semibold mt-2 text-[#262422]">[Project Mata Kuliah]</p>
              </Reveal>
              <Reveal direction="left" delay={0} duration={4000}>
                <p className="mx-auto mt-5 max-w-md text-[#262422] md:mx-0">Ilustrasi perspektif isometrik model bangunan.</p>
              </Reveal>

              <Reveal direction="left" delay={0} duration={5000}>
                <ul className="font-light mt-6 space-y-3">
                  <li className="flex items-center justify-center gap-3 md:justify-start">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#262422]" />
                    <span className="text-[#262422]">Perspektif Grid Ditjen Binalavotas</span>
                  </li>
                  <li className="flex items-center justify-center gap-3 md:justify-start">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#1f2a44]" />
                    <span className="text-[#262422]">Isometrik Adolf Jugend</span>
                  </li>
                </ul>
              </Reveal>
            </div>

            {/* Grid gambar */}
            <Reveal direction="up" delay={0} duration={5000}>
              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
                <div className="mx-auto w-[80%] overflow-hidden  p-3  bg-white  transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/perspektif-1.webp" alt="binalavotas" width={1200} height={1500} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>

                <div className="mx-auto w-[85%] overflow-hidden  p-3  bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/perspektif-2.webp" alt="htlerjugend" width={1600} height={1200} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
              </div>
            </Reveal>
          </article>

          {/* Karya 7: Artikel */}
          <article className="text-[#262422] grid items-start gap-10 md:grid-cols-2 md:gap-14">
            {/* Teks */}
            <div className="text-center md:text-left">
              <Reveal direction="right" delay={0} duration={2000}>
                <h3 className="text-3xl font-bold ">Artikel: Kajian Sejarah Desain pada Objek di kota Jakarta</h3>
              </Reveal>
              <Reveal direction="right" delay={0} duration={3000}>
                <p className="font-semibold mt-2 text-[#262422]">[Project Mata Kuliah]</p>
              </Reveal>
              <Reveal direction="right" delay={0} duration={4000}>
                <p className="mx-auto mt-5 max-w-md text-[#262422] md:mx-0">Kajian identifikasi aliran desain pada objek JPOS Pinisi, Karet Sudirman, Jakarta.</p>
              </Reveal>
            </div>

            {/* Grid gambar */}
            <Reveal direction="up" delay={0} duration={4000}>
              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
                <div className="mx-auto w-[80%] overflow-hidden  p-3  bg-white  transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/artikel-1-1.webp" alt="artikel-1-1" width={1200} height={1500} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
                <div className="mx-auto w-[80%] overflow-hidden  p-3  bg-white  transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/artikel-1-2.webp" alt="artikel-1-2" width={1200} height={1500} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
              </div>
            </Reveal>
          </article>

          {/* Karya 8: Poster Literasi */}
          <article className="text-[#262422] grid items-start gap-10 md:grid-cols-2 md:gap-14">
            {/* Teks */}
            <div className="text-center md:text-left">
              <Reveal direction="left" delay={0} duration={2000}>
                <h3 className="text-3xl font-bold ">Poster Literasi</h3>
              </Reveal>
              <Reveal direction="left" delay={0} duration={3000}>
                <p className="font-semibold mt-2 text-[#262422]">[Project Mata Kuliah]</p>
              </Reveal>
              <Reveal direction="left" delay={0} duration={4000}>
                <p className="mx-auto mt-5 max-w-md text-[#262422] md:mx-0">Poster metafora mengangkat tema literasi.</p>
              </Reveal>
            </div>

            {/* Grid gambar */}
            <Reveal direction="up" delay={0} duration={4000}>
              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
                <div className="mx-auto w-[80%] overflow-hidden  p-3  bg-white  transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src="/images/poster-metafora.webp" alt="poster-metafora" width={1200} height={1500} sizes="(min-width: 768px) 25vw, 100vw" className="h-auto w-full object-contain" />
                </div>
              </div>
            </Reveal>
          </article>
        </div>
      </div>
      {/* Footer*/}
      <SectionFooter centerText="Jakarta, Indonesia" rightText="04" />
    </section>
  );
}
