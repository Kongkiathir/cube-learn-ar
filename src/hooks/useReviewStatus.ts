import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type ReviewKind = "marker" | "model";

type Entry = { review: string | null; comment: string | null };

export function useReviewStatus(kind: ReviewKind) {
  const [entries, setEntries] = useState<Record<string, Entry>>({});
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("review_status")
      .select("item_key, review, comment")
      .eq("kind", kind);
    if (!error && data) {
      const next: Record<string, Entry> = {};
      data.forEach((r) => {
        next[r.item_key] = { review: r.review, comment: r.comment };
      });
      setEntries(next);
    }
    setLoading(false);
  }, [kind]);

  useEffect(() => {
    load();
    const channel = supabase
      .channel(`review_status_${kind}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "review_status", filter: `kind=eq.${kind}` },
        () => load()
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [kind, load]);

  const save = useCallback(
    async (itemKey: string, patch: Partial<Entry>) => {
      const current = entries[itemKey] ?? { review: null, comment: null };
      const merged: Entry = { ...current, ...patch };
      setEntries((p) => ({ ...p, [itemKey]: merged }));
      const { error } = await supabase
        .from("review_status")
        .upsert(
          { kind, item_key: itemKey, review: merged.review, comment: merged.comment },
          { onConflict: "kind,item_key" }
        );
      return !error;
    },
    [entries, kind]
  );

  return { entries, loading, save };
}
