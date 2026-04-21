import { Button } from "@/components/ui/button";
import { PlayCircle, Download, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-cula-ar.jpeg";

const Hero = () => {
  return (
    <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-gradient-soft">
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute top-40 -right-24 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />

      <div className="container relative grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur border border-primary/20 px-4 py-1.5 text-sm font-medium text-primary shadow-soft">
            <Sparkles className="h-4 w-4" />
            สื่อ AR สำหรับประถมศึกษาปีที่ 1–3
          </div>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-foreground">
            สื่อการเรียนรู้
            <span className="block bg-gradient-hero bg-clip-text text-transparent">ด้วยเทคโนโลยี AR</span>
            <span className="block text-3xl sm:text-4xl lg:text-5xl mt-2 text-foreground/80">เพื่อการศึกษาขั้นพื้นฐาน</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            สื่อผสมผสานระหว่างสื่อสิ่งพิมพ์และเทคโนโลยีความเป็นจริงเสริม (AR Hybrid Learning Media)
            สำหรับรายวิชา <strong className="text-foreground">ภาษาไทย</strong> และ{" "}
            <strong className="text-foreground">วิทยาศาสตร์</strong> — เห็น • จับ • สแกน • โต้ตอบ
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href="#demo"><PlayCircle /> ทดลอง AR ผ่านวิดีโอ</a>
            </Button>
            <Button variant="soft" size="xl" asChild>
              <a href="#download"><Download /> ดาวน์โหลดชุดสื่อ</a>
            </Button>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[
              { n: "ป.1–3", l: "ระดับชั้น" },
              { n: "2", l: "รายวิชา" },
              { n: "Low-cost", l: "พิมพ์ใช้เองได้" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-2xl font-bold text-primary">{s.n}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="absolute inset-0 bg-gradient-hero rounded-[2.5rem] blur-2xl opacity-30 animate-pulse-glow" />
          <img
            src={heroImg}
            alt="สื่อการเรียนรู้ AR จุฬาฯ — นักเรียนใช้แท็บเล็ตสำรวจโมเดลสมอง 3 มิติ ที่มหาวิทยาลัยจุฬาลงกรณ์"
            className="relative rounded-[2rem] shadow-elegant w-full animate-float-slow"
          />
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-elegant p-4 flex items-center gap-3 animate-float">
            <div className="h-10 w-10 rounded-xl bg-secondary/15 grid place-items-center text-secondary text-xl">🌋</div>
            <div>
              <div className="text-xs text-muted-foreground">กำลังสแกน</div>
              <div className="text-sm font-semibold">การปะทุของภูเขาไฟ</div>
            </div>
          </div>
          <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-elegant p-3 flex items-center gap-2 animate-float" style={{ animationDelay: "1s" }}>
            <div className="h-9 w-9 rounded-xl bg-primary/15 grid place-items-center text-primary text-lg">🌍</div>
            <div className="text-sm font-semibold pr-1">โครงสร้างโลก</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
