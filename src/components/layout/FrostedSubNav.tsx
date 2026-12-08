import { ArrowUpLeft } from "lucide-react";
export default function FrostedSubNav() {
  return <nav className="sub backdrop-blur-md" aria-label="روابط المشروع"><div className="wrap row">
    <span>المتجر الهجين الذكي</span><a className="pill mini" href="#ai-assembler">جمّع مشروعك <ArrowUpLeft size={16} /></a>
  </div></nav>;
}
