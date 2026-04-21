import { GraduationCap, Heart, Globe2, TrendingUp } from "lucide-react";

const stats = [
  { icon: GraduationCap, n: "สื่อ AR คุณภาพ", l: "ผลผลิตหลัก", desc: "พัฒนาสื่อ AR ครบตามแผนสำหรับ ป.1–3" },
  { icon: Heart, n: "ใช้ได้จริง", l: "ในชั้นเรียน", desc: "ครูนำไปใช้ได้ทันทีพร้อมแผนการจัดการเรียนรู้" },
  { icon: TrendingUp, n: "เข้าใจมากขึ้น", l: "ผู้เรียน", desc: "นักเรียนสนใจและเข้าใจบทเรียนได้ดียิ่งขึ้น" },
  { icon: Globe2, n: "ขยายผล", l: "ทั่วประเทศ", desc: "รองรับการนำไปใช้ในสถานศึกษาทั่วประเทศ" },
];

const Impact = () => (
  <section id="impact" className="py-20 lg:py-28">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">ผลที่คาดว่าจะได้รับ</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">สร้างผลกระทบเชิงบวกต่อการศึกษาไทย</h2>
        <p className="mt-5 text-lg text-muted-foreground">
          สื่อต้นทุนต่ำ คุณภาพสูง พร้อมขยายผลสู่โรงเรียนทั่วประเทศ
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-gradient-card rounded-2xl p-6 border border-border/60 shadow-soft hover:shadow-elegant transition-smooth">
            <div className="h-12 w-12 rounded-xl bg-secondary/10 grid place-items-center text-secondary mb-4">
              <s.icon className="h-6 w-6" />
            </div>
            <div className="text-xl font-extrabold text-primary">{s.n}</div>
            <div className="font-semibold mt-1 text-sm text-muted-foreground">{s.l}</div>
            <p className="text-sm text-foreground/70 mt-3">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* KPI strip */}
      <div className="mt-14 rounded-3xl bg-gradient-soft border border-border/60 p-8 lg:p-10">
        <h3 className="text-center font-bold text-xl mb-6">ตัวชี้วัดความสำเร็จ (KPI)</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          {[
            "จำนวนสื่อ AR ที่พัฒนาได้ครบตามแผน",
            "จำนวนครูที่ดาวน์โหลดสื่อ",
            "ระดับความพึงพอใจของผู้ใช้งาน",
            "ผลสัมฤทธิ์ทางการเรียนของผู้เรียน",
          ].map((k, i) => (
            <div key={i} className="bg-white rounded-xl p-4 shadow-soft text-sm font-medium">
              {k}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Impact;
