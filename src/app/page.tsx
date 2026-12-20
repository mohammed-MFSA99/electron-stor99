import { Suspense } from "react";
import { StoreProvider } from "@/context/StoreContext";
import { getCatalogProducts, getVerifiedPresets } from "@/lib/catalog-data";
import LandingPage from "./LandingPage";

const HERO_MOTION = true;
type Props = { searchParams: Promise<{ motion?: string }> };

async function Store({ searchParams }: Props) {
  const [products, presets, query] = await Promise.all([getCatalogProducts(), getVerifiedPresets(), searchParams]);
  return <StoreProvider products={products} presets={presets}><LandingPage heroMotion={HERO_MOTION && query.motion !== "off"} /></StoreProvider>;
}

export default function Home({ searchParams }: Props) {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#14213D] text-[#F2EFE9]">
        <p role="status" className="pt-24 text-center">جارٍ تحميل المتجر…</p>
        <noscript>
          <h1 className="pt-32 text-center">قطع متوافقة لفكرة مشروعك.</h1>
          <p className="text-center">من أول لوحة تحكّم إلى آخر مقاومة. فعّل JavaScript لتصفّح المتجر.</p>
        </noscript>
      </div>
    }>
      <Store searchParams={searchParams} />
    </Suspense>
  );
}
