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

export function Hero({
  slides,
  slideLabel = "Show slide {n}",
}: {
  slides: HeroSlide[];
  slideLabel?: string;
}) {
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
  const photographic = Boolean(slide.image);

  return (
    <section
      className={`relative text-white ${photographic ? "min-h-[70vh] bg-[#1c1c1c] md:min-h-[calc(100vh-62px)]" : "min-h-[32rem] bg-[#8c4a32] md:min-h-[36rem]"}`}
    >
      {slides.map((item, dot) =>
        item.image ? (
          <Image
            key={item.image}
            src={item.image}
            alt={dot === index ? item.alt : ""}
            fill
            priority={dot === 0}
            aria-hidden={dot === index ? undefined : true}
            className={`object-cover transition-opacity duration-700 ${dot === index ? "opacity-100" : "opacity-0"}`}
            sizes="100vw"
          />
        ) : null,
      )}
      {photographic ? <div className="absolute inset-0 bg-black/25" /> : null}
      <Link
        href={slide.href}
        className={`relative flex flex-col items-center justify-center px-6 text-center text-white ${photographic ? "min-h-[70vh] md:min-h-[calc(100vh-62px)]" : "min-h-[32rem] md:min-h-[36rem]"}`}
      >
        {photographic ? null : (
          <img src="/mark.jpg" alt="" className="mb-8 h-24 w-24 rounded-full object-cover" />
        )}
        <p className="display text-[clamp(2.2rem,4vw,3.4rem)]">{slide.title}</p>
        <p className="mt-4 text-base font-medium tracking-[0.14em]">{slide.kicker}</p>
      </Link>
      {count > 1 ? (
        <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3">
          {slides.map((item, dot) => (
            <button
              key={item.href + item.title}
              type="button"
              aria-label={slideLabel.replace("{n}", String(dot + 1))}
              aria-current={dot === index ? "true" : undefined}
              className={`h-2 w-2 rounded-full border border-white ${dot === index ? "bg-white" : "bg-transparent"}`}
              onClick={() => setIndex(dot)}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
