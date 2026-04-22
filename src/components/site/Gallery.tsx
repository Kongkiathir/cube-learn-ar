import { ImagePlus } from "lucide-react";
import arEarthCrust from "@/assets/ar-earth-crust.jpg";
import arMantle from "@/assets/ar-mantle.jpg";
import arCoreLayers from "@/assets/ar-core-layers.jpg";
import arOuterCore from "@/assets/ar-outer-core.jpg";
import arInnerCore from "@/assets/ar-inner-core.jpg";
import arVolcanoEruption from "@/assets/ar-volcano-eruption.jpg";
import arVolcanoAsh from "@/assets/ar-volcano-ash.jpg";
import arVolcanoVent from "@/assets/ar-volcano-vent.jpg";
import arVolcanoAngle from "@/assets/ar-volcano-angle.jpg";
import arVolcanoTop from "@/assets/ar-volcano-top.jpg";
import classroomActiveLearning from "@/assets/classroom-active-learning.jpg";

type Photo = {
  caption: string;
  alt: string;
  src?: string; // leave empty to show placeholder
};

const photos: Photo[] = [
  { caption: "AR แสดงโลกทั้งใบ — เห็นเปลือกโลก ทวีป และมหาสมุทรแบบ 3 มิติ", alt: "AR โลกแสดงเปลือกโลกและทวีป", src: arEarthCrust },
  { caption: "ผ่าชั้น Lower Mantle และ Upper Mantle ให้นักเรียนสำรวจ", alt: "AR แสดงชั้น Mantle ของโลก", src: arMantle },
  { caption: "เจาะลึกถึง Outer Core และ Inner Core พร้อมป้ายกำกับ", alt: "AR แสดง Outer Core และ Inner Core", src: arCoreLayers },
  { caption: "ภาพระยะใกล้ของแกนชั้นนอกที่หลอมเหลว (Outer Core)", alt: "AR ระยะใกล้ Outer Core", src: arOuterCore },
  { caption: "Inner Core เรืองแสง — เรียนรู้โครงสร้างภายในโลกอย่างเห็นภาพ", alt: "AR Inner Core เรืองแสง", src: arInnerCore },
  { caption: "ภูเขาไฟปะทุแบบ AR — เห็นเถ้าภูเขาไฟพุ่งสู่ท้องฟ้า", alt: "AR ภูเขาไฟปะทุ", src: arVolcanoEruption },
  { caption: "ผ่าโครงสร้างภูเขาไฟ เห็น Vent, Sill และทางเดินของลาวา", alt: "AR ผ่าโครงสร้างภูเขาไฟ", src: arVolcanoVent },
  { caption: "มุมเฉียงของแบบจำลองภูเขาไฟพร้อมเถ้าภูเขาไฟ (Ash)", alt: "AR ภูเขาไฟมุมเฉียง", src: arVolcanoAsh },
  { caption: "มองจากด้านบน — ปากปล่องภูเขาไฟและพื้นดินโดยรอบ", alt: "AR ภูเขาไฟมุมบน", src: arVolcanoAngle },
  { caption: "ภาพรวมการปะทุ — เถ้าและควันลอยตัวเหนือเกาะภูเขาไฟ", alt: "AR ภูเขาไฟภาพรวม", src: arVolcanoTop },
  { caption: "บรรยากาศห้องเรียน Active Learning", alt: "บรรยากาศห้องเรียน Active Learning สาธิตจุฬาฯ ประถม", src: classroomActiveLearning },
];

const Gallery = () => (
  <section id="gallery" className="py-20 lg:py-28">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">Classroom Gallery</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">ตัวอย่างห้องเรียนจริง</h2>
        <p className="mt-5 text-lg text-muted-foreground">
          ภาพบรรยากาศจริงจากการนำสื่อ AR ไปใช้กับนักเรียน — สามารถอัปโหลดรูปจริงทดแทนภาพตัวอย่างได้
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
        {photos.map((p, i) => (
          <figure
            key={i}
            className="card-hover group bg-gradient-card rounded-2xl overflow-hidden border border-border/60 shadow-soft"
          >
            <div className="relative aspect-[4/3] bg-gradient-to-br from-muted to-secondary/10 overflow-hidden">
              {p.src ? (
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-smooth"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground">
                  <div className="h-14 w-14 rounded-2xl bg-white grid place-items-center text-primary shadow-soft mb-2">
                    <ImagePlus className="h-7 w-7" />
                  </div>
                  <span className="text-xs font-medium">รูปภาพตัวอย่าง</span>
                </div>
              )}
              <span className="absolute top-2.5 left-2.5 text-[10px] font-bold bg-white/90 text-primary px-2 py-0.5 rounded-full shadow-soft">
                ภาพ {i + 1}
              </span>
            </div>
            <figcaption className="p-3 lg:p-4">
              <p className="text-sm font-medium text-foreground line-clamp-2">{p.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="text-center text-xs text-muted-foreground mt-8">
        * เพิ่มลิงก์รูปจริงในฟิลด์ <code className="px-1 rounded bg-muted">src</code> ของแต่ละภาพ
      </p>
    </div>
  </section>
);

export default Gallery;
