"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate } from "motion/mini";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import styles from "./HeroSection.module.css";
const SLIDE_MS = 7000;
const SLIDES = [
  {
    src: "/identity/bench.webp",
    alt: "لوحات تحكّم وشاشة ولوحة تجارب على طاولة العمل",
  },
  {
    src: "/carousel-hero/hero-slide-2.jpg",
    alt: "مكونات إلكترونية وحساسات جاهزة للتجميع",
  },
  {
    src: "/carousel-hero/hero-slide-3.jpg",
    alt: "طاولة فحص وقياس للوحات والدوائر الإلكترونية",
  },
  {
    src: "/carousel-hero/hero-slide-4.jpg",
    alt: "لوحة إلكترونية متكاملة ومقاومات دقيقة",
  },
] as const;

export default function HeroSection({ motionEnabled = true }: { motionEnabled?: boolean }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState<number | null>(null);

  const progress = useRef<HTMLSpanElement>(null);
  const trust = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const next = () => {
      setPrevSlide(activeSlide);
      setActiveSlide((activeSlide + 1) % SLIDES.length);
    };
    if (!motionEnabled) {
      const timer = setTimeout(next, 5500);
      return () => clearTimeout(timer);
    }

    const bar = progress.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    // One clock drives both the indicator and the slide change.
    const clock = animate(bar, { transform: ["scaleX(1)", "scaleX(0)"] },
      { duration: SLIDE_MS / 1000, ease: "linear" });
    const sync = () => {
      bar.hidden = reduced.matches;
      if (document.hidden || reduced.matches) clock.pause();
      else clock.play();
    };
    let current = true;
    clock.then(() => { if (current) next(); });
    // Wait only for the remaining CSS entrance, even when hydration is late.
    const entrance = trust.current?.getAnimations() ?? [];
    if (entrance.length) {
      clock.pause();
      Promise.allSettled(entrance.map(a => a.finished)).then(() => { if (current) sync(); });
    } else sync();
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      current = false;
      clock.cancel();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [activeSlide, motionEnabled]);

  function selectSlide(index: number) {
    if (index === activeSlide) return;
    setPrevSlide(activeSlide);
    setActiveSlide(index);
  }

  return (
    <section className={`${motionEnabled ? styles.reveal : ""} hero relative isolate overflow-hidden bg-[#14213D] text-[#F2EFE9] pt-32 pb-16 md:pt-40 md:pb-28`}>
      <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
        {SLIDES.map((slide, index) => {
          const isActive = index === activeSlide;
          const isAnimating = isActive || index === prevSlide;
          return (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={isActive ? slide.alt : ""}
                fill
                preload={index === 0}
                sizes="100vw"
                className={`w-full h-full object-cover object-left md:object-center ${
                  isAnimating ? "hero-ken-burns" : ""
                }`}
              />
            </div>
          );
        })}
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none bg-gradient-to-b from-[#14213D]/90 via-[#14213D]/80 to-[#14213D]/65 md:bg-gradient-to-l md:from-[#14213D]/95 md:via-[#14213D]/75 md:to-[#14213D]/30"
      />

      <div className="wrap relative z-10">
        <div className="max-w-[560px]">
          <h1 className="leading-[1.2] py-1">
            قطع متوافقة
            <br />
            لفكرة <em>مشروعك.</em>
          </h1>
          <p className="lead text-[#F2EFE9]">
            من أول لوحة تحكّم إلى آخر مقاومة. اختَر قطعك، وراجع توافقها وتكلفتها بالدولار قبل ما تطلب.
          </p>
          <div className="actions">
            <a href="#ai-assembler" className="pill primary">
              جمّع مشروعي <ArrowLeft size={20} />
            </a>
            <a href="#catalog" className="pill outline text-[#F2EFE9] hover:bg-white/10 transition-colors">
              تصفّح القطع
            </a>
          </div>

          <div className="mt-8 flex items-center gap-2.5" role="group" aria-label="التحكم بشرائح الهيرو">
            {SLIDES.map((slide, index) => {
              const active = index === activeSlide;
              return (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => selectSlide(index)}
                  aria-label={`عرض الشريحة ${index + 1}`}
                  aria-pressed={active}
                  className={`relative overflow-hidden h-2.5 rounded-full transition-all duration-300 ${
                    active ? "w-8 bg-[#FF6B1A]" : "w-2.5 bg-white/35 hover:bg-white/65"
                  }`}
                >
                  {active && (
                    <span ref={progress} hidden={!motionEnabled} aria-hidden="true"
                      className="absolute inset-0 origin-left bg-[#14213D]/55" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div ref={trust} className="mt-8 md:mt-0 md:absolute md:bottom-0 md:left-0 inline-flex items-center gap-3 rounded-2xl bg-[#14213D]/80 backdrop-blur-md border border-white/15 px-4 py-3 text-[#F2EFE9] shadow-lg">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-[#FF6B1A]/15 text-[#FF6B1A] shrink-0">
            <ShieldCheck size={20} aria-hidden="true" />
          </span>
          <div className="text-xs sm:text-sm leading-snug">
            <strong className="block font-bold">قطع مفحوصة وتوافق مُراجَع</strong>
            <span className="text-[#F2EFE9]/75">تسعير فوري بالدولار ($)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
