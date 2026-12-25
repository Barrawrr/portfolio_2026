"use client";

export default function PixelPet({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative w-full overflow-hidden border-b border-[#262422]/20 pb-1">
      <img src={src} alt={alt} className="relative h-8 w-auto animate-walk" style={{ imageRendering: "pixelated" }} />
    </div>
  );
}
