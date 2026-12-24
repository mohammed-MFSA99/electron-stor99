"use client";

import { useEffect, useRef, useState } from "react";
import { inView } from "motion";
import { animate } from "motion/mini";
import { useStore } from "@/context/StoreContext";

import Image from "next/image";
import { usd } from "@/lib/whatsapp";
import { assemblyTotal } from "@/lib/assembly-parts";
import { generatedAssemblySchema } from "@/lib/assembler-schema";
import type { AssemblerResponse, Preset } from "@/types/elektron";
import AssemblyResult from "./AssemblyResult";

const examples = ["نظام ري ذكي بمضخة مياه صغيرة", "شاشة تعرض حرارة الغرفة ورطوبتها"];
type Selection = { prompt: string; bundle: AssemblerResponse };

export default function AiAssemblerSection() {
  const lab = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = lab.current;
    if (!root) return;
    const params = new URLSearchParams(window.location.search);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || params.get("labMotion") === "off") return;
    const desktop = matchMedia("(min-width: 64rem)");
    const cleanup: (() => void)[] = [];
    function reveal(element: Element) {
      const wide = desktop.matches;
      const part = element.getAttribute("data-lab");
      const side = part === "input" ? 1 : part === "projects" ? -1 : 0;
      const index = Number(element.getAttribute("data-order") || 0);
      const [distance, duration, delay] =
        part === "title" ? [wide ? 18 : 12, .65, 0] :
        part === "description" ? [12, .55, .09] :
        side ? [16, wide ? .7 : .5, wide ? .14 : .04] :
        part === "preset" ? [10, .45, wide ? .32 + index * .09 : .06] :
        [8, .45, wide ? .32 : .08];
      const start = wide && side ? `translateX(${side * 24}px)` : `translateY(${distance}px)`;
      const entry = animate(element, { opacity: [0, 1], transform: [start, "none"] },
        { duration, delay, ease: [.22, 1, .36, 1] });
      cleanup.push(() => entry.cancel());
    }
    const stop = inView(root.querySelectorAll("[data-lab]"), reveal, { amount: .08 });
    function dispose() {
      stop();
      cleanup.splice(0).forEach(cancel => cancel());
      reduced.removeEventListener("change", dispose);
    }
    reduced.addEventListener("change", dispose);
    return dispose;
  }, []);
  const { products, presets } = useStore();
  const [prompt, setPrompt] = useState("");
  const [selected, setSelected] = useState<Selection | null>(null);
  const [presetId, setPresetId] = useState("");
  const [busy, setBusy] = useState(false);
  const [signalEnabled, setSignalEnabled] = useState(true);
  const [error, setError] = useState("");
  const pending = useRef<AbortController | null>(null);
  useEffect(() => () => pending.current?.abort(), []);

  function choosePreset(preset: Preset) {
    pending.current?.abort();
    setBusy(false);
    setError("");
    setPresetId(preset.id);
    setSelected({
      prompt: preset.prompt,
      bundle: { ...preset, is_verified_preset: true, needs_review: false, total_usd: assemblyTotal(preset.items, products) },
    });
  }

  async function assemble(idea: string) {
    const description = idea.trim();
    if (description.length < 3 || description.length > 500) {
      setError("اكتب وصفًا من ٣ إلى ٥٠٠ حرف."); return;
    }
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    setSignalEnabled(new URLSearchParams(window.location.search).get("labSignal") !== "off");
    setBusy(true);
    setSelected(null);
    setPresetId("");
    setError("");
    try {
      const response = await fetch("/api/assemble", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: description }), signal: controller.signal,
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) throw new Error(typeof data?.error === "string" && data.error.trim()
        ? data.error : "تعذّر الحصول على رد من المساعد. أعد المحاولة.");
      const parsed = generatedAssemblySchema.safeParse(data);
      if (!parsed.success) throw new Error("وصل رد غير مكتمل من المساعد. أعد توليد قائمة القطع.");
      if (!controller.signal.aborted) setSelected({ prompt: description, bundle: parsed.data });
    } catch (cause) {
      if (!controller.signal.aborted) setError(cause instanceof TypeError || !(cause instanceof Error)
        ? "تعذّر الاتصال بالمساعد. جرّب حزمة جاهزة أو أعد المحاولة." : cause.message);
    } finally {
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  return (
    <section
      ref={lab}
      className="band project-lab relative isolate overflow-hidden bg-[#14213D] text-[#F2EFE9] py-16 sm:py-24"
      id="ai-assembler"
      aria-labelledby="assembler-title"
    >
      <div className="wrap relative z-10">
        <div className="text-center mb-10 sm:mb-12">
          <h2 data-lab="title" id="assembler-title" className="text-3xl! sm:text-4xl! font-bold text-[#F2EFE9] mt-0! mb-0!">
            مساعد تجميع المشاريع
          </h2>
          <p data-lab="description" className="text-[#F2EFE9]/80 text-sm sm:text-base max-w-2xl mx-auto mt-2.5 leading-relaxed">
            صف فكرتك، وسيتولى المساعد فحص التوافق الكهربائي، تقدير التكلفة، وإعداد قائمة القطع وخريطة التوصيل فوراً
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div
            role="group"
            data-lab="input"
            aria-labelledby="project-prompt-label"
            className="relative rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <label id="project-prompt-label" htmlFor="project-prompt" className="block text-xl font-bold text-[#F2EFE9] mb-3">
                أيش ناوي تسوّي؟
              </label>
              <textarea
                id="project-prompt"
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                minLength={3}
                maxLength={500}
                required
                placeholder="صِف الفكرة، واللوحة وجهد التغذية إذا تعرفهما."
                rows={4}
                className="w-full min-h-[135px] resize-none duration-200 bg-[#0F192E]/85 border border-white/12 p-4 text-[#F2EFE9] placeholder:text-[#F2EFE9]/45 focus:outline-none focus:border-[#FF6B1A]/70 transition-colors"
              />
              <div data-lab="examples" className="flex flex-wrap gap-2 mt-4">
                {examples.map(example => {
                  const isChipActive = !presetId && prompt === example;
                  return (
                    <button
                      key={example}
                      type="button"
                      aria-pressed={isChipActive}
                      disabled={busy}
                      onClick={() => {
                        setPrompt(example);
                        void assemble(example);
                      }}
                      className={`min-h-11 px-3.5 py-1.5 text-xs sm:text-sm border transition-all duration-200 disabled:opacity-60 disabled:cursor-default ${
                        isChipActive
                          ? "bg-[#FF6B1A]/15 border-[#FF6B1A]/70 text-[#FF6B1A] font-semibold"
                          : "bg-white/[0.04] border-white/12 text-[#F2EFE9]/80 hover:border-white/30 hover:text-[#F2EFE9]"
                      }`}
                    >
                      {example}
                    </button>
                  );
                })}
              </div>
            </div>

            <div data-lab="submit" className="mt-6 relative">
              <button
                type="button"
                disabled={busy}
                aria-busy={busy}
                onClick={() => void assemble(prompt)}
                className="w-full h-12 bg-[#FF6B1A] text-[#14213D] font-bold hover:bg-[#FF7F36] active:bg-[#E85D0E] transition-colors duration-200 inline-flex items-center justify-center gap-2 disabled:cursor-wait"
              >
                {busy ? "جارٍ تجهيز قائمة القطع…" : "جمع قطع مشروعي"}
              </button>
              {busy && signalEnabled && <span aria-hidden="true" className="lab-signal" />}
              <span role="status" className="sr-only">
                {busy ? "جارٍ تجهيز قائمة القطع" : ""}
              </span>
              {error && (
                <div className="mt-4 rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-100 flex flex-wrap items-center justify-between gap-3">
                  <p role="alert" className="m-0 leading-relaxed">{error}</p>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void assemble(prompt)}
                    className="shrink-0 min-h-11 duration-200 border border-white/25 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#F2EFE9] hover:bg-white/10 transition-colors disabled:opacity-60"
                  >
                    إعادة المحاولة
                  </button>
                </div>
              )}
            </div>
          </div>

          <div data-lab="projects" className="rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-md p-6 sm:p-7 flex flex-col">
            <h3 className="text-xl! font-bold text-[#F2EFE9] m-0!">مشاريع جاهزة للتجربة</h3>
            <p className="text-sm text-[#F2EFE9]/75 mt-1 mb-4">
              اختَر مشروعًا لعرض قطعه وتكلفته وخريطة توصيله.
            </p>
            <div className="grid gap-3">
              {presets.map((preset, index) => {
                const isActive = preset.id === presetId;
                return (
                  <button
                    key={preset.id}
                    data-lab="preset"
                    data-order={index}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => choosePreset(preset)}
                    className={`w-full text-start p-4 border transition-all duration-200 flex flex-col gap-3 ${
                      isActive
                        ? "border-[#FF6B1A]/70 bg-[#FF6B1A]/[0.07]"
                        : "bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.05]"
                    }`}
                  >
                    <span className="flex items-center gap-2 flex-wrap" aria-hidden="true">
                      {preset.items.slice(0, 3).map(item => {
                        const part = products.find(p => p.id === item.product_id);
                        return part && (
                          <span key={part.id} className="w-11 h-11 rounded-xl bg-white p-1 grid place-items-center overflow-hidden shrink-0">
                            <Image src={part.image_url} width={40} height={40} alt="" className="w-full h-full object-contain" />
                          </span>
                        );
                      })}
                    </span>
                    <div className="flex items-center justify-between gap-3 flex-wrap w-full">
                      <div>
                        <strong className="block text-base font-bold text-[#F2EFE9]">{preset.title}</strong>
                        <small className="text-xs sm:text-sm text-[#F2EFE9]/75">
                          {preset.level} · <bdi className="text-[#FF6B1A] font-semibold">{usd(assemblyTotal(preset.items, products))}</bdi>
                        </small>
                      </div>
                      <span
                        className={`inline-flex items-center rounded-[var(--control-radius)] px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          isActive ? "bg-[#FF6B1A] text-[#F2EFE9]" : "bg-white/10 text-[#F2EFE9]/90"
                        }`}
                      >
                        استعرض المشروع ←
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {selected && (
          <AssemblyResult
            key={presetId || selected.prompt}
            result={selected.bundle}
            prompt={selected.prompt}
            onClose={() => { setSelected(null); setPresetId(""); }}
          />
        )}
      </div>
    </section>
  );
}
