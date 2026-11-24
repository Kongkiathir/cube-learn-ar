import PartnerLogos from "@/components/site/PartnerLogos";
import { findLesson, lessons } from "@/data/lessons";

const scienceLessons = lessons.filter((l) => l.subject === "วิทยาศาสตร์");
const scanning = findLesson("วิทยาศาสตร์", "เสียงรอบตัว");
const thaiPick = findLesson("ภาษาไทย", "สระใอ ไม้ม้วน และสระไอ ไม้มลาย");

/**
 * ภาพประกอบหน้าแรก: แท็บเล็ตแสดงเมนูเลือกบทเรียนวิชาวิทยาศาสตร์ที่มีอยู่จริง
 * พร้อมโลโก้ 3 หน่วยงาน (ไม่มีฉากมหาวิทยาลัย/พระเกี้ยว)
 */
const HeroVisual = () => (
  <div className="relative mx-auto w-full max-w-xl">
    <div className="absolute inset-0 bg-gradient-hero rounded-[2.5rem] blur-2xl opacity-30 animate-pulse-glow" />

    {/* Tablet */}
    <div className="relative rounded-[2rem] bg-foreground p-2.5 sm:p-3 shadow-elegant">
      <div className="rounded-[1.5rem] overflow-hidden bg-background">
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-white border-b border-border/60">
          <PartnerLogos heightClass="h-5 sm:h-7" className="gap-2 sm:gap-3" />
          <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary">AR</span>
        </div>
        <div className="p-4 sm:p-5 bg-gradient-soft">
          <p className="font-display text-lg sm:text-xl font-bold text-foreground">สื่อการเรียนรู้ AR</p>
          <p className="text-xs text-muted-foreground">เลือกบทเรียนวิชาวิทยาศาสตร์ ป.1–3</p>
          <ul className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
            {scienceLessons.map((l) => (
              <li key={l.appName} className="rounded-xl bg-white p-1.5 shadow-soft">
                <img
                  src={l.icon}
                  alt={l.appName}
                  width={256}
                  height={256}
                  className="aspect-square w-full rounded-lg object-cover"
                  loading="eager"
                  decoding="async"
                />
                <p className="mt-1 px-0.5 text-[10px] sm:text-[11px] leading-tight text-foreground/80 line-clamp-2">
                  <span className="font-semibold text-primary">{l.grade}</span> {l.title}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>

    {/* Floating cards linked to real AR lessons */}
    <div className="absolute -bottom-6 -left-3 sm:-left-6 bg-white rounded-2xl shadow-elegant p-2.5 pr-4 flex items-center gap-3 animate-float">
      <img src={scanning.icon} alt="" className="h-11 w-11 rounded-xl object-cover" />
      <div>
        <div className="text-xs text-muted-foreground">กำลังสแกน Marker</div>
        <div className="text-sm font-semibold">{scanning.appName}</div>
      </div>
    </div>
    <div
      className="absolute -top-5 -right-2 sm:-right-5 bg-white rounded-2xl shadow-elegant p-2 pr-3 flex items-center gap-2 animate-float"
      style={{ animationDelay: "1s" }}
    >
      <img src={thaiPick.icon} alt="" className="h-9 w-9 rounded-xl object-cover" />
      <div className="text-sm font-semibold">Thai ป.1 สระใอ ไม้ม้วน</div>
    </div>
  </div>
);

export default HeroVisual;
