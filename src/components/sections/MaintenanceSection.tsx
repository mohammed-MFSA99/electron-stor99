"use client";

import { revealSectionIntro } from './revealSectionIntro';
import Image from "next/image";
import { useEffect, useRef } from "react";
import { inView } from "motion";
import { animate } from "motion/mini";
import { BatteryCharging, CircuitBoard, MapPin, MessageCircle, Phone, Waves } from "lucide-react";
import { maintenance, phone } from "@/data/site-content";

const services = [
  { icon: BatteryCharging, name: "شواحن البطاريات" },
  { icon: Waves, name: "الإنفرترات" },
  { icon: CircuitBoard, name: "اللوحات الإلكترونية" },
];

export default function MaintenanceSection() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (!root || reduced.matches || new URLSearchParams(location.search).get("repairMotion") === "off") return;

    const animations: ReturnType<typeof animate>[] = [];
    const title = root.querySelector("#repair-title");
    const description = title?.nextElementSibling;
    const stopIntro = title && description && inView(title, () => {
      animations.push(...revealSectionIntro(title, description));
    });
    const stop = inView(root.querySelectorAll<HTMLElement>("[data-repair-delay]"), element => {
      const mobile = matchMedia("(max-width: 720px)").matches;
      const photo = element.hasAttribute("data-photo");
      const actions = element.hasAttribute("data-actions");
      const distance = actions ? 8 : mobile ? 10 : 14;
      const delay = Number(element.getAttribute("data-repair-delay"));
      const animation = animate(element, {
        opacity: [actions ? 0.65 : 0, 1],
        transform: [photo ? "scale(0.975)" : `translateY(${distance}px)`, "none"],
      }, {
        duration: photo ? 1.15 : actions ? 0.75 : 0.95,
        delay: mobile ? delay * 0.5 : delay,
        ease: [0.3, 0.65, 0.35, 1],
      });
      animations.push(animation);
      if (actions) {
        if (element.matches(":focus-within")) animation.complete();
        else element.addEventListener("focusin", () => animation.complete(), { once: true, signal: controller.signal });
      }
    });
    const controller = new AbortController();
    function dispose() {
      stopIntro?.();
      stop();
      controller.abort();
      animations.forEach(animation => animation.cancel());
    }
    reduced.addEventListener("change", dispose, { signal: controller.signal });
    return dispose;
  }, []);

  return (
    <section ref={section} id="maintenance" aria-labelledby="repair-title" className="band canvas">
      <div className="wrap split">
        <div>
          <div data-repair-delay="0" className="flex items-center gap-3 text-sm font-bold mb-2">
            <span className="h-1 w-10 rounded-full bg-orange" />خدمات إلكترون
          </div>
          <h2 id="repair-title" className="mb-3!">{maintenance.title}</h2>
          <p className="text-ink/85 text-pretty">جهازك يحتاج فحص أو صيانة؟ أرسل لنا نوع الجهاز ووصف العطل على واتساب، أو زُر أقرب فرع.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-3 mt-5 text-[15px] font-bold">
            {services.map(({ icon: Icon, name }, index) => (
              <li data-repair-delay={0.24 + index * 0.08} key={name} className="flex items-center gap-2">
                <Icon aria-hidden="true" size={21} className="text-orange" />{name}
              </li>
            ))}
          </ul>
          <div data-repair-delay="0.46" className="border-t border-ink/15 mt-6 pt-4">
            <h3 className="text-base! mt-0! mb-2!">فروع الصيانة</h3>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              {maintenance.branches.map(branch => (
                <li key={branch} className="flex items-center gap-1.5">
                  <MapPin aria-hidden="true" size={18} className="text-orange" />{branch}
                </li>
              ))}
            </ul>
          </div>
          <div data-actions data-repair-delay="0.53" className="grid gap-3 mt-6 grid-cols-1 min-[420px]:max-[720px]:grid-cols-2 min-[960px]:grid-cols-2 text-[15px]">
            <a className="pill primary min-h-12! px-3! hover:underline" href={maintenance.whatsapp}>
              <MessageCircle aria-hidden="true" size={20} />تواصل عبر واتساب
            </a>
            <a className="pill min-h-12! px-3! border-2 border-ink hover:bg-ink hover:text-white" href={"tel:" + phone} aria-label={"اتصل بنا " + phone}>
              <Phone aria-hidden="true" size={18} /><bdi dir="ltr">{phone}</bdi>
            </a>
          </div>
        </div>
        <div data-photo data-repair-delay="0" className="relative isolate ms-2 mb-2">
          <div aria-hidden="true" className="absolute -top-2 -right-2 w-1/3 h-1/3 rounded-tr-[24px] border-t-2 border-r-2 border-orange -z-10" />
          <Image className="repair-photo" src="/identity/repair.webp" width={840} height={560}
            sizes="(max-width:720px) 90vw, 45vw" alt="فحص لوحة إلكترونية بمسبارَي قياس" />
        </div>
      </div>
    </section>
  );
}
