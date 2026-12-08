import Image from "next/image";
import { ChevronDown, Search, ShoppingBag, UserRound } from "lucide-react";
import { categories } from "@/data/site-content";

import { useState } from "react";
import { useStore } from "@/context/StoreContext";
import type { ProductCategory } from "@/types/elektron";

function focusSearch(node: HTMLInputElement | null) { node?.focus(); }

export default function GlobalNav() {
  const { user, setIsSavedProjectsOpen, totalCount: count, setIsCartOpen, setIsAuthOpen, setActiveCategory, searchQuery, setSearchQuery } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);

  function onCategory(category: ProductCategory) {
    setActiveCategory(category);
    document.getElementById("catalog")?.scrollIntoView();
  }
  return <header className="global"><nav className="wrap nav-row" aria-label="التنقل الرئيسي">
    <a href="#top" aria-label="إلكترون، الرئيسية"><Image src="/identity/wordmark-ivory.svg" alt="إلكترون" width={108} height={44} /></a>
    <div className="nav-links"><a href="#catalog">المتجر</a>
      <details className="menu"><summary>الأقسام <ChevronDown size={15} /></summary>
        <div>{categories.map(c => <button key={c} onClick={e => { e.currentTarget.closest("details")!.open = false; onCategory(c); }}>{c}</button>)}</div>
      </details>
      <a href="#how">كيف يعمل؟</a><a href="#maintenance">الصيانة</a>
    </div>
    <div className="nav-actions">
      <button aria-label="بحث" aria-expanded={searchOpen} onClick={() => setSearchOpen(!searchOpen)}><Search /></button>
      <button aria-label="الملف الشخصي" onClick={() => user ? setIsSavedProjectsOpen(true) : setIsAuthOpen(true)}><UserRound />{user && <span className="session-dot" />}</button>
      <button aria-label={`السلة، ${count} قطعة`} onClick={() => setIsCartOpen(true)}><ShoppingBag /><span className="badge">{count}</span></button>
    </div>
  </nav>
    {searchOpen && <form role="search" className="wrap nav-search" onSubmit={event => {
      event.preventDefault();
      setSearchOpen(false);
      document.getElementById("catalog-search")?.focus();
    }}>
      <input ref={focusSearch} type="search" aria-label="بحث المتجر"
        placeholder="اسم القطعة أو الموديل" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
      <button className="pill primary">عرض النتائج</button>
    </form>}
  </header>;
}
