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
import { useStore } from "@/context/StoreContext";
import CatalogSection from "@/components/sections/CatalogSection";
import AiAssemblerSection from "@/components/sections/AiAssemblerSection";
import CartDrawer from "@/components/overlays/CartDrawer";
import ProductModal from "@/components/overlays/ProductModal";
import AuthModal from "@/components/overlays/AuthModal";
import SavedProjectsDrawer from "@/components/overlays/SavedProjectsDrawer";
import "./landing.css";
import "./catalog.css";
import "./assembler.css";
import "./account.css";

export default function LandingPage() {
  const { isCartOpen, isAuthOpen, isSavedProjectsOpen, user, notice, setNotice } = useStore();
  return <div id="top">
    <VerticalTicker /><GlobalNav /><FrostedSubNav />
    <main>
      <HeroSection /><VendorMarquee /><HowItWorks />
      <CatalogSection />
      <AiAssemblerSection />
      <PromoBanner /><FeaturesAndProof /><MaintenanceSection /><FaqSection />
    </main>
    <Footer /><FloatingWhatsApp />
    <ProductModal />
    {isCartOpen && <CartDrawer />}
    {isAuthOpen && <AuthModal />}
    {user && isSavedProjectsOpen && <SavedProjectsDrawer />}
    {notice && <aside role="status" className="account-toast">{notice} <button aria-label="إغلاق التنبيه" onClick={() => setNotice("")}>×</button></aside>}
  </div>;
}
