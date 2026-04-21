import { Mail, Phone, MapPin, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => (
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
            { icon: Mail, label: "อีเมล", value: "contact@cu-ai.education" },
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
      <form className="bg-card rounded-2xl p-8 border border-border/60 shadow-soft space-y-4 h-fit" onSubmit={(e) => e.preventDefault()}>
        <h3 className="font-bold text-xl">ติดต่อเรา</h3>
        <p className="text-sm text-muted-foreground -mt-2">สำหรับครู โรงเรียน หรือผู้สนับสนุนโครงการ</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">ชื่อ–นามสกุล</label>
            <Input className="mt-1.5" placeholder="ชื่อของคุณ" />
          </div>
          <div>
            <label className="text-sm font-medium">หน่วยงาน</label>
            <Input className="mt-1.5" placeholder="โรงเรียน / องค์กร" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium">อีเมล</label>
          <Input className="mt-1.5" type="email" placeholder="you@email.com" />
        </div>
        <div>
          <label className="text-sm font-medium">ข้อความ</label>
          <Textarea className="mt-1.5 min-h-[120px]" placeholder="แจ้งความประสงค์หรือสอบถามรายละเอียด..." />
        </div>
        <Button variant="hero" size="lg" className="w-full">ส่งข้อความ</Button>
      </form>
    </div>
  </section>
);

export default Contact;
