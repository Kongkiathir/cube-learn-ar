import { Button } from "@/components/ui/button";
import { FileDown, Smartphone, BookOpen, Box, Layers } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const kits = [
  { grade: "ประถมศึกษาปีที่ 1", subject: "ภาษาไทย", topics: "พยัญชนะ สระ คำพื้นฐาน", color: "from-accent/50 to-muted", border: "border-primary/20", badge: "bg-primary/10 text-primary" },
  { grade: "ประถมศึกษาปีที่ 2", subject: "วิทยาศาสตร์", topics: "พืช สัตว์ ปรากฏการณ์ธรรมชาติ", color: "from-muted to-accent/60", border: "border-secondary/30", badge: "bg-secondary/15 text-secondary" },
  { grade: "ประถมศึกษาปีที่ 3", subject: "วิทยาศาสตร์", topics: "โครงสร้างโลก ภูเขาไฟ ระบบสุริยะ", color: "from-accent/40 to-muted", border: "border-primary/25", badge: "bg-accent text-accent-foreground" },
];

const kitContents = [
  { icon: Box, label: "AR Marker Cube (PDF)" },
  { icon: Layers, label: "Flash Cards" },
  { icon: BookOpen, label: "คู่มือการใช้งาน" },
  { icon: FileDown, label: "แผนการจัดการเรียนรู้" },
  { icon: Smartphone, label: "QR Code ดาวน์โหลดแอป" },
];

const Download = () => (
  <section id="download" className="py-20 lg:py-28">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">ดาวน์โหลดชุดสื่อ (Printable Kit)</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">ชุดสื่อพร้อมใช้สำหรับครู</h2>
        <p className="mt-5 text-lg text-muted-foreground">เลือกระดับชั้นและรายวิชา ดาวน์โหลด พิมพ์ และนำไปสอนได้ทันที</p>
      </div>

      {/* Kit contents */}
      <div className="bg-gradient-soft rounded-2xl p-6 lg:p-8 border border-border/60 mb-10">
        <h3 className="font-bold text-center mb-5">ภายในชุด Printable Kit ประกอบด้วย</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {kitContents.map((k, i) => (
            <div key={i} className="bg-white rounded-xl p-4 text-center shadow-soft">
              <div className="h-10 w-10 mx-auto rounded-lg bg-primary/10 grid place-items-center text-primary mb-2">
                <k.icon className="h-5 w-5" />
              </div>
              <div className="text-xs font-semibold">{k.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {kits.map((k, i) => (
          <div key={i} className={`card-hover bg-gradient-to-br ${k.color} rounded-2xl p-7 border ${k.border} shadow-soft`}>
            <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${k.badge}`}>{k.grade}</span>
            <h3 className="mt-4 text-2xl font-bold">{k.subject}</h3>
            <p className="mt-2 text-muted-foreground text-sm">{k.topics}</p>
            <div className="mt-6 space-y-2">
              <Button variant="hero" size="sm" className="w-full justify-start" onClick={() => trackEvent("download", { kit: k.subject, grade: k.grade, type: "pdf" })}>
                <FileDown /> ดาวน์โหลด PDF
              </Button>
              <Button variant="soft" size="sm" className="w-full justify-start" onClick={() => trackEvent("download", { kit: k.subject, grade: k.grade, type: "app" })}>
                <Smartphone /> ดาวน์โหลดแอป
              </Button>
              <Button variant="ghost" size="sm" className="w-full justify-start" onClick={() => trackEvent("download", { kit: k.subject, grade: k.grade, type: "guide" })}>
                <BookOpen /> คู่มือครู
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Download;
