import { motion, useReducedMotion } from "motion/react";
import { PackagePlus } from "lucide-react";
import { kit, kitItems } from "@/data/site-content";
import { useStore } from "@/context/StoreContext";

export default function PromoBanner() {
  const { addMultipleItems, setIsCartOpen } = useStore();
  function onAddStarterKit() {
    addMultipleItems(kitItems);
    setIsCartOpen(true);
  }
  const reduced = useReducedMotion();
  return <section id="starter-kit" className="band paper"><div className="wrap card promo"><div>
    <h2>{kit.title}</h2><p>{kit.description}</p></div><div className="buy"><strong dir="ltr">${kit.price.toFixed(2)} USD</strong>
    <motion.button whileTap={reduced ? undefined : { scale: 0.97 }} className="pill primary" onClick={onAddStarterKit}><PackagePlus size={20} />أضف الباقة للسلة</motion.button></div>
  </div></section>;
}
