"use client";

import Image from "next/image";
import { useState } from "react";
import { BadgeCheck, Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { vendors } from "@/data/site-content";

const LOGO_MAP: { match: string[]; src: string; wide: boolean }[] = [
  { match: ["arduino"], src: "/partners/arduino.png", wide: true },
  { match: ["espressif", "esp32"], src: "/partners/espressif.png", wide: true },
  { match: ["raspberry"], src: "/partners/raspberry-pi.png", wide: true },
  { match: ["stmicroelectronics", "stm"], src: "/partners/stmicroelectronics.png.webp", wide: false },
  { match: ["texas", "ti"], src: "/partners/texas-instruments.png.webp", wide: true },
  { match: ["mean well", "meanwell"], src: "/partners/mean-well.png.jpeg", wide: false },
];

const SLIDE_ITEMS = [...vendors, ...vendors];

function getVendorLogo(name: string): { src: string; wide: boolean } | null {
  const normalized = name.toLowerCase();
  const found = LOGO_MAP.find((entry) =>
    entry.match.some((key) => normalized.includes(key))
  );
  return found ? { src: found.src, wide: found.wide } : null;
}

function VendorCard({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);
  const logo = getVendorLogo(name);

  return (
    <div
      tabIndex={0}
      className="group relative h-44 sm:h-48 rounded-2xl bg-white border border-[#14213D]/[0.04] shadow-[0_4px_20px_-2px_rgba(20,33,61,0.05),0_1px_3px_rgba(20,33,61,0.03)] px-5 py-5 flex items-center justify-center overflow-hidden transition-all duration-300 ease-out md:hover:-translate-y-1.5 md:hover:border-[#14213D]/10 md:hover:shadow-[0_18px_36px_-8px_rgba(20,33,61,0.11)] focus-visible:outline-2 focus-visible:outline-[#FF6B1A]"
    >
      <Star
        aria-hidden="true"
        className="w-4 h-4 fill-[#FF6B1A] text-[#FF6B1A] absolute top-3.5 left-3.5 opacity-100 scale-100 md:opacity-0 md:scale-75 transition-all duration-300 ease-out md:group-hover:opacity-100 md:group-hover:scale-100 md:group-focus-visible:opacity-100 md:group-focus-visible:scale-100"
      />

      <div
        className={`w-[80%] h-[68%] flex items-center justify-center ${
          logo?.wide ? "scale-110" : "scale-100"
        }`}
      >
        {logo && !failed ? (
          <Image
            width={180}
            height={96}
            unoptimized
            src={logo.src}
            alt={name}
            onError={() => setFailed(true)}
            className="max-h-20 sm:max-h-24 max-w-full w-auto h-auto object-contain grayscale-0 opacity-100 md:grayscale md:opacity-75 transition-all duration-300 ease-out md:group-hover:grayscale-0 md:group-hover:opacity-100 md:group-hover:scale-105 md:group-focus-visible:grayscale-0 md:group-focus-visible:opacity-100 md:group-focus-visible:scale-105"
            loading="lazy"
          />
        ) : (
          <span className="font-bold text-sm sm:text-base text-[#14213D] md:text-[#14213D]/75 text-center leading-snug transition-all duration-300 ease-out md:group-hover:text-[#14213D] md:group-hover:scale-105 md:group-focus-visible:text-[#14213D] md:group-focus-visible:scale-105">
            {name}
          </span>
        )}
      </div>

      <span
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-[3.5px] rounded-full bg-[#FF6B1A] scale-x-100 opacity-100 md:scale-x-0 md:opacity-0 transition-all duration-300 ease-out md:group-hover:scale-x-100 md:group-hover:opacity-100 md:group-focus-visible:scale-x-100 md:group-focus-visible:opacity-100"
      />
    </div>
  );
}

export default function VendorMarquee() {
  if (!vendors.length) return null;

  return (
    <section
      className="bg-gradient-to-b from-white via-[#FAF8F5] to-[#F2EFE9]/55 border-t border-[#14213D]/8 border-b border-[#14213D]/10 py-16 sm:py-24"
      aria-label="علامات تجارية عالمية"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center justify-center gap-2.5 mb-2">
            <BadgeCheck className="w-7 h-7 text-[#FF6B1A] shrink-0" strokeWidth={2} aria-hidden="true" />
            <h2 className="m-0!">علامات تجارية عالمية</h2>
          </div>
          <p className="text-[#14213D]/70 text-sm sm:text-base max-w-xl mx-auto">
            نوفر قطعًا أصلية من أبرز الشركات المصنّعة عالميًا لضمان جودة وثبات مشاريعك الإلكترونية.
          </p>
        </div>
      </div>

      <div className="relative w-full px-3 sm:px-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-3 md:w-20 bg-gradient-to-l from-[#FAF8F5] via-[#FAF8F5]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-3 md:w-20 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/75 to-transparent"
        />
        <Swiper
          modules={[Autoplay]}
          dir="rtl"
          loop={true}
          grabCursor={true}
          speed={1150}
          autoplay={{
            delay: 3200,
            reverseDirection: true,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            0: { slidesPerView: 2, spaceBetween: 14 },
            640: { slidesPerView: 3, spaceBetween: 18 },
            1024: { slidesPerView: 5, spaceBetween: 20 },
          }}
          className="brands-swiper py-7! -my-7!"
        >
          {SLIDE_ITEMS.map((name, slotIndex) => (
            <SwiperSlide key={`${name}-${slotIndex}`}>
              <VendorCard name={name} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
