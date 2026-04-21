import { Play } from "lucide-react";

const videos = [
  { title: "ตัวอย่างห้องเรียนจริง", desc: "นักเรียน ป.2 ใช้ AR Cube เรียนรู้โครงสร้างโลก" },
  { title: "การปะทุของภูเขาไฟ", desc: "นักเรียนสำรวจโมเดลภูเขาไฟ 3 มิติผ่าน Marker" },
  { title: "Flash Cards ภาษาไทย", desc: "บัตรคำ AR แสดงภาพและเสียงประกอบ" },
];

const Demo = () => (
  <section id="demo" className="py-20 lg:py-28 bg-gradient-soft">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">ตัวอย่างการใช้งาน</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">ทดลอง AR ผ่านวิดีโอ</h2>
        <p className="mt-5 text-lg text-muted-foreground">ดูตัวอย่างการสแกน การโต้ตอบ และการใช้งานในห้องเรียนจริง</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((v, i) => (
          <div key={i} className="group cursor-pointer">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-hero shadow-soft group-hover:shadow-elegant transition-smooth">
              <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/10 transition-smooth" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="h-16 w-16 rounded-full bg-white/95 grid place-items-center shadow-elegant group-hover:scale-110 transition-smooth">
                  <Play className="h-7 w-7 text-primary fill-primary ml-1" />
                </div>
              </div>
              <div className="absolute top-3 left-3 text-xs font-semibold bg-white/90 text-primary px-2.5 py-1 rounded-full">
                วิดีโอ {i + 1}
              </div>
            </div>
            <h3 className="mt-4 font-bold text-lg">{v.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{v.desc}</p>
          </div>
        ))}
      </div>
      <p className="text-center text-sm text-muted-foreground mt-8">* ตำแหน่งวิดีโอตัวอย่าง — สามารถอัปโหลดวิดีโอจริงได้ภายหลัง</p>
    </div>
  </section>
);

export default Demo;
