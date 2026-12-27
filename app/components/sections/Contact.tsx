import Image from "next/image";

export default function Contact() {
  return (
    <section id="contact" className=" scroll-mt-6 pt-36 pb-32 ">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-center text-3xl font-bold text-[#C86D51] sm:text-5xl md:text-left">Hubungi Saya</h2>

        <div className="mt-10 gap-24 grid grid-cols-1 md:grid-cols-2">
          {/* Kiri */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <h4 className="text-[#262422] text4xl font-bold font-sans">Posisi yang dilamar </h4>
            <span className="block text-[#262422]">Desainer Editorial</span>
            <ul className="mt-6 flex flex-col gap-2 text-sm">
              <li className="flex items-center justify-center gap-2 md:justify-start">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 shrink-0">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                  />
                </svg>
                <span className="text-[#262422]">akbarazkila@gmail.com</span>
              </li>

              <li className="flex items-center justify-center gap-2 md:justify-start">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-6 shrink-0">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 9.563C9 9.252 9.252 9 9.563 9h4.874c.311 0 .563.252.563.563v4.874c0 .311-.252.563-.563.563H9.564A.562.562 0 0 1 9 14.437V9.564Z" />
                </svg>
                <span className="text-[#262422]">@ak_bara_faz</span>
              </li>
            </ul>
          </div>

          {/* Kanan */}
          <div className="order-1 md:order-2 mx-auto w-80 max-w-full overflow-hidden md:mx-auto">
            <div className="relative aspect-4/5 rounded-lg p-3 pb-6 border ">
              <Image src="/images/pas.webp" alt="Foto-Akbar" fill sizes="256px" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
