import Image from "next/image";
import { Search, ShoppingBag } from "lucide-react";
import AccountMenu from "./AccountMenu";
import { useEffect, useState } from "react";
import { useStore } from "@/context/StoreContext";


const sections = [["top", "الرئيسية"], ["catalog", "المنتجات"], ["ai-assembler", "مساعد المشاريع"], ["maintenance", "الصيانة"]];
export default function GlobalNav() {
  const { user, setIsSavedProjectsOpen, totalCount: count, setIsCartOpen, setIsAuthOpen } = useStore();
  const [active, setActive] = useState("top");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    function track() {
      setScrolled(window.scrollY > 20);
      const offset = (document.querySelector(".global")?.clientHeight ?? 80) + 30;
      const visible = sections.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= offset);
      setActive(visible.at(-1)?.[0] ?? "top");
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, []);
  return <header className={`global fixed top-0 inset-x-0 z-50 transition-all duration-300 text-[#F2EFE9] ${scrolled ? "bg-[#14213D]/95 backdrop-blur-md border-b border-white/10" : "bg-transparent border-b border-transparent"}`}><nav className="wrap nav-row" aria-label="التنقل الرئيسي">
    <a href="#top" aria-label="إلكترون، الرئيسية"><Image src="/identity/wordmark-ivory.svg" alt="إلكترون" width={108} height={44} /></a>
    <div className={`nav-links border-t md:border-t-0 transition-colors duration-300 ${scrolled ? "border-white/10" : "border-transparent"}`}>{sections.map(([id,label]) => <a key={id} href={"#"+id} aria-current={active === id ? "location" : undefined}>{label}</a>)}</div>
    <div className="nav-actions">
      <button aria-label="بحث" onClick={() => { document.getElementById("catalog")?.scrollIntoView(); document.getElementById("catalog-search")?.focus({preventScroll:true}); }}><Search /></button>
      <button aria-label={`السلة، ${count} قطعة`} onClick={() => setIsCartOpen(true)}><ShoppingBag /><span className="badge">{count}</span></button>
      {user ? (
        <AccountMenu user={user} openProjects={() => setIsSavedProjectsOpen(true)} />
      ) : (
        <button type="button" className="nav-login" aria-haspopup="dialog" onClick={() => setIsAuthOpen(true)}>
          <span>تسجيل الدخول</span><span>دخول</span>
        </button>
      )}
    </div>
  </nav>
  </header>;
}
