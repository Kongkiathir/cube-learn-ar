import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, XCircle, RefreshCw, LogOut } from "lucide-react";

const AdminDebug = () => {
  const { session, user, isAdmin, loading, signOut } = useAuth();
  const [roles, setRoles] = useState<string[]>([]);
  const [rolesError, setRolesError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  const fetchRoles = async () => {
    if (!user) return;
    setChecking(true);
    setRolesError(null);
    const { data, error } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id);
    if (error) setRolesError(error.message);
    else setRoles((data ?? []).map((r) => r.role as string));
    setChecking(false);
  };

  useEffect(() => {
    if (user) fetchRoles();
  }, [user?.id]);

  const Row = ({ label, value, ok }: { label: string; value: React.ReactNode; ok?: boolean }) => (
    <div className="flex items-start justify-between gap-4 py-2 border-b border-border/50 last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="flex items-center gap-2 text-sm font-mono break-all text-right">
        {ok !== undefined && (ok ? <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" /> : <XCircle className="h-4 w-4 text-destructive shrink-0" />)}
        <span>{value}</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-soft px-4 py-10">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-2xl">Admin Debug</h1>
            <p className="text-sm text-muted-foreground">ตรวจสอบสถานะ session และสิทธิ์ของบัญชีปัจจุบัน</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={fetchRoles} disabled={checking || !user}>
              <RefreshCw className={`h-4 w-4 ${checking ? "animate-spin" : ""}`} />
              รีเฟรช
            </Button>
            {session && (
              <Button variant="outline" size="sm" onClick={signOut}>
                <LogOut className="h-4 w-4" />
                ออกจากระบบ
              </Button>
            )}
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              สถานะโดยรวม
              {loading ? (
                <Badge variant="secondary">กำลังโหลด...</Badge>
              ) : isAdmin ? (
                <Badge className="bg-green-600 hover:bg-green-600">ADMIN ✓</Badge>
              ) : session ? (
                <Badge variant="destructive">ยังไม่มีสิทธิ์ admin</Badge>
              ) : (
                <Badge variant="secondary">ยังไม่ได้ล็อกอิน</Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Row label="Loading" value={String(loading)} />
            <Row label="Session" value={session ? "active" : "none"} ok={!!session} />
            <Row label="isAdmin" value={String(isAdmin)} ok={isAdmin} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">ข้อมูลผู้ใช้</CardTitle>
          </CardHeader>
          <CardContent>
            <Row label="User ID" value={user?.id ?? "—"} />
            <Row label="Email" value={user?.email ?? "—"} />
            <Row label="Email Confirmed" value={user?.email_confirmed_at ? "✓ ยืนยันแล้ว" : "✗ ยังไม่ยืนยัน"} ok={!!user?.email_confirmed_at} />
            <Row label="Created At" value={user?.created_at ? new Date(user.created_at).toLocaleString() : "—"} />
            <Row label="Last Sign In" value={user?.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString() : "—"} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Roles ใน Database</CardTitle>
          </CardHeader>
          <CardContent>
            {rolesError ? (
              <div className="text-sm text-destructive">{rolesError}</div>
            ) : roles.length === 0 ? (
              <div className="text-sm text-muted-foreground">
                ไม่พบ role ใดๆ สำหรับบัญชีนี้ — กรุณาแจ้งผู้ดูแลให้กำหนดสิทธิ์
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {roles.map((r) => (
                  <Badge key={r} className={r === "admin" ? "bg-green-600 hover:bg-green-600" : ""}>
                    {r}
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Session Token</CardTitle>
          </CardHeader>
          <CardContent>
            <Row label="Access Token" value={session?.access_token ? `${session.access_token.slice(0, 24)}…` : "—"} />
            <Row label="Expires At" value={session?.expires_at ? new Date(session.expires_at * 1000).toLocaleString() : "—"} />
            <Row label="Provider" value={user?.app_metadata?.provider ?? "—"} />
          </CardContent>
        </Card>

        <div className="flex flex-wrap gap-2">
          <Button asChild variant="default">
            <Link to="/admin/dashboard">ไปที่ Dashboard</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/admin/login">หน้า Login</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link to="/">กลับหน้าแรก</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AdminDebug;
