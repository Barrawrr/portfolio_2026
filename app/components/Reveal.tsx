// components/Reveal.tsx
"use client";

import { useEffect, useRef, useState } from "react";

type Direction = "up" | "down" | "left" | "right" | "zoom";

interface RevealProps {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number; // dalam milidetik (ms)
  duration?: number; // dalam milidetik (ms)
  className?: string;
}

export function Reveal({ children, direction = "up", delay = 0, duration = 700, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); // Hanya animasi sekali
        }
      },
      { threshold: 0.15 }, // Muncul saat 15% elemen masuk layar
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Posisi awal sebelum elemen muncul
  const hiddenStyles: Record<Direction, string> = {
    up: "opacity-0 translate-y-12",
    down: "opacity-0 -translate-y-12",
    left: "opacity-0 translate-x-12",
    right: "opacity-0 -translate-x-12",
    zoom: "opacity-0 scale-90",
  };

  // Posisi akhir saat elemen muncul
  const visibleStyles = "opacity-100 translate-y-0 translate-x-0 scale-100";

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
      className={`transition-all ease-out will-change-transform ${isVisible ? visibleStyles : hiddenStyles[direction]} ${className}`}
    >
      {children}
    </div>
  );
}
