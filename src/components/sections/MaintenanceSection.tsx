"use client";

import Image from "next/image";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { maintenance, phone } from "@/data/site-content";

export default function MaintenanceSection() {
  const [bgSrc, setBgSrc] = useState("/images/maintenance-bg.jpg");

  return (
    <section id="maintenance" className="band paper relative isolate overflow-hidden">
      <Image
        src={bgSrc}
        alt=""
        fill
        unoptimized
        sizes="100vw"
        aria-hidden="true"
        onError={() => setBgSrc("/identity/repair.webp")}
        className="object-cover opacity-15 -z-20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none bg-gradient-to-l from-[#F2EFE9]/95 via-[#F2EFE9]/90 to-[#F2EFE9]/75"
      />
      <div className="wrap split relative z-10">
        <div>
          <h2>{maintenance.title}</h2>
          <p>{maintenance.description}</p>
          <p>{maintenance.branches.join("　/　")}</p>
          <div className="actions">
            <a className="pill primary" href={maintenance.whatsapp}>
              <MessageCircle size={20} />
              تواصل مع الصيانة
            </a>
            <a dir="ltr" href={"tel:" + phone}>
              {phone}
            </a>
          </div>
        </div>
        <Image
          className="repair-photo"
          src="/identity/repair.webp"
          width={840}
          height={560}
          sizes="(max-width:720px) 90vw, 45vw"
          alt="فحص لوحة إلكترونية بمسبارَي قياس"
        />
      </div>
    </section>
  );
}
