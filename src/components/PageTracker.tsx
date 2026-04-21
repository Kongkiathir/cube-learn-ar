import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackEvent } from "@/lib/analytics";

const PageTracker = () => {
  const location = useLocation();

  useEffect(() => {
    trackEvent("page_view", { hash: location.hash }, location.pathname + location.hash);
    const start = Date.now();

    let maxScroll = 0;
    const onScroll = () => {
      const h = document.documentElement;
      const pct = Math.round((h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100);
      if (pct > maxScroll) maxScroll = pct;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const sendExit = () => {
      const seconds = Math.round((Date.now() - start) / 1000);
      if (seconds < 2) return;
      navigator.sendBeacon?.(
        `https://essqcxmmdoymrjedwxhm.supabase.co/rest/v1/analytics_events`,
        new Blob(
          [
            JSON.stringify({
              event_type: "time_on_page",
              page_path: location.pathname + location.hash,
              session_id: sessionStorage.getItem("cu_ai_session_id"),
              details: { seconds, max_scroll_pct: maxScroll },
              user_agent: navigator.userAgent,
            }),
          ],
          { type: "application/json" }
        )
      );
    };

    window.addEventListener("beforeunload", sendExit);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("beforeunload", sendExit);
      sendExit();
    };
  }, [location.pathname, location.hash]);

  return null;
};

export default PageTracker;
