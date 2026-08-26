import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { defaultContent, SiteContent, SectionKey } from "@/lib/siteContent";

type Overrides = Partial<Record<SectionKey, Record<string, unknown>>>;

let cache: Overrides | null = null;
let inflight: Promise<Overrides> | null = null;
const listeners = new Set<(o: Overrides) => void>();

const fetchAll = async (): Promise<Overrides> => {
  const { data } = await supabase.from("site_content").select("key, value");
  const next: Overrides = {};
  (data ?? []).forEach((row) => {
    next[row.key as SectionKey] = (row.value ?? {}) as Record<string, unknown>;
  });
  cache = next;
  listeners.forEach((l) => l(next));
  return next;
};

export const refreshSiteContent = async () => {
  inflight = fetchAll();
  return inflight;
};

const load = () => {
  if (cache) return Promise.resolve(cache);
  if (!inflight) inflight = fetchAll();
  return inflight;
};

/** Merge stored overrides on top of the built-in defaults for one section. */
export function useSection<K extends SectionKey>(key: K): SiteContent[K] {
  const [overrides, setOverrides] = useState<Overrides>(cache ?? {});

  useEffect(() => {
    let alive = true;
    load().then((o) => alive && setOverrides(o));
    const l = (o: Overrides) => setOverrides({ ...o });
    listeners.add(l);
    return () => {
      alive = false;
      listeners.delete(l);
    };
  }, []);

  return { ...defaultContent[key], ...(overrides[key] ?? {}) } as SiteContent[K];
}

/** Full merged content (used by the admin editor). */
export function useAllContent() {
  const [overrides, setOverrides] = useState<Overrides>(cache ?? {});
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    let alive = true;
    load().then((o) => {
      if (!alive) return;
      setOverrides(o);
      setLoading(false);
    });
    const l = (o: Overrides) => setOverrides({ ...o });
    listeners.add(l);
    return () => {
      alive = false;
      listeners.delete(l);
    };
  }, []);

  const merged = Object.fromEntries(
    (Object.keys(defaultContent) as SectionKey[]).map((k) => [
      k,
      { ...defaultContent[k], ...(overrides[k] ?? {}) },
    ])
  ) as unknown as SiteContent;

  return { content: merged, loading };
}

export async function saveSection(key: SectionKey, value: unknown) {
  const { error } = await supabase
    .from("site_content")
    .upsert({ key, value: value as never }, { onConflict: "key" });
  if (error) throw error;
  await refreshSiteContent();
}

export async function resetSection(key: SectionKey) {
  const { error } = await supabase.from("site_content").delete().eq("key", key);
  if (error) throw error;
  await refreshSiteContent();
}

export async function uploadMedia(file: File): Promise<string> {
  const ext = file.name.split(".").pop() ?? "bin";
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from("site-media").upload(path, file, {
    cacheControl: "3600",
    contentType: file.type || undefined,
  });
  if (error) throw error;
  const { data } = supabase.storage.from("site-media").getPublicUrl(path);
  return data.publicUrl;
}
