"use client";

import { useEffect, useRef, useState } from "react";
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
  const { products, presets } = useStore();
  const [prompt, setPrompt] = useState("");
  const [selected, setSelected] = useState<Selection | null>(null);
  const [presetId, setPresetId] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [bgSrc, setBgSrc] = useState("/images/ai-assembler-bg.jpg");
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

  return <section className="band assembler project-lab relative overflow-hidden" id="ai-assembler" aria-labelledby="assembler-title">
    <Image
      src={bgSrc}
      alt=""
      fill
      unoptimized
      sizes="100vw"
      aria-hidden="true"
      onError={() => setBgSrc("/identity/project.webp")}
      className="object-cover opacity-20 -z-20 pointer-events-none"
    />
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 pointer-events-none bg-gradient-to-b from-[#14213D]/95 via-[#14213D]/85 to-[#14213D]/95"
    />
    <div className="wrap relative z-10"><h2 id="assembler-title">مساعد تجميع المشاريع</h2>
      <div className="project-photo" role="img" aria-label="مشروع تجريبي بلوحة أردوينو" /><div className="assembly-inputs">
        <div><h3>مشاريع جاهزة</h3><p>اختَر مشروعًا لعرض قطعه وتكلفته وخريطة توصيله.</p>
          <div className="preset-list">{presets.map(preset => <button key={preset.id}
            aria-pressed={preset.id === presetId} onClick={() => choosePreset(preset)}><span className="preset-parts" aria-hidden="true">{preset.items.slice(0, 3).map(item => { const part = products.find(p => p.id === item.product_id); return part && <Image key={part.id} src={part.image_url} width={54} height={54} alt="" />; })}</span><strong>{preset.title}</strong><small>{preset.level} · <bdi>{usd(assemblyTotal(preset.items, products))}</bdi></small><span>استعرض المشروع ←</span></button>)}</div>
        </div>
        <div role="group" aria-labelledby="project-prompt-label"><label id="project-prompt-label" htmlFor="project-prompt">أيش ناوي تسوّي؟</label>
          <textarea id="project-prompt" value={prompt} onChange={e => setPrompt(e.target.value)} minLength={3} maxLength={500} required
            placeholder="صِف الفكرة، واللوحة وجهد التغذية إذا تعرفهما." rows={3} />
          <div className="example-chips">{examples.map(example => <button key={example} type="button" aria-pressed={prompt === example} disabled={busy} onClick={() => {
            setPrompt(example);
            void assemble(example);
          }}>{example}</button>)}</div>
          <button type="button" className="pill primary" disabled={busy} onClick={() => void assemble(prompt)}>{busy ? "جارٍ تجهيز قائمة القطع…" : "جمّع قطع مشروعي"}</button>
          <span role="status" className="sr-only">{busy ? "جارٍ تجهيز قائمة القطع" : ""}</span>
          {error && <div className="assembly-error">
            <p role="alert">{error}</p>
            <button type="button" className="pill outline" disabled={busy} onClick={() => void assemble(prompt)}>إعادة المحاولة</button>
          </div>}
        </div>
      </div>
      {selected && <AssemblyResult key={presetId || selected.prompt} result={selected.bundle} prompt={selected.prompt} />}
    </div>
  </section>;
}
