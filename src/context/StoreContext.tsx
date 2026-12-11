"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useAccount, type OrderIntent } from "./useAccount";
import { logOrderDraft } from "@/lib/supabase/log-order";
import { buildWhatsAppOrderUrl } from "@/lib/whatsapp";
import { kitItems } from "@/data/site-content";
import type { Preset, CartItem, Product, ProductCategory } from "@/types/elektron";

const cartKey = "elektron:cart";
const legacyKey = "elektron:starter-kit-count";
let sessionCart: string | null = null;
type Catalog = Map<string, Product>;

function readSnapshot(): string {
  if (sessionCart !== null) return sessionCart;
  try {
    const saved = localStorage.getItem(cartKey);
    if (saved !== null) return saved;
    const count = Number(localStorage.getItem(legacyKey));
    if (Number.isSafeInteger(count) && count > 0) {
      return JSON.stringify(kitItems.map(item => ({ ...item, quantity: item.quantity * count })));
    }
  } catch { /* Storage can be disabled by the browser. */ }
  return "[]";
}

function merge(catalog: Catalog, items: CartItem[], additions: CartItem[]) {
  const rows = new Map(items.map(item => [item.product.id, item]));
  for (const item of additions) {
    const product = catalog.get(item?.product?.id);
    if (!product?.in_stock || !Number.isSafeInteger(item.quantity) || item.quantity <= 0) continue;
    const quantity = (rows.get(product.id)?.quantity ?? 0) + item.quantity;
    if (Number.isSafeInteger(quantity)) rows.set(product.id, { product, quantity });
  }
  return Array.from(rows.values());
}

function decode(catalog: Catalog, snapshot: string): CartItem[] {
  try {
    const rows = JSON.parse(snapshot);
    return Array.isArray(rows) ? merge(catalog, [], rows) : [];
  } catch { return []; }
}

function changeCart(catalog: Catalog, change: (items: CartItem[]) => CartItem[]) {
  const next = JSON.stringify(change(decode(catalog, readSnapshot())));
  try {
    localStorage.setItem(cartKey, next);
    localStorage.removeItem(legacyKey);
    sessionCart = null;
  } catch { sessionCart = next; }
  window.dispatchEvent(new Event("elektron-cart"));
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("elektron-cart", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("elektron-cart", callback);
  };
}

function orderTotal(rows: CartItem[]) {
  return rows.reduce((sum, item) => sum + Math.round(item.product.price_usd * 100) * item.quantity, 0) / 100;
}

function useStoreState(products: Product[], presets: Preset[]) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [review, setReview] = useState<{ intent: OrderIntent; owner: string } | null>(null);
  const resumeOrder = useCallback((intent: OrderIntent, owner: string) => {
    setReview({ intent, owner });
    setIsCartOpen(intent.source === "cart");
  }, []);
  const account = useAccount(resumeOrder);
  const readyOrder = review && review.owner === account.user?.id ? review.intent : null;
  const orderLock = useRef(false);
  const lastOpened = useRef(0);
  const [openingOrder, setOpeningOrder] = useState(false);
  const catalog = useMemo(() => new Map(products.map(product => [product.id, product])), [products]);
  const snapshot = useSyncExternalStore(subscribe, readSnapshot, () => "[]");
  const items = useMemo(() => decode(catalog, snapshot), [catalog, snapshot]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProductCategory | "الكل">("الكل");
  const [searchQuery, setSearchQuery] = useState("");

  function orderItems(intent: OrderIntent): CartItem[] {
    if (intent.source === "cart") return items;
    return intent.items.flatMap(({ product_id, quantity }) => {
      const product = catalog.get(product_id);
      return product?.in_stock ? [{ product, quantity }] : [];
    });
  }

  async function confirmOrder(intent: OrderIntent): Promise<string> {
    if (!account.authReady || orderLock.current) return "";
    if (!account.user) {
      account.requestOrderLogin(intent);
      return "";
    }
    if (Date.now() - lastOpened.current < 1500) return "";
    const rows = orderItems(intent);
    if (!rows.length) return "لا توجد قطع متوفرة لتأكيد الطلب.";
    orderLock.current = true;
    setOpeningOrder(true);
    try {
      const total = orderTotal(rows);
      const result = await logOrderDraft(rows, total, account.user.id);
      if (!result.ok) {
        if (result.reason === "session") return "تغيّرت جلسة الحساب. حدّث الصفحة ثم سجّل الدخول مجددًا لتأكيد الطلب.";
        if (result.reason === "unavailable") return "تعذّر الاتصال بخدمة الطلبات. تحقّق من الاتصال وأعد المحاولة.";
        return "تعذّر تسجيل مسودة الطلب. أعد المحاولة.";
      }
      lastOpened.current = Date.now();
      window.location.assign(buildWhatsAppOrderUrl(rows, total));
      return "";
    } finally {
      orderLock.current = false;
      setOpeningOrder(false);
    }
  }
  function addMultipleItems(additions: CartItem[]) {
    changeCart(catalog, current => merge(catalog, current, additions));
  }
  function removeItem(productId: string) {
    changeCart(catalog, current => current.filter(item => item.product.id !== productId));
  }
  function updateQuantity(productId: string, qty: number) {
    if (!Number.isSafeInteger(qty) || qty < 0) return;
    if (qty === 0) return removeItem(productId);
    changeCart(catalog, current => current.map(item => item.product.id === productId ? { ...item, quantity: qty } : item));
  }
  const projectReviewItems = readyOrder?.source === "project" ? orderItems(readyOrder) : [];
  return {
    items, addMultipleItems, removeItem, updateQuantity,
    addItem: (product: Product, qty = 1) => addMultipleItems([{ product, quantity: qty }]),
    clearCart: () => changeCart(catalog, () => []),
    totalCount: items.reduce((sum, item) => sum + item.quantity, 0),
    totalUsd: orderTotal(items),
    readyOrder, openingOrder, confirmOrder, clearOrderReview: () => setReview(null),
    projectReviewItems, projectReviewTotal: orderTotal(projectReviewItems),
    ...account, products, presets, isCartOpen, setIsCartOpen, selectedProduct, setSelectedProduct,
    activeCategory, setActiveCategory, searchQuery, setSearchQuery,
  };
}

const StoreContext = createContext<ReturnType<typeof useStoreState> | null>(null);
export function StoreProvider({ children, products, presets }: { children: ReactNode; products: Product[]; presets: Preset[] }) {
  const value = useStoreState(products, presets);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("StoreProvider is required");
  return store;
}
