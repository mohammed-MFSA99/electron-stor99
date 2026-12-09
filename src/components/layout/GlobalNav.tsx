import Image from "next/image";
import { Search, ShoppingBag, UserRound } from "lucide-react";


import { useEffect, useState } from "react";
import { useStore } from "@/context/StoreContext";


const sections = [["top", "الرئيسية"], ["catalog", "المنتجات"], ["ai-assembler", "مساعد المشاريع"], ["maintenance", "الصيانة"]];
export default function GlobalNav() {
  const { user, setIsSavedProjectsOpen, totalCount: count, setIsCartOpen, setIsAuthOpen } = useStore();
  const [active, setActive] = useState("top");
  useEffect(() => {
    function track() {
      const offset = (document.querySelector(".global")?.clientHeight ?? 80) + 30;
      const visible = sections.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= offset);
      setActive(visible.at(-1)?.[0] ?? "top");
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, []);
  return <header className="global"><nav className="wrap nav-row" aria-label="التنقل الرئيسي">
    <a href="#top" aria-label="إلكترون، الرئيسية"><Image src="/identity/wordmark-ivory.svg" alt="إلكترون" width={108} height={44} /></a>
    <div className="nav-links">{sections.map(([id,label]) => <a key={id} href={"#"+id} aria-current={active === id ? "location" : undefined}>{label}</a>)}</div>
    <div className="nav-actions">
      <button aria-label="بحث" onClick={() => { document.getElementById("catalog")?.scrollIntoView(); document.getElementById("catalog-search")?.focus({preventScroll:true}); }}><Search /></button>
      <button aria-label="الملف الشخصي" onClick={() => user ? setIsSavedProjectsOpen(true) : setIsAuthOpen(true)}><UserRound />{user && <span className="session-dot" />}</button>
      <button aria-label={`السلة، ${count} قطعة`} onClick={() => setIsCartOpen(true)}><ShoppingBag /><span className="badge">{count}</span></button>
    </div>
  </nav>
  </header>;
}
