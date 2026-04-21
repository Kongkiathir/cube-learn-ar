import { GraduationCap, BookText, Layers, Boxes } from "lucide-react";

const Scope = () => (
  <section id="scope" className="py-20 lg:py-28">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">ขอบเขตการดำเนินงาน</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">โครงสร้างเนื้อหาของโครงการ</h2>
        <p className="mt-5 text-lg text-muted-foreground">
          ออกแบบเนื้อหาให้สอดคล้องกับหลักสูตรแกนกลาง พร้อมแผนการจัดการเรียนรู้ครบทุกบทเรียน
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <div className="bg-gradient-card rounded-2xl p-7 border border-border/60 shadow-soft">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-12 w-12 rounded-xl bg-primary/10 grid place-items-center text-primary">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">ระดับชั้น</h3>
          </div>
          <p className="text-muted-foreground">นักเรียนระดับประถมศึกษาปีที่ <strong className="text-foreground">1–3</strong></p>
        </div>
        <div className="bg-gradient-card rounded-2xl p-7 border border-border/60 shadow-soft">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-12 w-12 rounded-xl bg-secondary/10 grid place-items-center text-secondary">
              <BookText className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">รายวิชา</h3>
          </div>
          <p className="text-muted-foreground"><strong className="text-foreground">ภาษาไทย</strong> และ <strong className="text-foreground">วิทยาศาสตร์</strong></p>
        </div>
      </div>

      <div className="relative rounded-3xl bg-gradient-hero p-8 lg:p-12 shadow-elegant overflow-hidden">
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="relative grid md:grid-cols-2 gap-8 text-primary-foreground">
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-2xl bg-white/20 backdrop-blur grid place-items-center shrink-0">
              <Layers className="h-7 w-7" />
            </div>
            <div>
              <div className="text-4xl font-extrabold">3 บทเรียน</div>
              <p className="mt-2 text-primary-foreground/90">ต่อ 1 ระดับชั้น / 1 รายวิชา</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-2xl bg-white/20 backdrop-blur grid place-items-center shrink-0">
              <Boxes className="h-7 w-7" />
            </div>
            <div>
              <div className="text-4xl font-extrabold">6–7 ชิ้น</div>
              <p className="mt-2 text-primary-foreground/90">สื่อ AR ต่อ 1 บทเรียน</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Scope;
