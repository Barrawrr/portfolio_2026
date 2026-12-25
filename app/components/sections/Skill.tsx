import Chip from "@/app/components/ui/Chip";
import SectionFooter from "@/app/components/sections/SectionFooter";
import PixelPet from "@/app/components/ui/PixelPet";

const skills = [
  {
    title: "Desain",
    items: ["Identity Brand", "Editorial", "Poster", "Packaging"],
  },
  {
    title: "Produksi",
    items: ["Editing Foto", "Fotografi Produk", "Media Publikasi"],
  },
];

const platforms = ["Whatsapp", "Instagram", "Facebook"];

const tools = [
  {
    title: "Desain & Video",
    items: ["Indesign", "Illustrator", "Photoshop", "After Efefct", "Premier Pro"],
  },
  {
    title: "Asisten AI",
    items: ["Claude", "Gemini"],
  },
];

function Group({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-sm text-[#262422]">{title}</p>
      <div className="mt-3 flex flex-wrap gap-3">
        {items.map((label) => (
          <Chip key={label} label={label} />
        ))}
      </div>
    </div>
  );
}

export default function Skill() {
  return (
    <section id="skill" className="scroll-mt-6  px-6 pt-20 flex flex-col">
      {" "}
      <PixelPet src="/images/pets/rubah-jalan.gif" alt="rubah-piksel" />
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-3xl font-bold text-[#C86D51] text-center sm:text-5xl md:text-left">
          Keahlian <span className="text-[#262422]">+</span> Alat
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Kiri */}
          <div className="space-y-10">
            <div>
              <p className=" text-xs font-bold uppercase tracking-[0.3em] text-[#262422]">Keahlian</p>
              <div className="mt-5 space-y-6">
                {skills.map((group) => (
                  <Group key={group.title} title={group.title} items={group.items} />
                ))}
              </div>
            </div>

            <div>
              <p className="text-[#262422] text-xs font-bold uppercase tracking-[0.3em]">Platform</p>
              <div className="mt-5">
                <Group title="Aktif di" items={platforms} />
              </div>
            </div>
          </div>

          {/* Kanan */}
          <div className="self-start rounded-3xl border-2 border-[#262422] bg-[#F6F2EB]  p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#262422]">Alat</p>
            <div className="mt-5 space-y-6">
              {tools.map((group) => (
                <Group key={group.title} title={group.title} items={group.items} />
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Footer*/}
      <SectionFooter centerText="Jakarta, Indonesia" rightText="03" />
    </section>
  );
}
