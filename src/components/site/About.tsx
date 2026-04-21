import { Box, BookOpen, Users, Sparkles } from "lucide-react";

const About = () => (
  <section id="about" className="py-20 lg:py-28">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">เกี่ยวกับโครงการ</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold leading-tight">
          การเรียนรู้ที่ <span className="text-secondary">เห็นได้ จับได้ และโต้ตอบได้</span>
        </h2>
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
          โครงการนี้พัฒนาสื่อการเรียนรู้แบบผสมผสานระหว่างสื่อสิ่งพิมพ์และเทคโนโลยีความเป็นจริงเสริม (AR)
          สำหรับนักเรียนระดับประถมศึกษาปีที่ 1–3 ในรายวิชาภาษาไทยและวิทยาศาสตร์
          เพื่อส่งเสริมการเรียนรู้เชิงรุก (Active Learning) และเชื่อมโยงนามธรรมสู่รูปธรรม
          ผ่านโมเดล 3 มิติที่นักเรียนสัมผัสและสำรวจได้จริง
        </p>
        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">เห็น</span>
          <span className="text-muted-foreground">+</span>
          <span className="px-3 py-1 rounded-full bg-secondary/10 text-secondary font-medium">จับ</span>
          <span className="text-muted-foreground">+</span>
          <span className="px-3 py-1 rounded-full bg-accent/20 text-accent-foreground font-medium">สแกน</span>
          <span className="text-muted-foreground">+</span>
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">โต้ตอบ</span>
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Box, title: "AR Marker Cube", desc: "ลูกบาศก์กระดาษพิมพ์เอง แต่ละด้านกระตุ้นโมเดล 3 มิติที่แตกต่างกัน" },
          { icon: BookOpen, title: "Flash Cards", desc: "บัตรคำและบัตรภาพประกอบ เชื่อมต่อกับสื่อ AR ได้ทันที" },
          { icon: Sparkles, title: "AR แสดงผล 3 มิติ", desc: "ภาพเคลื่อนไหวพร้อมป้ายคำศัพท์ เช่น Ash, Vent, Core, Mantle" },
          { icon: Users, title: "Active Learning", desc: "นักเรียนมีส่วนร่วม สำรวจ และค้นพบความรู้ด้วยตนเอง" },
        ].map((f, i) => (
          <div key={i} className="bg-gradient-card rounded-2xl p-6 border border-border/60 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth">
            <div className="h-12 w-12 rounded-xl bg-primary/10 grid place-items-center text-primary mb-4">
              <f.icon className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
