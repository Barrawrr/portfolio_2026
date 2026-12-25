// components/SectionFooter.tsx
interface SectionFooterProps {
  centerText?: string;
  rightText?: string;
}

export default function SectionFooter({ rightText = "01 / HERO" }: SectionFooterProps) {
  return (
    <div className="mt-aut max-w-7xl mx-auto  w-full flex items-center justify-between pt-8 text-[10px] md:text-xs tracking-widest uppercase font-medium opacity-70">
      {/* Kiri */}
      <span className="font-display font-medium text-[#262422]">Portfolio 2026</span>

      {/* Kanan */}
      <span className="font-display font-medium text-[#262422] ">{rightText}</span>
    </div>
  );
}
