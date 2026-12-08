import { Suspense } from "react";
import { StoreProvider } from "@/context/StoreContext";
import { getCatalogProducts, getVerifiedPresets } from "@/lib/catalog-data";
import LandingPage from "./LandingPage";

async function Store() {
  const [products, presets] = await Promise.all([getCatalogProducts(), getVerifiedPresets()]);
  return <StoreProvider products={products} presets={presets}><LandingPage /></StoreProvider>;
}

export default function Home() {
  return <Suspense fallback={<p role="status">جارٍ تحميل المتجر…</p>}><Store /></Suspense>;
}
