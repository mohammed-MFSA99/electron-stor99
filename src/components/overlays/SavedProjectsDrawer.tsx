import { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { assemblyTotal, resolveAssemblyParts } from "@/lib/assembly-parts";
import { formatBomText, usd } from "@/lib/whatsapp";
import StoreDialog from "./StoreDialog";

export default function SavedProjectsDrawer() {
  const { user, products, savedProjects, deleteProject, signOut, loadingProjects, listError, refreshProjects,
    setIsSavedProjectsOpen, setIsCartOpen, addMultipleItems } = useStore();
  const [message, setMessage] = useState("");
  return <StoreDialog title="مشاريعي المحفوظة" className="cart-drawer" onDismiss={() => setIsSavedProjectsOpen(false)}>
    <div className="saved-account"><bdi>{user?.email}</bdi><button className="pill outline" onClick={signOut}>تسجيل الخروج</button></div>
    {loadingProjects && <p role="status">جارٍ تحميل المشاريع…</p>}
    {listError && <p role="alert">{listError} <button onClick={refreshProjects}>أعد المحاولة</button></p>}
    {!loadingProjects && !listError && !savedProjects.length && <p>ستجد هنا المشاريع التي تحفظها من مساعد التجميع.</p>}
    {savedProjects.map(project => {
      const items = resolveAssemblyParts(project.bundle_data.items, products).filter(item => item.product.in_stock);
      const total = assemblyTotal(project.bundle_data.items, products);
      return <article className="saved-card" key={project.id}><h3>{project.title}</h3>
        <time dateTime={project.created_at}>{new Date(project.created_at).toLocaleDateString("ar-YE")}</time>
        <p>{project.prompt}</p>
        {total !== project.total_usd && <p>الإجمالي عند الحفظ <bdi>{usd(project.total_usd)}</bdi></p>}
        <p>إجمالي القطع المتوفرة الآن <bdi>{usd(total)}</bdi></p>
        <div className="assembly-actions"><button className="pill primary" disabled={!items.length} onClick={() => {
          addMultipleItems(items); setIsSavedProjectsOpen(false); setIsCartOpen(true);
        }}>أضف للسلة</button>
        <button className="pill outline" disabled={!items.length} onClick={async () => {
          try { await navigator.clipboard.writeText(formatBomText(items, total)); setMessage("تم نسخ قائمة القطع."); }
          catch { setMessage("تعذّر نسخ القائمة."); }
        }}>نسخ قائمة القطع (BOM)</button>
        <button className="pill outline" onClick={() => deleteProject(project.id)}>حذف</button></div>
      </article>;
    })}
    <p role="status">{message}</p>
  </StoreDialog>;
}
