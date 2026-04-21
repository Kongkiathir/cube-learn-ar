import { Mountain, Layers3, Printer, Coins, Wifi, Network } from "lucide-react";

const features = [
  { icon: Mountain, title: "AR ภูเขาไฟปะทุ 3 มิติ", desc: "แสดงการปะทุพร้อมป้ายคำศัพท์ Ash, Vent, Lava ฯลฯ", tone: "from-orange-100 to-amber-50", color: "text-accent-foreground" },
  { icon: Layers3, title: "โครงสร้างภายในโลก", desc: "Crust • Mantle • Outer Core • Inner Core ในรูปแบบ 3 มิติ", tone: "from-blue-100 to-sky-50", color: "text-primary" },
  { icon: Printer, title: "พิมพ์ใช้เองได้ (PDF)", desc: "AR Cube + Flash Cards พร้อมพิมพ์บนกระดาษ A4", tone: "from-emerald-100 to-green-50", color: "text-secondary" },
  { icon: Coins, title: "Low-cost Innovation", desc: "ใช้งานได้โดยไม่ต้องใช้อุปกรณ์ราคาแพง", tone: "from-violet-100 to-indigo-50", color: "text-primary" },
  { icon: Wifi, title: "Online + Offline", desc: "ใช้ผ่านเว็บ/วิดีโอ หรือพิมพ์ + แอปพลิเคชัน", tone: "from-cyan-100 to-teal-50", color: "text-secondary" },
  { icon: Network, title: "ขยายผลระดับประเทศ", desc: "รองรับการนำไปใช้ในสถานศึกษาทั่วประเทศ", tone: "from-rose-100 to-pink-50", color: "text-accent-foreground" },
];

const Features = () => (
  <section id="features" className="py-20 lg:py-28 bg-gradient-soft">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">จุดเด่นเชิงนวัตกรรม</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">นวัตกรรมต้นทุนต่ำ ขยายผลได้จริง</h2>
        <p className="mt-5 text-lg text-muted-foreground">ออกแบบมาให้โรงเรียนทุกขนาดเข้าถึงและนำไปใช้ได้</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <div key={i} className={`relative rounded-2xl p-7 bg-gradient-to-br ${f.tone} border border-white shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth overflow-hidden`}>
            <div className={`h-14 w-14 rounded-2xl bg-white grid place-items-center ${f.color} shadow-soft mb-5`}>
              <f.icon className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-foreground">{f.title}</h3>
            <p className="mt-2 text-foreground/70">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
