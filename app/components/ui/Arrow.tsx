"use client";

import { useRef } from "react";

export default function Arrow() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleClick = () => {
    if (audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.log("Audio gagal diputar:", err);
      });
    }

    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/audio/bgm.mp3" preload="auto" />

      <button
        onClick={handleClick}
        aria-label="Scroll ke Tentang Saya"
        className="mt-12 inline-flex animate-bounce cursor-pointer items-center justify-center rounded-full border-2 border-[#262422] p-2 text-[#262422] transition hover:border-[#C86D51] hover:bg-[#C86D51] hover:text-white"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
          <path fillRule="evenodd" d="M12 2.25a.75.75 0 0 1 .75.75v16.19l2.47-2.47a.75.75 0 1 1 1.06 1.06l-3.75 3.75a.75.75 0 0 1-1.06 0l-3.75-3.75a.75.75 0 1 1 1.06-1.06l2.47 2.47V3a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
        </svg>
      </button>
    </>
  );
}
