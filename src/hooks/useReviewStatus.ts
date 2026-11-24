import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type ReviewKind = "marker" | "model";

type Entry = { review: string | null; comment: string | null };

/** อ่านผลการตรวจสอบ (อ่านอย่างเดียว — การตรวจสอบเสร็จสิ้นแล้ว) */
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
  }, [load]);

  return { entries, loading };
}
