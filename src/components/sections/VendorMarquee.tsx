import { vendors } from "@/data/site-content";
function VendorList({ duplicate = false }: { duplicate?: boolean }) {
  return <ul aria-hidden={duplicate}>{vendors.map(v => <li key={v}>{v}</li>)}</ul>;
}
export default function VendorMarquee() {
  return <section className="marquee canvas" aria-label="علامات إلكترونية" tabIndex={0}><div className="marquee-track" dir="ltr"><VendorList /><VendorList duplicate /></div></section>;
}
