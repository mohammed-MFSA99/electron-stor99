import { useState } from "react";
import { Copy, FolderHeart, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assemblyTotal, resolveAssemblyParts } from "@/lib/assembly-parts";
import { formatBomText, usd } from "@/lib/whatsapp";
import type { SavedProject } from "@/types/elektron";
import StoreDrawer, { DrawerEmpty } from "./StoreDrawer";

function ProjectCard({ project }: { project: SavedProject }) {
  const { products, deleteProject, addMultipleItems, setIsSavedProjectsOpen, setIsCartOpen } = useStore();
  const [deletion, setDeletion] = useState<"idle" | "confirm" | "pending">("idle");
  const [feedback, setFeedback] = useState("");
  const parts = project.bundle_data.items;
  const items = resolveAssemblyParts(parts, products).filter(item => item.product.in_stock);
  const total = assemblyTotal(parts, products);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const missing = parts.reduce((sum, part) => sum + part.quantity, 0) - count;
  async function copy() {
    try {
      await navigator.clipboard.writeText(formatBomText(items, total));
      setFeedback("تم نسخ قائمة القطع المتوفرة.");
    } catch { setFeedback("تعذّر نسخ القائمة."); }
  }
  return <article className="drawer-project">
    <div className="drawer-pair"><h3>{project.title}</h3>
      <button className="drawer-icon danger" aria-label={"حذف " + project.title} disabled={deletion !== "idle"}
        onClick={() => { setFeedback(""); setDeletion("confirm"); }}><Trash2 /></button>
    </div>
    <time dateTime={project.created_at}>{new Date(project.created_at).toLocaleDateString("ar-YE", { dateStyle: "long" })}</time>
    {project.prompt.length > 100 ? <details>
      <summary>وصف المشروع</summary>
      <p>{project.prompt}</p>
    </details> : <p>{project.prompt}</p>}
    {missing > 0 && <small>عدد القطع غير المتوفرة حاليًا ({missing})</small>}
    {total !== project.total_usd && <p>الإجمالي عند الحفظ <bdi>{usd(project.total_usd)}</bdi></p>}
    <div className="drawer-pair drawer-price"><span>القطع المتوفرة ({count})</span><strong dir="ltr">{usd(total)}</strong></div>
    {deletion === "idle" ? <div className="drawer-actions">
      <button className="drawer-action" disabled={!count} onClick={() => {
        addMultipleItems(items); setIsSavedProjectsOpen(false); setIsCartOpen(true);
      }}><ShoppingBag />أضف للسلة</button>
      <button className="drawer-action secondary" disabled={!count} onClick={copy}><Copy />نسخ القائمة</button>
    </div> : <>
      <p role="alert">هل تريد حذف هذا المشروع نهائيًا؟</p>
      <div className="drawer-actions">
        <button className="drawer-action secondary" disabled={deletion === "pending"} onClick={() => setDeletion("idle")}>إلغاء</button>
        <button className="drawer-action danger" disabled={deletion === "pending"} onClick={async () => {
          setDeletion("pending");
          await deleteProject(project.id);
          setDeletion("idle");
        }}>{deletion === "pending" ? "جارٍ الحذف…" : "تأكيد الحذف"}</button>
      </div>
    </>}
    {feedback && <p role="status">{feedback}</p>}
  </article>;
}

export default function SavedProjectsDrawer() {
  const { savedProjects, loadingProjects, listError, refreshProjects,
    setIsSavedProjectsOpen, notice } = useStore();
  const dismiss = () => setIsSavedProjectsOpen(false);
  return <StoreDrawer title="مشاريعي المحفوظة" count={loadingProjects || listError ? undefined : savedProjects.length} onDismiss={dismiss}>
    {notice && <p role="status">{notice}</p>}
    {loadingProjects && <p role="status">جارٍ تحميل المشاريع…</p>}
    {listError && <p role="alert">{listError} <button onClick={refreshProjects}>أعد المحاولة</button></p>}
    {!loadingProjects && !listError && !savedProjects.length && <DrawerEmpty icon={<FolderHeart />}
      title="لا توجد مشاريع محفوظة" description="احفظ مشروعك من المساعد الذكي لتجد قائمة قطعه هنا."
      target="ai-assembler" label="افتح المساعد الذكي" dismiss={dismiss} />}
    {savedProjects.map(project => <ProjectCard key={project.id} project={project} />)}
  </StoreDrawer>;
}
