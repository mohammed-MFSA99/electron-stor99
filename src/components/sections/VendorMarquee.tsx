"use client";

import Image from "next/image";
import { useState } from "react";
import { vendors } from "@/data/site-content";

const LOGO_MAP: { match: string[]; src: string }[] = [
  { match: ["arduino"], src: "/partners/arduino.png" },
  { match: ["espressif", "esp32"], src: "/partners/espressif.png" },
  { match: ["raspberry"], src: "/partners/raspberry-pi.png" },
  { match: ["stmicroelectronics", "stm"], src: "/partners/stmicroelectronics.png.webp" },
  { match: ["texas", "ti"], src: "/partners/texas-instruments.png.webp" },
  { match: ["mean well", "meanwell"], src: "/partners/mean-well.png.jpeg" },
];

function getVendorLogo(name: string): string | null {
  const normalized = name.toLowerCase();
  const found = LOGO_MAP.find((entry) =>
    entry.match.some((key) => normalized.includes(key))
  );
  return found ? found.src : null;
}

function VendorCard({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);
  const logoSrc = getVendorLogo(name);

  return (
    <li className="shrink-0">
      <div className="group/vendor relative overflow-hidden w-44 h-28 sm:w-48 sm:h-32 rounded-2xl bg-white border border-[#14213D]/12 shadow-xs flex items-center justify-center p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF6B1A] hover:shadow-md">
        <span
          aria-hidden="true"
          className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-[#FF6B1A]/10 text-[#FF6B1A] text-xs grid place-items-center opacity-0 scale-75 transition-all duration-300 group-hover/vendor:opacity-100 group-hover/vendor:scale-100"
        >
          ★
        </span>

        {logoSrc && !failed ? (
          <Image
            width={140}
            height={64}
            unoptimized
            src={logoSrc}
            alt={name}
            onError={() => setFailed(true)}
            className="max-h-14 sm:max-h-16 w-auto max-w-full object-contain transition-transform duration-300 group-hover/vendor:scale-105"
            loading="lazy"
          />
        ) : (
          <span className="font-bold text-sm sm:text-base text-[#14213D] text-center leading-snug transition-transform duration-300 group-hover/vendor:scale-105">
            {name}
          </span>
        )}

        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 bg-[#FF6B1A] scale-x-0 origin-center transition-transform duration-300 group-hover/vendor:scale-x-100"
        />
      </div>
    </li>
  );
}

export default function VendorMarquee() {
  if (!vendors.length) return null;
  return (
    <section className="band canvas group/marquee">
      <div className="wrap text-center mb-8">
        <h2>علامات تجارية عالمية</h2>
        <p className="text-[#14213D]/70 text-sm sm:text-base max-w-xl mx-auto">
          نوفر قطعًا أصلية من أبرز الشركات المصنّعة عالميًا لضمان جودة وثبات مشاريعك الإلكترونية.
        </p>
      </div>
      <div className="marquee py-4">
        <div className="marquee-track group-hover/marquee:[animation-play-state:paused] hover:[animation-play-state:paused]">
          <ul className="items-center gap-4 sm:gap-6 px-2 sm:px-3">
            {vendors.map((name) => (
              <VendorCard key={name} name={name} />
            ))}
          </ul>
          <ul aria-hidden="true" className="items-center gap-4 sm:gap-6 px-2 sm:px-3">
            {vendors.map((name) => (
              <VendorCard key={`dup-${name}`} name={name} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
