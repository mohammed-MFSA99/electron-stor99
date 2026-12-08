"use client";

import { createContext, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { fallbackProducts } from "@/data/fallback-products";
import { kitItems } from "@/data/site-content";
import type { AssemblerResponse, CartItem, Product, ProductCategory } from "@/types/elektron";

const cartKey = "elektron:cart";
const legacyKey = "elektron:starter-kit-count";
let sessionCart: string | null = null;
const catalog = new Map(fallbackProducts.map(product => [product.id, product]));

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

function merge(items: CartItem[], additions: CartItem[]) {
  const rows = new Map(items.map(item => [item.product.id, item]));
  for (const item of additions) {
    const product = catalog.get(item?.product?.id);
    if (!product?.in_stock || !Number.isSafeInteger(item.quantity) || item.quantity <= 0) continue;
    const quantity = (rows.get(product.id)?.quantity ?? 0) + item.quantity;
    if (Number.isSafeInteger(quantity)) rows.set(product.id, { product, quantity });
  }
  return Array.from(rows.values());
}

function decode(snapshot: string): CartItem[] {
  try {
    const rows = JSON.parse(snapshot);
    return Array.isArray(rows) ? merge([], rows) : [];
  } catch { return []; }
}

function changeCart(change: (items: CartItem[]) => CartItem[]) {
  const next = JSON.stringify(change(decode(readSnapshot())));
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

function useStoreState() {
  const snapshot = useSyncExternalStore(subscribe, readSnapshot, () => "[]");
  const items = useMemo(() => decode(snapshot), [snapshot]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [pendingProject, setPendingProject] = useState<{ prompt: string; bundle: AssemblerResponse } | null>(null);
  const [isSavedProjectsOpen, setIsSavedProjectsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProductCategory | "الكل">("الكل");
  const [searchQuery, setSearchQuery] = useState("");
  function addMultipleItems(additions: CartItem[]) {
    changeCart(current => merge(current, additions));
  }
  function removeItem(productId: string) {
    changeCart(current => current.filter(item => item.product.id !== productId));
  }
  function updateQuantity(productId: string, qty: number) {
    if (!Number.isSafeInteger(qty) || qty < 0) return;
    if (qty === 0) return removeItem(productId);
    changeCart(current => current.map(item => item.product.id === productId ? { ...item, quantity: qty } : item));
  }
  return {
    items, addMultipleItems, removeItem, updateQuantity,
    addItem: (product: Product, qty = 1) => addMultipleItems([{ product, quantity: qty }]),
    clearCart: () => changeCart(() => []),
    totalCount: items.reduce((sum, item) => sum + item.quantity, 0),
    totalUsd: items.reduce((sum, item) => sum + Math.round(item.product.price_usd * 100) * item.quantity, 0) / 100,
    isCartOpen, setIsCartOpen, isAuthOpen, setIsAuthOpen, selectedProduct, setSelectedProduct,
    pendingProject,
    requestProjectSave(prompt: string, bundle: AssemblerResponse) {
      setPendingProject({ prompt, bundle });
      setIsAuthOpen(true);
    },
    isSavedProjectsOpen, setIsSavedProjectsOpen, activeCategory, setActiveCategory, searchQuery, setSearchQuery,
  };
}

const StoreContext = createContext<ReturnType<typeof useStoreState> | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  const value = useStoreState();
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("StoreProvider is required");
  return store;
}
