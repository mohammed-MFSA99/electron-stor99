import { steps } from "@/data/site-content";
export default function HowItWorks() {
  return <section id="how" className="band paper"><div className="wrap"><h2>كيف يعمل إلكترون؟</h2>
    <ol className="three">{steps.map(([title, body], i) => <li className="card" key={title}><span className="step">{["١","٢","٣"][i]}</span><h3>{title}</h3><p>{body}</p></li>)}</ol>
  </div></section>;
}
