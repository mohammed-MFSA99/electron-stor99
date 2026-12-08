import { Plus } from "lucide-react";
import { faqs } from "@/data/site-content";
export default function FaqSection() {
  return <section className="band canvas" id="faq"><div className="wrap faq">
    <h2>الأسئلة الشائعة</h2><div>{faqs.map(([q,a]) => <details key={q} name="faq"><summary>{q}<Plus size={19} /></summary><p>{a}</p></details>)}</div>
  </div></section>;
}
