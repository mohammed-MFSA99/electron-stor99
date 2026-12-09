"use client";

import Image from "next/image";
import { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { vendors } from "@/data/site-content";

const LOGO_MAP: { match: string[]; src: string }[] = [
  { match: ["arduino"], src: "/partners/arduino.png" },
  { match: ["espressif", "esp32"], src: "/partners/espressif.png" },
  { match: ["raspberry"], src: "/partners/raspberry-pi.png" },
  { match: ["stmicroelectronics", "stm"], src: "/partners/stmicroelectronics.png" },
  { match: ["texas", "ti"], src: "/partners/texas-instruments.png" },
  { match: ["mean well", "meanwell"], src: "/partners/mean-well.png" },
];

function getVendorLogo(name: string): string | null {
  const normalized = name.toLowerCase();
  const found = LOGO_MAP.find((entry) =>
    entry.match.some((key) => normalized.includes(key))
  );
  return found ? found.src : null;
}

function VendorBadge({ name }: { name: string }) {
  const [hidden, setHidden] = useState(false);
  const logoSrc = getVendorLogo(name);

  return (
    <li className="shrink-0 inline-flex items-center gap-2.5 bg-white border border-[#14213d]/15 rounded-2xl px-4 py-2 shadow-2xs">
      {logoSrc && !hidden && (
        <Image width={84} height={30}
          src={logoSrc}
          alt=""
          onError={() => setHidden(true)}
          className="h-5 w-auto max-w-[84px] object-contain shrink-0"
          loading="lazy"
        />
      )}
      <span className="font-semibold text-xs sm:text-sm text-[#14213D] whitespace-nowrap">
        {name}
      </span>
    </li>
  );
}

export default function VendorMarquee() {
  const { products } = useStore();
  const names = vendors.filter((_, index) => products.some(product =>
    LOGO_MAP[index].match.some(key => product.slug.startsWith(key + "-"))
  ));
  if (!names.length) return null;
  return <section className="band canvas"><div className="wrap">
    <h2>علامات في الكتالوج</h2>
    <ul className="vendor-grid">{names.map(name => <VendorBadge key={name} name={name} />)}</ul>
  </div></section>;
}
