import Image from "next/image";
import { useState } from "react";
import { BatteryCharging, CircuitBoard, Monitor, Radio, Activity } from "lucide-react";
import type { Product } from "@/types/elektron";

const symbols = {
  "لوحات تحكم": [CircuitBoard, "board"],
  "حساسات": [Radio, "sensor"],
  "شاشات": [Monitor, "display"],
  "مقاومات": [Activity, "resistor"],
  "مصادر طاقة": [BatteryCharging, "power"],
} as const;

export default function ProductVisual({ product }: { product: Product }) {
  const [failed, setFailed] = useState("");
  const [Symbol, tone] = symbols[product.category];
  return <div className={"product-visual tone-" + tone}>
    <Symbol aria-hidden="true" strokeWidth={1.25} />
    {failed !== product.image_url && <Image unoptimized fill sizes="(max-width: 640px) 90vw, 360px"
      src={product.image_url} alt={product.name} onError={() => setFailed(product.image_url)} />}
  </div>;
}
