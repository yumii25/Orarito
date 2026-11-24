"use client";
// Local persistence for the prototype. In production these sync to Supabase
// tables (routines, shelf_items, challenge_checkins) after magic-link sign-in.
import { useEffect, useState } from "react";

export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("orarito_" + key);
      if (raw) setValue(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, [key]);
  const save = (v: T) => {
    setValue(v);
    try { localStorage.setItem("orarito_" + key, JSON.stringify(v)); } catch {}
  };
  return [value, save, ready] as const;
}
