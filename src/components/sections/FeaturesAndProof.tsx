import { CircuitBoard, ScanLine, Calculator, UserRound } from "lucide-react";
import { pillars, quotes } from "@/data/site-content";
const icons = [CircuitBoard, ScanLine, Calculator, UserRound];
export default function FeaturesAndProof() {
  return <section className="band canvas"><div className="wrap"><h2>قبل أول توصيلة</h2>
    <div className="four">{pillars.map(([title, body], i) => { const Icon = icons[i]; return <article key={title} className="card card-hover"><Icon aria-hidden="true" /><h3>{title}</h3><p>{body}</p></article>; })}</div>
    <h3 className="quotes-title">من تجربة الطالب <small>· اقتباسات توضيحية</small></h3>
    <div className="three">{quotes.map(([text, context]) => <figure className="card quote card-hover" key={context}><blockquote>«{text}»</blockquote><figcaption>{context}</figcaption></figure>)}</div>
  </div></section>;
}
