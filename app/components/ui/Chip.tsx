type Tone = "light" | "dark";

// light = dipakai di background terang, dark = dipakai di background gelap
const tones: Record<Tone, string> = {
  light: "border-neutral-800 text-neutral-800 hover:bg-neutral-800 hover:text-neutral-100",
  dark: "border-neutral-200 text-neutral-200 hover:bg-neutral-200 hover:text-neutral-800",
};

export default function Chip({ label, tone = "light" }: { label: string; tone?: Tone }) {
  return <span className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${tones[tone]}`}>{label}</span>;
}
