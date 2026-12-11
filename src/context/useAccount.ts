"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { z } from "zod";
import { getBrowserClient } from "@/lib/supabase/client";
import type { AssemblerResponse, SavedProject } from "@/types/elektron";

type Draft = { id: string; prompt: string; bundle: AssemblerResponse; owner?: string };
const draftKey = "elektron:pending-project";
const orderKey = "elektron:pending-whatsapp-order";
const orderIntentSchema = z.discriminatedUnion("source", [
  z.object({ source: z.literal("cart") }),
  z.object({
    source: z.literal("project"),
    items: z.array(z.object({ product_id: z.string().min(1), quantity: z.number().int().positive() })).min(1),
    title: z.string().optional(),
  }),
]);
export type OrderIntent = z.infer<typeof orderIntentSchema>;

function storeOrder(intent: OrderIntent | null) {
  try {
    if (intent) sessionStorage.setItem(orderKey, JSON.stringify(intent));
    else sessionStorage.removeItem(orderKey);
  } catch { /* Password login can still resume from memory. */ }
}

function storeDraft(draft: Draft | null) {
  try {
    if (draft) sessionStorage.setItem(draftKey, JSON.stringify(draft));
    else sessionStorage.removeItem(draftKey);
  } catch { /* In-memory resume still works for password sign-in. */ }
}

export function useAccount(onOrderReady: (intent: OrderIntent, owner: string) => void) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isOrderLogin, setIsOrderLogin] = useState(false);
  const pendingOrder = useRef<OrderIntent | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSavedProjectsOpen, setIsSavedProjectsOpen] = useState(false);
  const [projects, setProjects] = useState<SavedProject[]>([]);
  const [revision, refresh] = useState(0);
  const [notice, setNotice] = useState("");
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [listError, setListError] = useState("");
  const pending = useRef<Draft | null>(null);
  const activeUser = useRef<string | undefined>(undefined);
  const inFlight = useRef(new Set<string>());
  const uid = user?.id;

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(orderKey);
      if (stored) {
        pendingOrder.current = orderIntentSchema.parse(JSON.parse(stored));
        queueMicrotask(() => setIsOrderLogin(!!pendingOrder.current));
      }
    } catch { storeOrder(null); }
    try {
      const stored = JSON.parse(sessionStorage.getItem(draftKey) ?? "null");
      if (stored?.id && typeof stored.prompt === "string" && Array.isArray(stored.bundle?.items)) pending.current = stored;
    } catch { storeDraft(null); }
    if (new URLSearchParams(location.search).get("auth") === "retry") {
      queueMicrotask(() => {
        setIsAuthOpen(true);
        setNotice("تعذّر إكمال تسجيل الدخول. حاول من جديد.");
      });
      history.replaceState(history.state, "", "/");
    }
    const client = getBrowserClient();
    if (!client) {
      queueMicrotask(() => setAuthReady(true));
      return;
    }
    let alive = true;
    let events = 0;
    function apply(next: User | null) {
      if (!alive) return;
      activeUser.current = next?.id;
      setUser(next);
      setAuthReady(true);
      if (next) {
        setIsAuthOpen(false);
        const intent = pendingOrder.current;
        if (intent) {
          pendingOrder.current = null;
          storeOrder(null);
          setIsOrderLogin(false);
          onOrderReady(intent, next.id);
        }
      }
      else setIsSavedProjectsOpen(false);
    }
    const { data } = client.auth.onAuthStateChange((_event, session) => {
      events++;
      apply(session?.user ?? null);
    });
    const start = events;
    void client.auth.getUser().then(({ data }) => {
      if (events === start) apply(data.user);
    }).catch(() => { if (events === start) apply(null); });
    return () => { alive = false; data.subscription.unsubscribe(); };
  }, [onOrderReady]);

  function requestOrderLogin(intent: OrderIntent) {
    pendingOrder.current = intent;
    storeOrder(intent);
    setIsOrderLogin(true);
    setIsAuthOpen(true);
  }

  function dismissAuth() {
    pendingOrder.current = null;
    storeOrder(null);
    setIsOrderLogin(false);
    setIsAuthOpen(false);
  }

  useEffect(() => {
    const client = getBrowserClient();
    if (!uid || !client) return;
    let alive = true;
    async function load() {
      setLoadingProjects(true);
      setListError("");
      try {
        const { data, error } = await client!.from("saved_projects").select("*").eq("user_id", uid!).order("created_at", { ascending: false });
        if (error) throw error;
        if (alive) setProjects(data as SavedProject[]);
      } catch { if (alive) setListError("تعذّر تحميل المشاريع المحفوظة."); }
      finally { if (alive) setLoadingProjects(false); }
    }
    void load();
    return () => { alive = false; };
  }, [uid, revision]);

  const save = useCallback(async (draft: Draft, owner: string) => {
    const client = getBrowserClient();
    if (!client || inFlight.current.has(draft.id) || (draft.owner && draft.owner !== owner)) return;
    draft.owner = owner;
    storeDraft(draft);
    inFlight.current.add(draft.id);
    try {
      const { error } = await client.from("saved_projects").upsert({
        id: draft.id, user_id: owner, title: draft.bundle.title, prompt: draft.prompt,
        bundle_data: draft.bundle, total_usd: draft.bundle.total_usd,
      }, { onConflict: "id", ignoreDuplicates: true });
      if (error) throw error;
      if (pending.current?.id === draft.id) { pending.current = null; storeDraft(null); }
      if (activeUser.current === owner) {
        refresh(n => n + 1);
        setNotice("تم حفظ مشروعك.");
      }
    } catch { if (activeUser.current === owner) setNotice("تعذّر حفظ المشروع. أعد المحاولة."); }
    finally { inFlight.current.delete(draft.id); }
  }, []);

  useEffect(() => {
    if (uid && pending.current) void save(pending.current, uid);
  }, [uid, save]);

  function requestProjectSave(prompt: string, bundle: AssemblerResponse) {
    const previous = pending.current;
    const draft = previous?.prompt === prompt && JSON.stringify(previous.bundle) === JSON.stringify(bundle) && (!previous.owner || previous.owner === uid)
      ? previous : { id: crypto.randomUUID(), prompt, bundle };
    pending.current = draft;
    storeDraft(draft);
    if (uid) void save(draft, uid);
    else setIsAuthOpen(true);
  }
  async function deleteProject(id: string) {
    const client = getBrowserClient();
    if (!client || !uid) return;
    try {
      const { error } = await client.from("saved_projects").delete().eq("id", id).eq("user_id", uid);
      if (error) throw error;
      if (activeUser.current === uid) {
        setProjects(rows => rows.filter(row => row.id !== id));
        refresh(n => n + 1);
        setNotice("تم حذف المشروع.");
      }
    } catch { setNotice("تعذّر حذف المشروع."); }
  }
  async function signOut() {
    try {
      const { error } = await getBrowserClient()!.auth.signOut({ scope: "local" });
      if (error) throw error;
      pending.current = null;
      storeDraft(null);
      setProjects([]);
      setNotice("تم تسجيل الخروج.");
    } catch { setNotice("تعذّر تسجيل الخروج. حاول مرة أخرى."); }
  }
  return {
    user, authReady, isOrderLogin, requestOrderLogin, dismissAuth,
    savedProjects: projects.filter(row => row.user_id === uid), requestProjectSave, deleteProject, signOut,
    isAuthOpen, setIsAuthOpen, isSavedProjectsOpen, setIsSavedProjectsOpen, loadingProjects, listError,
    refreshProjects: () => refresh(n => n + 1), notice, setNotice,
  };
}
