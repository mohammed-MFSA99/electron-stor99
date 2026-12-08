"use client";



import VerticalTicker from "@/components/layout/VerticalTicker";
import GlobalNav from "@/components/layout/GlobalNav";
import FrostedSubNav from "@/components/layout/FrostedSubNav";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import HeroSection from "@/components/sections/HeroSection";
import VendorMarquee from "@/components/sections/VendorMarquee";
import HowItWorks from "@/components/sections/HowItWorks";
import PromoBanner from "@/components/sections/PromoBanner";
import FeaturesAndProof from "@/components/sections/FeaturesAndProof";
import MaintenanceSection from "@/components/sections/MaintenanceSection";
import FaqSection from "@/components/sections/FaqSection";
import { StoreProvider, useStore } from "@/context/StoreContext";
import CatalogSection from "@/components/sections/CatalogSection";
import CartDrawer from "@/components/overlays/CartDrawer";
import ProductModal from "@/components/overlays/ProductModal";
import StoreDialog from "@/components/overlays/StoreDialog";
import "./landing.css";
import "./catalog.css";

function LandingPage() {
  const { isCartOpen, isAuthOpen, setIsAuthOpen } = useStore();
  return <div id="top">
    <VerticalTicker /><GlobalNav /><FrostedSubNav />
    <main>
      <HeroSection /><VendorMarquee /><HowItWorks />
      <CatalogSection />
      <section className="band assembler" id="ai-assembler"><div className="wrap">
        <h2>مساعد تجميع المشاريع</h2><p>قريبًا، اختَر حزمة أو صِف فكرتك لتراجع قطعها وتكلفتها.</p>
      </div></section>
      <PromoBanner /><FeaturesAndProof /><MaintenanceSection /><FaqSection />
    </main>
    <Footer /><FloatingWhatsApp />
    <ProductModal />
    {isCartOpen && <CartDrawer />}
    {isAuthOpen && <StoreDialog title="الملف الشخصي" onDismiss={() => setIsAuthOpen(false)}>
      <p>تقدر تطلب كزائر. تسجيل الدخول لحفظ المشاريع يتوفر قريبًا.</p>
    </StoreDialog>}
  </div>;
}

export default function Home() {
  return <StoreProvider><LandingPage /></StoreProvider>;
}
