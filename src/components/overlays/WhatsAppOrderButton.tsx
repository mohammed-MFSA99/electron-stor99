import { useState } from "react";
import { useStore } from "@/context/StoreContext";
import type { OrderIntent } from "@/context/useAccount";

export default function WhatsAppOrderButton({ intent, label, className }: {
  intent: OrderIntent; label: string; className: string;
}) {
  const { authReady, openingOrder, confirmOrder } = useStore();
  const [error, setError] = useState("");
  async function confirm() {
    setError("");
    setError(await confirmOrder(intent));
  }
  return <>
    <button type="button" className={className} disabled={!authReady || openingOrder} onClick={confirm}>
      {!authReady ? "جارٍ التحقق من الحساب…" : openingOrder ? "جارٍ تجهيز المسودة…" : label}
    </button>
    {error && <p className="account-note" role="alert">{error}</p>}
  </>;
}
