import Image from "next/image";
import { ChevronDown, Search, ShoppingBag, UserRound } from "lucide-react";
import { categories } from "@/data/site-content";

type Props = {
  count: number;
  onSearch: () => void;
  onProfile: () => void;
  onCart: () => void;
  onCategory: (category: string) => void;
};

export default function GlobalNav({ count, onSearch, onProfile, onCart, onCategory }: Props) {
  return <header className="global"><nav className="wrap nav-row" aria-label="التنقل الرئيسي">
    <a href="#top" aria-label="إلكترون، الرئيسية"><Image src="/identity/wordmark-ivory.svg" alt="إلكترون" width={108} height={44} /></a>
    <div className="nav-links"><a href="#catalog">المتجر</a>
      <details className="menu"><summary>الأقسام <ChevronDown size={15} /></summary>
        <div>{categories.map(c => <button key={c} onClick={e => { e.currentTarget.closest("details")!.open = false; onCategory(c); }}>{c}</button>)}</div>
      </details>
      <a href="#how">كيف يعمل؟</a><a href="#maintenance">الصيانة</a>
    </div>
    <div className="nav-actions">
      <button aria-label="بحث" onClick={onSearch}><Search /></button>
      <button aria-label="الملف الشخصي" onClick={onProfile}><UserRound /></button>
      <button aria-label={`السلة، ${count} قطعة`} onClick={onCart}><ShoppingBag /><span className="badge">{count}</span></button>
    </div>
  </nav></header>;
}
