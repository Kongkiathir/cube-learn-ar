import { Download, Printer, Box, ScanLine, Lightbulb } from "lucide-react";

const steps = [
  { icon: Download, title: "ดาวน์โหลด", desc: "รับไฟล์ PDF และติดตั้งแอป AR" },
  { icon: Printer, title: "พิมพ์", desc: "พิมพ์ Cube และ Flash Cards บนกระดาษ A4" },
  { icon: Box, title: "พับลูกบาศก์", desc: "ตัดและพับกระดาษเป็น AR Cube" },
  { icon: ScanLine, title: "สแกน", desc: "เปิดแอปและสแกนที่ Marker" },
  { icon: Lightbulb, title: "เรียนรู้", desc: "สำรวจโมเดล 3 มิติแบบโต้ตอบ" },
];

const HowItWorks = () => (
  <section id="how" className="py-20 lg:py-28 bg-gradient-soft">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">วิธีใช้งาน</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">จากกระดาษสู่ AR ใน 5 ขั้นตอน</h2>
      </div>
      <div className="relative grid grid-cols-2 md:grid-cols-5 gap-6">
        {steps.map((s, i) => (
          <div key={i} className="relative text-center">
            <div className="relative mx-auto h-20 w-20 rounded-2xl bg-gradient-hero grid place-items-center text-primary-foreground shadow-elegant">
              <s.icon className="h-9 w-9" />
              <div className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-accent text-accent-foreground text-sm font-bold grid place-items-center shadow-soft">
                {i + 1}
              </div>
            </div>
            <h3 className="mt-5 font-bold">{s.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
