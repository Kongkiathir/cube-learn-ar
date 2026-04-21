import { useState } from "react";
import { Mail, Phone, MapPin, Building2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { trackEvent } from "@/lib/analytics";

const schema = z.object({
  name: z.string().trim().min(1, "กรุณากรอกชื่อ").max(100),
  organization: z.string().trim().max(150).optional(),
  email: z.string().trim().email("อีเมลไม่ถูกต้อง").max(255),
  message: z.string().trim().min(5, "ข้อความสั้นเกินไป").max(2000),
});

const Contact = () => {
  const [form, setForm] = useState({ name: "", organization: "", email: "", message: "" });
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error("กรอกข้อมูลไม่ครบ", { description: parsed.error.errors[0].message });
      return;
    }
    setBusy(true);
    try {
      const { error } = await supabase.from("contact_submissions").insert([{
        name: parsed.data.name,
        organization: parsed.data.organization || null,
        email: parsed.data.email,
        message: parsed.data.message,
        user_agent: navigator.userAgent,
      }]);
      if (error) throw error;
      await trackEvent("form_submit", { form: "contact" });
      toast.success("ส่งข้อความสำเร็จ", {
        description: "เราได้รับข้อความแล้ว และจะติดต่อกลับโดยเร็วที่สุด",
      });
      setForm({ name: "", organization: "", email: "", message: "" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "เกิดข้อผิดพลาด";
      toast.error("ส่งไม่สำเร็จ", { description: msg });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-gradient-soft">
      <div className="container grid lg:grid-cols-2 gap-12">
        <div>
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">หน่วยงานรับผิดชอบ</p>
          <h2 className="mt-3 text-3xl lg:text-5xl font-bold leading-tight">ภาควิชาเทคโนโลยีและสื่อสารการศึกษา</h2>
          <p className="mt-2 text-lg font-semibold text-secondary">Educational Technology and Communications</p>
          <p className="mt-2 text-muted-foreground">คณะครุศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย</p>

          <div className="mt-8 space-y-4">
            {[
              { icon: Building2, label: "หน่วยงาน", value: "คณะครุศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย" },
              { icon: Mail, label: "อีเมล", value: "kongkiat.hir@gmail.com" },
              { icon: Phone, label: "โทรศัพท์", value: "+66 (0) 2 218 2565" },
              { icon: MapPin, label: "ที่อยู่", value: "ถนนพญาไท แขวงวังใหม่ เขตปทุมวัน กรุงเทพฯ 10330" },
            ].map((c, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-primary/10 grid place-items-center text-primary shrink-0">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">{c.label}</div>
                  <div className="font-semibold">{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <form onSubmit={submit} className="bg-card rounded-2xl p-8 border border-border/60 shadow-soft space-y-4 h-fit">
          <h3 className="font-bold text-xl">ติดต่อเรา</h3>
          <p className="text-sm text-muted-foreground -mt-2">สำหรับครู โรงเรียน หรือผู้สนับสนุนโครงการ</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">ชื่อ–นามสกุล</label>
              <Input className="mt-1.5" placeholder="ชื่อของคุณ" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} />
            </div>
            <div>
              <label className="text-sm font-medium">หน่วยงาน</label>
              <Input className="mt-1.5" placeholder="โรงเรียน / องค์กร" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} maxLength={150} />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">อีเมล</label>
            <Input className="mt-1.5" type="email" placeholder="you@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255} />
          </div>
          <div>
            <label className="text-sm font-medium">ข้อความ</label>
            <Textarea className="mt-1.5 min-h-[120px]" placeholder="แจ้งความประสงค์หรือสอบถามรายละเอียด..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} maxLength={2000} />
          </div>
          <Button type="submit" variant="hero" size="lg" className="w-full" disabled={busy}>
            {busy && <Loader2 className="animate-spin" />} {busy ? "กำลังส่ง..." : "ส่งข้อความ"}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
