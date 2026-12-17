"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export type HeroSlide = {
  href: string;
  kicker: string;
  title: string;
  image: string | null;
  alt: string;
};

export function Hero({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const count = slides.length;

  useEffect(() => {
    if (count < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [count]);

  const slide = slides[index] ?? slides[0];
  if (!slide) return null;

  return (
    <section className="relative min-h-[70vh] bg-[#1c1c1c] text-white md:min-h-[calc(100vh-62px)]">
      {slide.image ? (
        <Image src={slide.image} alt={slide.alt} fill priority className="object-cover" sizes="100vw" />
      ) : (
        <div className="absolute inset-0 bg-[#8c4a32]" />
      )}
      <div className="absolute inset-0 bg-black/25" />
      <Link
        href={slide.href}
        className="relative flex min-h-[70vh] flex-col items-center justify-center px-6 text-center text-white md:min-h-[calc(100vh-62px)]"
      >
        <p className="display text-[clamp(2.2rem,4vw,3.4rem)]">{slide.title}</p>
        <p className="mt-4 text-base font-medium tracking-[0.14em]">{slide.kicker}</p>
      </Link>
      {count > 1 ? (
        <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3">
          {slides.map((item, dot) => (
            <button
              key={item.href + item.title}
              type="button"
              aria-label={`Show slide ${dot + 1}`}
              aria-current={dot === index}
              className={`h-2 w-2 rounded-full border border-white ${dot === index ? "bg-white" : "bg-transparent"}`}
              onClick={() => setIndex(dot)}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
