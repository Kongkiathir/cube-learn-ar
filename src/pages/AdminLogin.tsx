import { useState, useEffect } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Lock } from "lucide-react";

const AdminLogin = () => {
  const { session, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && session && isAdmin) navigate("/admin/dashboard", { replace: true });
  }, [loading, session, isAdmin, navigate]);

  if (!loading && session && isAdmin) return <Navigate to="/admin/dashboard" replace />;

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin/login` },
        });
        if (error) throw error;
        toast.success("สร้างบัญชีสำเร็จ", {
          description: "หากเปิดการยืนยันอีเมล กรุณาตรวจกล่องจดหมายก่อนเข้าสู่ระบบ จากนั้นแจ้งผู้ดูแลให้กำหนดสิทธิ์ admin",
        });
        setMode("signin");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("เข้าสู่ระบบสำเร็จ");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "เกิดข้อผิดพลาด";
      toast.error("ไม่สำเร็จ", { description: msg });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-soft px-4">
      <div className="w-full max-w-md bg-card rounded-2xl p-8 border border-border/60 shadow-elegant">
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-gradient-hero grid place-items-center text-primary-foreground shadow-soft">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl">Admin Panel</h1>
              <p className="text-sm text-muted-foreground">CU-AI Project</p>
            </div>
          </div>
          <a
            href="/admin/debug"
            className="text-xs text-muted-foreground hover:text-primary inline-flex items-center gap-1 underline-offset-4 hover:underline"
          >
            Debug →
          </a>
        </div>

        <form onSubmit={handle} className="space-y-4">
          <div>
            <label className="text-sm font-medium">อีเมล</label>
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5"
              placeholder="admin@email.com"
            />
          </div>
          <div>
            <label className="text-sm font-medium">รหัสผ่าน</label>
            <Input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5"
              placeholder="••••••••"
            />
          </div>
          <Button type="submit" variant="hero" size="lg" className="w-full" disabled={busy}>
            {busy ? "กำลังดำเนินการ..." : mode === "signin" ? "เข้าสู่ระบบ" : "สร้างบัญชี"}
          </Button>
        </form>

        <button
          type="button"
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="mt-4 text-sm text-muted-foreground hover:text-primary w-full text-center"
        >
          {mode === "signin" ? "ยังไม่มีบัญชี? สมัครสมาชิก" : "มีบัญชีแล้ว? เข้าสู่ระบบ"}
        </button>

        {session && !isAdmin && !loading && (
          <div className="mt-6 p-4 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm space-y-2">
            <div className="flex items-start gap-2">
              <Lock className="h-4 w-4 mt-0.5 shrink-0" />
              <div className="space-y-1">
                <p className="font-semibold">เข้าสู่ระบบสำเร็จ แต่บัญชีนี้ยังไม่มีสิทธิ์ admin</p>
                <p className="text-destructive/80">
                  อีเมล <span className="font-mono">{session.user.email}</span> ยังไม่ได้รับการกำหนด role
                  <span className="font-semibold"> "admin"</span> ในฐานข้อมูล จึงไม่สามารถเข้าถึงแดชบอร์ดได้
                </p>
                <p className="text-destructive/80">กรุณาแจ้งผู้ดูแลระบบเพื่อเปิดสิทธิ์ให้บัญชีนี้</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href="/admin/debug"
                className="inline-flex items-center px-3 py-1.5 rounded-md bg-destructive text-destructive-foreground text-xs font-semibold hover:bg-destructive/90"
              >
                ตรวจสอบสถานะ →
              </a>
              <button
                type="button"
                onClick={() => supabase.auth.signOut()}
                className="inline-flex items-center px-3 py-1.5 rounded-md border border-destructive/40 text-xs font-semibold hover:bg-destructive/10"
              >
                ออกจากระบบ
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminLogin;
