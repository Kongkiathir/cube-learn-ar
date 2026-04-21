import { supabase } from "@/integrations/supabase/client";

const SESSION_KEY = "cu_ai_session_id";

function getSessionId(): string {
  let id = sessionStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

function detectDevice(): { device: string; browser: string; os: string } {
  const ua = navigator.userAgent;
  const device = /Mobi|Android|iPhone|iPad/i.test(ua)
    ? /iPad|Tablet/i.test(ua) ? "tablet" : "mobile"
    : "desktop";

  let browser = "Other";
  if (/Edg\//.test(ua)) browser = "Edge";
  else if (/Chrome\//.test(ua) && !/Edg\//.test(ua)) browser = "Chrome";
  else if (/Firefox\//.test(ua)) browser = "Firefox";
  else if (/Safari\//.test(ua) && !/Chrome\//.test(ua)) browser = "Safari";

  let os = "Other";
  if (/Windows/.test(ua)) os = "Windows";
  else if (/Mac OS X/.test(ua) && !/Mobile/.test(ua)) os = "macOS";
  else if (/Android/.test(ua)) os = "Android";
  else if (/iPhone|iPad|iPod/.test(ua)) os = "iOS";
  else if (/Linux/.test(ua)) os = "Linux";

  return { device, browser, os };
}

export async function trackEvent(
  eventType: string,
  details: Record<string, unknown> = {},
  pagePath?: string
) {
  try {
    const { device, browser, os } = detectDevice();
    await supabase.from("analytics_events").insert([{
      event_type: eventType,
      page_path: pagePath ?? window.location.pathname + window.location.hash,
      session_id: getSessionId(),
      details: details as never,
      device_type: device,
      browser,
      os,
      referrer: document.referrer || null,
      user_agent: navigator.userAgent,
    }]);
  } catch (e) {
    console.warn("analytics failed", e);
  }
}
