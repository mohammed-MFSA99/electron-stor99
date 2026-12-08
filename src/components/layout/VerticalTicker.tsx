import { announcements } from "@/data/site-content";

export default function VerticalTicker() {
  return <aside className="ticker" aria-label="إعلانات المتجر"><div className="ticker-track">
    {[...announcements, announcements[0]].map((text, i) => <p key={i} aria-hidden={i === announcements.length}>{text}</p>)}
  </div></aside>;
}
