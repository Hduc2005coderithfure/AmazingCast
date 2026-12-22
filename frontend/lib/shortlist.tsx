"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface ShortlistItem {
  slug: string;
  stage_name: string;
  avatar_url?: string | null;
  region?: string | null;
}

interface ShortlistContextValue {
  items: ShortlistItem[];
  count: number;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  has: (slug: string) => boolean;
  toggle: (item: ShortlistItem) => void;
  remove: (slug: string) => void;
  clear: () => void;
}

const STORAGE_KEY = "amazingcast_shortlist_v1";

const ShortlistContext = createContext<ShortlistContextValue | null>(null);

export function ShortlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ShortlistItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (x): x is ShortlistItem =>
              typeof x === "object" &&
              x !== null &&
              typeof (x as ShortlistItem).slug === "string" &&
              typeof (x as ShortlistItem).stage_name === "string",
          );
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setItems(valid);
        }
      }
    } catch {
      // ignore localStorage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items, hydrated]);

  const has = useCallback(
    (slug: string) => items.some((item) => item.slug === slug),
    [items],
  );

  const toggle = useCallback((item: ShortlistItem) => {
    setItems((prev) => {
      const exists = prev.some((entry) => entry.slug === item.slug);
      if (exists) {
        return prev.filter((entry) => entry.slug !== item.slug);
      }
      return [item, ...prev];
    });
  }, []);

  const remove = useCallback((slug: string) => {
    setItems((prev) => prev.filter((entry) => entry.slug !== slug));
  }, []);

  const clear = useCallback(() => {
    setItems([]);
  }, []);

  const value = useMemo<ShortlistContextValue>(
    () => ({
      items,
      count: items.length,
      drawerOpen,
      setDrawerOpen,
      has,
      toggle,
      remove,
      clear,
    }),
    [items, drawerOpen, has, toggle, remove, clear],
  );

  return (
    <ShortlistContext.Provider value={value}>
      {children}
    </ShortlistContext.Provider>
  );
}

export function useShortlist(): ShortlistContextValue {
  const ctx = useContext(ShortlistContext);
  if (!ctx) {
    throw new Error("useShortlist must be used inside ShortlistProvider");
  }
  return ctx;
}
