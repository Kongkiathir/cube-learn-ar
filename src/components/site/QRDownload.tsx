import { QrCode, Smartphone, Apple, HelpCircle, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const platforms = [
  {
    key: "ios",
    name: "iOS",
    store: "App Store",
    icon: Apple,
    badge: "bg-foreground text-background",
    href: "#",
  },
  {
    key: "android",
    name: "Android",
    store: "Google Play",
    icon: Smartphone,
    badge: "bg-secondary text-secondary-foreground",
    href: "#",
  },
];

const ScanTooltip = () => (
  <Tooltip>
    <TooltipTrigger asChild>
      <button
        type="button"
        aria-label="วิธีการสแกน QR Code"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-primary-foreground/90 hover:text-primary-foreground bg-white/15 backdrop-blur px-3 py-1.5 rounded-full transition-smooth"
      >
        <HelpCircle className="h-3.5 w-3.5" />
        วิธีการสแกน
      </button>
    </TooltipTrigger>
    <TooltipContent side="top" className="max-w-[260px] text-xs leading-relaxed">
      <p className="font-semibold mb-1 flex items-center gap-1.5">
        <Camera className="h-3.5 w-3.5" /> วิธีสแกน QR Code
      </p>
      <ol className="list-decimal pl-4 space-y-0.5">
        <li>เปิดแอปกล้องบนมือถือ</li>
        <li>เล็งกล้องไปที่ QR Code</li>
        <li>แตะลิงก์ที่ปรากฏเพื่อดาวน์โหลด</li>
      </ol>
    </TooltipContent>
  </Tooltip>
);

const QRDownload = () => (
  <section className="py-20 lg:py-28 bg-gradient-soft">
    <div className="container">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-hero p-8 lg:p-14 shadow-elegant">
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
          {/* Intro */}
          <div className="text-primary-foreground">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-semibold">
              <Smartphone className="h-3.5 w-3.5" /> ดาวน์โหลดแอป AR
            </span>
            <h2 className="mt-4 text-3xl lg:text-5xl font-bold leading-tight">
              แอปเดียว ใช้ได้ทั้ง iOS และ Android
            </h2>
            <p className="mt-4 text-base lg:text-lg text-primary-foreground/90 max-w-lg">
              สแกน QR Code ที่ตรงกับระบบของอุปกรณ์ หรือเลือกดาวน์โหลดผ่านสโตร์ —
              รองรับสมาร์ตโฟนและแท็บเล็ตทั่วไป ไม่ต้องใช้อุปกรณ์ราคาแพง
            </p>
            <div className="mt-6">
              <ScanTooltip />
            </div>
          </div>

          {/* QR Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {platforms.map((p) => (
              <div
                key={p.key}
                className="bg-white rounded-3xl p-5 shadow-elegant hover:-translate-y-1 transition-smooth"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${p.badge}`}>
                    <p.icon className="h-3.5 w-3.5" /> {p.name}
                  </span>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        aria-label={`วิธีสแกน QR สำหรับ ${p.name}`}
                        className="text-muted-foreground hover:text-primary transition-smooth"
                      >
                        <HelpCircle className="h-4 w-4" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="max-w-[220px] text-xs">
                      เปิดกล้องบนอุปกรณ์ {p.name} แล้วเล็งไปที่ QR Code เพื่อเปิด {p.store}
                    </TooltipContent>
                  </Tooltip>
                </div>

                <div className="aspect-square rounded-2xl bg-muted/40 grid place-items-center text-foreground/40 border border-border/60">
                  <QrCode className="h-24 w-24" />
                </div>

                <p className="mt-3 text-center text-xs text-muted-foreground">สแกนเพื่อเปิด {p.store}</p>

                <Button variant="hero" size="sm" className="w-full mt-3" asChild>
                  <a href={p.href}>
                    <p.icon /> {p.store}
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default QRDownload;
