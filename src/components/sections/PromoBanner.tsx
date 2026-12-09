import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { PackagePlus } from "lucide-react";
import { resolveAssemblyParts } from "@/lib/assembly-parts";
import { kit } from "@/data/site-content";
import { useStore } from "@/context/StoreContext";

export default function PromoBanner() {
  const { products, presets, addMultipleItems, setIsCartOpen } = useStore();
  const recipe = presets.find(p => p.id === "esp32-weather-station")?.items ?? [];
  const kitItems = resolveAssemblyParts(recipe, products).filter(item => item.product.in_stock);
  const price = kitItems.reduce((sum, item) => sum + item.quantity * item.product.price_usd, 0);
  function onAddStarterKit() {
    addMultipleItems(kitItems);
    setIsCartOpen(true);
  }
  const reduced = useReducedMotion();
  return <section id="starter-kit" className="band paper"><div className="wrap card promo"><div>
    <div className="preset-parts">{kitItems.map(({product}) => <Image key={product.id} src={product.image_url} width={64} height={64} alt={product.name} />)}</div><h2>{kit.title}</h2><p>{kit.description}</p></div><div className="buy"><strong dir="ltr">${price.toFixed(2)} USD</strong>
    <motion.button whileTap={reduced ? undefined : { scale: 0.97 }} className="pill primary" disabled={!recipe.length || kitItems.length !== recipe.length} onClick={onAddStarterKit}><PackagePlus size={20} />أضف الباقة للسلة</motion.button></div>
  </div></section>;
}
