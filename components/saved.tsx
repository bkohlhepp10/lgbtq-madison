import { createContext, useContext, useEffect, useState } from "react";

// Saved places stay in this browser only. Nothing is sent anywhere.
const KEY = "pride-guide-saved";
type Ctx = { saved: string[]; toggle: (id: string) => void; ready: boolean };
const SavedContext = createContext<Ctx>({ saved: [], toggle: () => {}, ready: false });

export function SavedProvider({ children }: { children: React.ReactNode }) {
  const [saved, setSaved] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(raw)) setSaved(raw.filter((x) => typeof x === "string"));
    } catch {}
    setReady(true);
  }, []);

  const toggle = (id: string) =>
    setSaved((now) => {
      const next = now.includes(id) ? now.filter((x) => x !== id) : [...now, id];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });

  return <SavedContext.Provider value={{ saved, toggle, ready }}>{children}</SavedContext.Provider>;
}

export const useSaved = () => useContext(SavedContext);
