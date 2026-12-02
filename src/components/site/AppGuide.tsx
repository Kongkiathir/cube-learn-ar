import { FileDown, Smartphone, ScanLine, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";

// คู่มือการใช้งานแอปแบบละเอียด 3 ขั้นตอน (ภาพรวม 5 ขั้นตอนอยู่ในส่วน "วิธีใช้งาน")
const steps = [
  {
    icon: FileDown,
    title: "ดาวน์โหลด Marker",
    items: [
      "ไปที่ส่วน \"ดาวน์โหลดชุดสื่อ\" แล้วเลือกการ์ดตามระดับชั้นและรายวิชา",
      "กดปุ่ม \"ดาวน์โหลด AR Marker (PDF)\" ระบบจะดาวน์โหลดไฟล์ PDF ของทั้ง 3 บทเรียน",
      "พิมพ์ไฟล์บนกระดาษ A4 แบบขนาดจริง (100%) แล้วตัดการ์ด Marker ขนาด A6 ตามเส้น",
    ],
    tip: "ถ้าเบราว์เซอร์ถามว่าอนุญาตให้ดาวน์โหลดหลายไฟล์หรือไม่ ให้กด \"อนุญาต\" เพื่อให้ได้ไฟล์ครบทั้ง 3 บทเรียน",
    cta: { href: "#download", label: "ไปที่ดาวน์โหลด Marker" },
  },
  {
    icon: Smartphone,
    title: "ติดตั้งแอป",
    items: [
      "ในการ์ดของระดับชั้นและรายวิชาที่เลือก กดปุ่ม \"ดาวน์โหลดแอป\"",
      "สแกน QR Code ของบทเรียนด้วยแท็บเล็ตหรือสมาร์ตโฟน หรือกด \"ดาวน์โหลดแอป\" เพื่อเปิด Google Play",
      "กด \"ติดตั้ง\" แล้วรอจนเสร็จ แอป 1 ตัวใช้กับ 1 บทเรียน จึงควรติดตั้งให้ครบทุกบทที่จะสอน",
    ],
    tip: "ขณะนี้รองรับ Android ผ่าน Google Play ส่วน iOS จะเปิดให้ดาวน์โหลดเร็ว ๆ นี้",
    cta: { href: "#download", label: "ไปที่ดาวน์โหลดแอป" },
  },
  {
    icon: ScanLine,
    title: "ส่อง Marker",
    items: [
      "เปิดแอปของบทเรียน แล้วกด \"อนุญาต\" ให้แอปใช้กล้อง",
      "วางการ์ด Marker ของบทเรียนเดียวกับแอปที่เปิดไว้บนโต๊ะ ในที่มีแสงสว่างเพียงพอ",
      "ถืออุปกรณ์ห่างจากการ์ด 30–50 ซม. เอียงทำมุม 45°–60° ให้เห็นการ์ดทั้งใบในจอ",
      "เมื่อภาพ 3 มิติปรากฏ สำรวจฉากและทำกิจกรรมตามที่แอปแนะนำ",
    ],
    tip: "ภาพไม่ขึ้น? ตรวจว่าการ์ดตรงกับบทเรียน เพิ่มแสง เลี่ยงแสงสะท้อน และอย่าให้นิ้วหรือสิ่งของบังการ์ด",
  },
];

const AppGuide = () => (
  <section id="guide" className="py-20 lg:py-28">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">คู่มือการใช้งานแอป</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">เริ่มใช้งานแอป AR ใน 3 ขั้นตอน</h2>
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
          ตั้งแต่ดาวน์โหลด Marker ติดตั้งแอป จนถึงส่อง Marker ให้ภาพ 3 มิติปรากฏบนหน้าจอ
        </p>
      </div>
      <ol className="grid md:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <li key={s.title} className="bg-gradient-soft rounded-2xl p-7 border border-border/60 shadow-soft flex flex-col">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 rounded-2xl bg-gradient-hero grid place-items-center text-primary-foreground shadow-elegant">
                <s.icon className="h-7 w-7" />
                <div className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-accent text-accent-foreground text-xs font-bold grid place-items-center shadow-soft">
                  {i + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold">{s.title}</h3>
            </div>
            <ol className="mt-5 space-y-3 list-decimal pl-5 text-sm text-foreground/80 leading-relaxed marker:font-semibold marker:text-primary">
              {s.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
            <p className="mt-5 flex gap-2 rounded-xl bg-white p-3 text-sm text-muted-foreground">
              <Lightbulb className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
              {s.tip}
            </p>
            {s.cta && (
              <div className="mt-auto pt-5">
                <Button variant="soft" size="sm" asChild>
                  <a href={s.cta.href}>{s.cta.label}</a>
                </Button>
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default AppGuide;
