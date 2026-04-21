import { ImagePlus } from "lucide-react";

type Photo = {
  caption: string;
  alt: string;
  src?: string; // leave empty to show placeholder
};

const photos: Photo[] = [
  { caption: "นักเรียนสแกน AR Cube ในชั้นเรียน", alt: "นักเรียนสแกน AR Cube" },
  { caption: "กิจกรรมกลุ่ม สำรวจโครงสร้างโลก 3 มิติ", alt: "กิจกรรมกลุ่ม AR" },
  { caption: "ครูสาธิตการใช้ Flash Cards กับแอป", alt: "ครูสาธิตการใช้ Flash Cards" },
  { caption: "นักเรียนพับ AR Marker Cube ด้วยตนเอง", alt: "พับ AR Cube" },
  { caption: "การปะทุของภูเขาไฟแสดงผลบนแท็บเล็ต", alt: "AR ภูเขาไฟ" },
  { caption: "บรรยากาศห้องเรียน Active Learning", alt: "บรรยากาศห้องเรียน" },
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
            className="group bg-gradient-card rounded-2xl overflow-hidden border border-border/60 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth"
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
