import { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { LogOut, Mail, Eye, Download, Send, Activity, Trash2, Shield, UserPlus, Pencil } from "lucide-react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface Submission {
  id: string;
  name: string;
  organization: string | null;
  email: string;
  message: string;
  email_sent: boolean;
  email_error: string | null;
  created_at: string;
}

interface AnalyticsEvent {
  id: string;
  event_type: string;
  page_path: string | null;
  session_id: string | null;
  details: Record<string, unknown>;
  device_type: string | null;
  browser: string | null;
  os: string | null;
  referrer: string | null;
  user_agent: string | null;
  created_at: string;
}

const StatCard = ({ icon: Icon, label, value, hint }: { icon: typeof Mail; label: string; value: string | number; hint?: string }) => (
  <Card className="p-5">
    <div className="flex items-center gap-3">
      <div className="h-10 w-10 rounded-xl bg-primary/10 grid place-items-center text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-2xl font-bold">{value}</div>
        {hint && <div className="text-xs text-muted-foreground mt-0.5">{hint}</div>}
      </div>
    </div>
  </Card>
);

const AdminDashboard = () => {
  const { session, isAdmin, loading, signOut, user } = useAuth();
  const navigate = useNavigate();
  const [subs, setSubs] = useState<Submission[]>([]);
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [busy, setBusy] = useState(true);
  const [grantEmail, setGrantEmail] = useState("");
  const [granting, setGranting] = useState(false);

  const grantAdmin = async () => {
    const email = grantEmail.trim();
    if (!email) return;
    setGranting(true);
    try {
      const { data, error } = await supabase.functions.invoke("assign-admin-role", {
        body: { email },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      toast.success("กำหนดสิทธิ์ admin สำเร็จ", { description: email });
      setGrantEmail("");
    } catch (e) {
      toast.error("ไม่สำเร็จ", { description: e instanceof Error ? e.message : String(e) });
    } finally {
      setGranting(false);
    }
  };

  useEffect(() => {
    if (!loading && (!session || !isAdmin)) {
      import("@/lib/analytics").then(({ trackEvent }) =>
        trackEvent("admin_access_denied", {
          reason: !session ? "no_session" : "not_admin",
          attempted_user_id: user?.id ?? null,
          attempted_email: user?.email ?? null,
        }, "/admin/dashboard")
      );
      navigate("/admin/login", { replace: true });
    }
  }, [loading, session, isAdmin, navigate, user]);

  const load = async () => {
    setBusy(true);
    const [s, e] = await Promise.all([
      supabase.from("contact_submissions").select("*").order("created_at", { ascending: false }).limit(500),
      supabase.from("analytics_events").select("*").order("created_at", { ascending: false }).limit(2000),
    ]);
    if (s.data) setSubs(s.data as Submission[]);
    if (e.data) setEvents(e.data as AnalyticsEvent[]);
    setBusy(false);
  };

  useEffect(() => {
    if (session && isAdmin) load();
  }, [session, isAdmin]);

  const stats = useMemo(() => {
    const pageViews = events.filter((e) => e.event_type === "page_view").length;
    const downloads = events.filter((e) => e.event_type === "download").length;
    const submits = events.filter((e) => e.event_type === "form_submit").length;
    const sessions = new Set(events.map((e) => e.session_id).filter(Boolean)).size;
    return { pageViews, downloads, submits, sessions, total: events.length, subs: subs.length };
  }, [events, subs]);

  const topPages = useMemo(() => {
    const m = new Map<string, number>();
    events.filter((e) => e.event_type === "page_view").forEach((e) => {
      const k = e.page_path || "/";
      m.set(k, (m.get(k) ?? 0) + 1);
    });
    return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
  }, [events]);

  const devices = useMemo(() => {
    const m = new Map<string, number>();
    events.forEach((e) => {
      const k = e.device_type || "unknown";
      m.set(k, (m.get(k) ?? 0) + 1);
    });
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [events]);

  const browsers = useMemo(() => {
    const m = new Map<string, number>();
    events.forEach((e) => {
      const k = e.browser || "unknown";
      m.set(k, (m.get(k) ?? 0) + 1);
    });
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [events]);

  const deleteSub = async (id: string) => {
    if (!confirm("ลบรายการนี้?")) return;
    const { error } = await supabase.from("contact_submissions").delete().eq("id", id);
    if (error) return toast.error("ลบไม่สำเร็จ", { description: error.message });
    toast.success("ลบแล้ว");
    setSubs(subs.filter((s) => s.id !== id));
  };

  if (loading) return <div className="min-h-screen grid place-items-center">กำลังโหลด...</div>;
  if (!session || !isAdmin) return <Navigate to="/admin/login" replace />;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-hero text-primary-foreground shadow-soft text-sm font-bold">
              AR
            </span>
            <div>
              <div className="font-display font-bold">CU-AR Admin</div>
              <div className="text-xs text-muted-foreground">{user?.email}</div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="default" size="sm" onClick={() => navigate("/admin/content")}>
              <Pencil className="h-4 w-4 mr-1.5" />แก้ไขเนื้อหาเว็บ
            </Button>
            <Button variant="outline" size="sm" onClick={() => navigate("/admin/debug")}>
              <Shield className="h-4 w-4 mr-1.5" />Debug
            </Button>
            <Button variant="outline" size="sm" onClick={() => navigate("/")}>กลับหน้าเว็บ</Button>
            <Button variant="ghost" size="sm" onClick={signOut}>
              <LogOut className="h-4 w-4 mr-1.5" />ออกจากระบบ
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8 space-y-6">
        <Card className="p-5">
          <div className="flex items-start gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-primary/10 grid place-items-center text-primary shrink-0">
              <Shield className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold">กำหนดสิทธิ์ Admin</h3>
              <p className="text-xs text-muted-foreground">
                ผู้ใช้ต้องสมัครสมาชิกผ่าน <code>/admin/login</code> ก่อน จากนั้นกรอกอีเมลแล้วกดปุ่มเพื่อให้สิทธิ์ admin (กดซ้ำได้ปลอดภัย)
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              type="email"
              placeholder="email@example.com"
              value={grantEmail}
              onChange={(e) => setGrantEmail(e.target.value)}
              disabled={granting}
            />
            <Button onClick={grantAdmin} disabled={granting || !grantEmail.trim()}>
              <UserPlus className="h-4 w-4 mr-1.5" />
              {granting ? "กำลังกำหนด..." : "กำหนดเป็น Admin"}
            </Button>
          </div>
        </Card>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <StatCard icon={Eye} label="Page Views" value={stats.pageViews} />
          <StatCard icon={Activity} label="Sessions" value={stats.sessions} />
          <StatCard icon={Download} label="Downloads" value={stats.downloads} />
          <StatCard icon={Send} label="Form Submits" value={stats.submits} />
          <StatCard icon={Mail} label="ข้อความติดต่อ" value={stats.subs} />
          <StatCard icon={Activity} label="Events ทั้งหมด" value={stats.total} />
        </div>

        <Tabs defaultValue="contacts">
          <TabsList>
            <TabsTrigger value="contacts">ข้อความติดต่อ ({subs.length})</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="logins">ประวัติล็อกอิน</TabsTrigger>
            <TabsTrigger value="events">Events ล่าสุด</TabsTrigger>
          </TabsList>

          <TabsContent value="contacts" className="mt-4">
            <Card className="p-0 overflow-hidden">
              {busy ? (
                <div className="p-8 text-center text-muted-foreground">กำลังโหลด...</div>
              ) : subs.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">ยังไม่มีข้อความ</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/50">
                      <tr className="text-left">
                        <th className="p-3">วันที่</th>
                        <th className="p-3">ชื่อ</th>
                        <th className="p-3">หน่วยงาน</th>
                        <th className="p-3">อีเมล</th>
                        <th className="p-3">ข้อความ</th>
                        <th className="p-3">อีเมลส่ง</th>
                        <th className="p-3"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {subs.map((s) => (
                        <tr key={s.id} className="border-t border-border">
                          <td className="p-3 whitespace-nowrap text-muted-foreground">{new Date(s.created_at).toLocaleString("th-TH")}</td>
                          <td className="p-3 font-medium">{s.name}</td>
                          <td className="p-3">{s.organization || "-"}</td>
                          <td className="p-3"><a className="text-primary hover:underline" href={`mailto:${s.email}`}>{s.email}</a></td>
                          <td className="p-3 max-w-xs"><div className="line-clamp-3">{s.message}</div></td>
                          <td className="p-3">
                            {s.email_sent
                              ? <Badge variant="default">ส่งแล้ว</Badge>
                              : <Badge variant="secondary">บันทึกแล้ว</Badge>}
                          </td>
                          <td className="p-3">
                            <Button variant="ghost" size="icon" onClick={() => deleteSub(s.id)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="mt-4 grid md:grid-cols-3 gap-4">
            <Card className="p-5">
              <h3 className="font-bold mb-3">หน้ายอดนิยม</h3>
              <div className="space-y-2">
                {topPages.map(([p, c]) => (
                  <div key={p} className="flex justify-between text-sm">
                    <span className="truncate text-muted-foreground">{p}</span>
                    <span className="font-bold">{c}</span>
                  </div>
                ))}
                {topPages.length === 0 && <p className="text-sm text-muted-foreground">ยังไม่มีข้อมูล</p>}
              </div>
            </Card>
            <Card className="p-5">
              <h3 className="font-bold mb-3">อุปกรณ์</h3>
              <div className="space-y-2">
                {devices.map(([d, c]) => (
                  <div key={d} className="flex justify-between text-sm">
                    <span className="text-muted-foreground capitalize">{d}</span>
                    <span className="font-bold">{c}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-5">
              <h3 className="font-bold mb-3">เบราว์เซอร์</h3>
              <div className="space-y-2">
                {browsers.map(([b, c]) => (
                  <div key={b} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{b}</span>
                    <span className="font-bold">{c}</span>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="logins" className="mt-4">
            <Card className="p-0 overflow-hidden">
              <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 sticky top-0">
                    <tr className="text-left">
                      <th className="p-3">เวลา</th>
                      <th className="p-3">อีเมล</th>
                      <th className="p-3">Role ขณะนั้น</th>
                      <th className="p-3">IP</th>
                      <th className="p-3">อุปกรณ์ / OS / Browser</th>
                      <th className="p-3">User Agent</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.filter((e) => e.event_type === "admin_login").slice(0, 200).map((e) => {
                      const d = e.details as Record<string, unknown>;
                      return (
                        <tr key={e.id} className="border-t border-border">
                          <td className="p-3 whitespace-nowrap text-muted-foreground">{new Date(e.created_at).toLocaleString("th-TH")}</td>
                          <td className="p-3 font-medium">{String(d?.email ?? "-")}</td>
                          <td className="p-3">
                            {d?.is_admin
                              ? <Badge className="bg-green-600 hover:bg-green-600">admin ✓</Badge>
                              : <Badge variant="destructive">no role</Badge>}
                          </td>
                          <td className="p-3 font-mono text-xs">{String(d?.ip ?? "-")}</td>
                          <td className="p-3 text-muted-foreground capitalize">{e.device_type} · {e.os} · {e.browser}</td>
                          <td className="p-3 text-xs text-muted-foreground max-w-xs truncate" title={e.user_agent ?? ""}>
                            <code>{e.user_agent ?? "-"}</code>
                          </td>
                        </tr>
                      );
                    })}
                    {events.filter((e) => e.event_type === "admin_login").length === 0 && (
                      <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">ยังไม่มีประวัติล็อกอิน — ออกแล้วล็อกอินใหม่อีกครั้งเพื่อบันทึก</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="events" className="mt-4">
            <Card className="p-0 overflow-hidden">
              <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 sticky top-0">
                    <tr className="text-left">
                      <th className="p-3">เวลา</th>
                      <th className="p-3">Event</th>
                      <th className="p-3">หน้า</th>
                      <th className="p-3">อุปกรณ์</th>
                      <th className="p-3">รายละเอียด</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.slice(0, 200).map((e) => (
                      <tr key={e.id} className="border-t border-border">
                        <td className="p-3 whitespace-nowrap text-muted-foreground">{new Date(e.created_at).toLocaleString("th-TH")}</td>
                        <td className="p-3"><Badge variant="outline">{e.event_type}</Badge></td>
                        <td className="p-3 text-muted-foreground">{e.page_path}</td>
                        <td className="p-3 text-muted-foreground capitalize">{e.device_type} · {e.browser}</td>
                        <td className="p-3 text-xs text-muted-foreground"><code>{JSON.stringify(e.details)}</code></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="text-center">
          <Button variant="outline" onClick={load} disabled={busy}>รีเฟรช</Button>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
