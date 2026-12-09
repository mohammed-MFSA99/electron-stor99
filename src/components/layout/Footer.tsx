import Image from "next/image";
import { footerColumns } from "@/data/site-content";
import BankTransferStrip from "./BankTransferStrip";
export default function Footer() {
  return <footer className="band canvas"><div className="wrap">
    <Image src="/identity/wordmark-navy.svg" alt="إلكترون" width={104} height={43} />
    <div className="four foot-links">{footerColumns.map(col => <div key={col.title}><h3>{col.title}</h3>
      {col.links.map(([label, href]) => <a key={href} href={href}><bdi>{label}</bdi></a>)}</div>)}</div>
    <BankTransferStrip />
  </div></footer>;
}
