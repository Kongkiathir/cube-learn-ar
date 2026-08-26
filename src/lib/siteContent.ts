import heroImg from "@/assets/hero-cula-ar.jpeg";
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
import demo1 from "@/assets/demo-1.mov";
import demo2 from "@/assets/demo-2.mov";

export type TextPair = { title: string; desc: string };

export interface SiteContent {
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    titleLine3: string;
    description: string;
    cta1: string;
    cta2: string;
    image: string;
    imageAlt: string;
    stats: { n: string; l: string }[];
  };
  about: {
    eyebrow: string;
    title: string;
    titleHighlight: string;
    body: string;
    cards: TextPair[];
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: TextPair[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    photos: { src: string; caption: string; alt: string }[];
  };
  demo: {
    eyebrow: string;
    title: string;
    subtitle: string;
    videos: { src: string; title: string; desc: string; caption: string }[];
  };
  impact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: { n: string; l: string; desc: string }[];
    kpiTitle: string;
    kpis: { title: string }[];
  };
  footer: {
    brand: string;
    org: string;
    tagline: string;
  };
}

export const defaultContent: SiteContent = {
  hero: {
    badge: "สื่อ AR สำหรับประถมศึกษาปีที่ 1–3",
    titleLine1: "สื่อการเรียนรู้",
    titleLine2: "ด้วยเทคโนโลยี AR",
    titleLine3: "เพื่อการศึกษาขั้นพื้นฐาน",
    description:
      "สื่อผสมผสานระหว่างสื่อสิ่งพิมพ์และเทคโนโลยีความเป็นจริงเสริม (AR Hybrid Learning Media) สำหรับรายวิชาภาษาไทย และวิทยาศาสตร์ — เห็น • จับ • สแกน • โต้ตอบ",
    cta1: "ทดลอง AR ผ่านวิดีโอ",
    cta2: "ดาวน์โหลดชุดสื่อ",
    image: heroImg,
    imageAlt:
      "สื่อการเรียนรู้ AR จุฬาฯ — นักเรียนใช้แท็บเล็ตสำรวจโมเดลสมอง 3 มิติ ที่มหาวิทยาลัยจุฬาลงกรณ์",
    stats: [
      { n: "ป.1–3", l: "ระดับชั้น" },
      { n: "2", l: "รายวิชา" },
      { n: "Low-cost", l: "พิมพ์ใช้เองได้" },
    ],
  },
  about: {
    eyebrow: "เกี่ยวกับโครงการ",
    title: "การเรียนรู้ที่",
    titleHighlight: "เห็นได้ จับได้ และโต้ตอบได้",
    body:
      "โครงการนี้พัฒนาสื่อการเรียนรู้แบบผสมผสานระหว่างสื่อสิ่งพิมพ์และเทคโนโลยีความเป็นจริงเสริม (AR) สำหรับนักเรียนระดับประถมศึกษาปีที่ 1–3 ในรายวิชาภาษาไทยและวิทยาศาสตร์ เพื่อส่งเสริมการเรียนรู้เชิงรุก (Active Learning) และเชื่อมโยงนามธรรมสู่รูปธรรม ผ่านโมเดล 3 มิติที่นักเรียนสัมผัสและสำรวจได้จริง",
    cards: [
      { title: "AR Marker Cube", desc: "ลูกบาศก์กระดาษพิมพ์เอง แต่ละด้านกระตุ้นโมเดล 3 มิติที่แตกต่างกัน" },
      { title: "Flash Cards", desc: "บัตรคำและบัตรภาพประกอบ เชื่อมต่อกับสื่อ AR ได้ทันที" },
      { title: "AR แสดงผล 3 มิติ", desc: "ภาพเคลื่อนไหวพร้อมป้ายคำศัพท์ เช่น Ash, Vent, Core, Mantle" },
      { title: "Active Learning", desc: "นักเรียนมีส่วนร่วม สำรวจ และค้นพบความรู้ด้วยตนเอง" },
    ],
  },
  features: {
    eyebrow: "จุดเด่นเชิงนวัตกรรม",
    title: "นวัตกรรมต้นทุนต่ำ ขยายผลได้จริง",
    subtitle: "ออกแบบมาให้โรงเรียนทุกขนาดเข้าถึงและนำไปใช้ได้",
    cards: [
      { title: "AR ภูเขาไฟปะทุ 3 มิติ", desc: "แสดงการปะทุพร้อมป้ายคำศัพท์ Ash, Vent, Lava ฯลฯ" },
      { title: "โครงสร้างภายในโลก", desc: "Crust • Mantle • Outer Core • Inner Core ในรูปแบบ 3 มิติ" },
      { title: "พิมพ์ใช้เองได้ (PDF)", desc: "AR Cube + Flash Cards พร้อมพิมพ์บนกระดาษ A4" },
      { title: "Low-cost Innovation", desc: "ใช้งานได้โดยไม่ต้องใช้อุปกรณ์ราคาแพง" },
      { title: "Online + Offline", desc: "ใช้ผ่านเว็บ/วิดีโอ หรือพิมพ์ + แอปพลิเคชัน" },
      { title: "ขยายผลระดับประเทศ", desc: "รองรับการนำไปใช้ในสถานศึกษาทั่วประเทศ" },
    ],
  },
  gallery: {
    eyebrow: "Classroom Gallery",
    title: "ตัวอย่างห้องเรียนจริง",
    subtitle: "ภาพบรรยากาศจริงจากการนำสื่อ AR ไปใช้กับนักเรียน",
    photos: [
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
    ],
  },
  demo: {
    eyebrow: "ตัวอย่างการใช้งาน",
    title: "ทดลอง AR ผ่านวิดีโอ",
    subtitle: "ดูตัวอย่างการสแกน การโต้ตอบ และการใช้งานในห้องเรียนจริง — พร้อมรองรับคำบรรยายภาษาไทย",
    videos: [
      {
        title: "ตัวอย่างห้องเรียนจริง",
        desc: "นักเรียนใช้ AR สำรวจโครงสร้างโลกและภูเขาไฟแบบ 3 มิติ",
        caption: "คำบรรยายภาษาไทย (Thai captions)",
        src: demo1,
      },
      {
        title: "การโต้ตอบกับโมเดล AR",
        desc: "สแกน Marker เพื่อดูโมเดลและหมุนสำรวจรอบทิศทาง",
        caption: "คำบรรยายภาษาไทย (Thai captions)",
        src: demo2,
      },
    ],
  },
  impact: {
    eyebrow: "ผลที่คาดว่าจะได้รับ",
    title: "สร้างผลกระทบเชิงบวกต่อการศึกษาไทย",
    subtitle: "สื่อต้นทุนต่ำ คุณภาพสูง พร้อมขยายผลสู่โรงเรียนทั่วประเทศ",
    cards: [
      { n: "สื่อ AR คุณภาพ", l: "ผลผลิตหลัก", desc: "พัฒนาสื่อ AR ครบตามแผนสำหรับ ป.1–3" },
      { n: "ใช้ได้จริง", l: "ในชั้นเรียน", desc: "ครูนำไปใช้ได้ทันทีพร้อมแผนการจัดการเรียนรู้" },
      { n: "เข้าใจมากขึ้น", l: "ผู้เรียน", desc: "นักเรียนสนใจและเข้าใจบทเรียนได้ดียิ่งขึ้น" },
      { n: "ขยายผล", l: "ทั่วประเทศ", desc: "รองรับการนำไปใช้ในสถานศึกษาทั่วประเทศ" },
    ],
    kpiTitle: "ตัวชี้วัดความสำเร็จ (KPI)",
    kpis: [
      { title: "จำนวนสื่อ AR ที่พัฒนาได้ครบตามแผน" },
      { title: "จำนวนครูที่ดาวน์โหลดสื่อ" },
      { title: "ระดับความพึงพอใจของผู้ใช้งาน" },
      { title: "ผลสัมฤทธิ์ทางการเรียนของผู้เรียน" },
    ],
  },
  footer: {
    brand: "CU-AI Project",
    org: "ภาควิชาเทคโนโลยีและสื่อสารการศึกษา คณะครุศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย",
    tagline: "CU-AI · สื่อการเรียนรู้ AR เพื่อการศึกษาขั้นพื้นฐาน",
  },
};

export type SectionKey = keyof SiteContent;

type FieldType = "text" | "textarea" | "image" | "video";

export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
}

export interface ListDef {
  key: string;
  label: string;
  fields: FieldDef[];
  addLabel: string;
}

export interface SectionDef {
  key: SectionKey;
  label: string;
  fields: FieldDef[];
  lists: ListDef[];
}

export const contentSchema: SectionDef[] = [
  {
    key: "hero",
    label: "ส่วนหัวเว็บ (Hero)",
    fields: [
      { key: "badge", label: "ป้ายเล็กด้านบน", type: "text" },
      { key: "titleLine1", label: "หัวเรื่องบรรทัดที่ 1", type: "text" },
      { key: "titleLine2", label: "หัวเรื่องบรรทัดที่ 2 (ไล่สี)", type: "text" },
      { key: "titleLine3", label: "หัวเรื่องบรรทัดที่ 3", type: "text" },
      { key: "description", label: "คำโปรย", type: "textarea" },
      { key: "cta1", label: "ปุ่มที่ 1", type: "text" },
      { key: "cta2", label: "ปุ่มที่ 2", type: "text" },
      { key: "image", label: "ภาพหลัก", type: "image" },
      { key: "imageAlt", label: "คำอธิบายภาพ (alt)", type: "text" },
    ],
    lists: [
      {
        key: "stats",
        label: "ตัวเลขสรุป 3 ช่อง",
        addLabel: "เพิ่มตัวเลข",
        fields: [
          { key: "n", label: "ค่า", type: "text" },
          { key: "l", label: "คำอธิบาย", type: "text" },
        ],
      },
    ],
  },
  {
    key: "about",
    label: "เกี่ยวกับโครงการ",
    fields: [
      { key: "eyebrow", label: "หัวข้อย่อยด้านบน", type: "text" },
      { key: "title", label: "หัวเรื่อง", type: "text" },
      { key: "titleHighlight", label: "หัวเรื่อง (ข้อความเน้นสี)", type: "text" },
      { key: "body", label: "เนื้อหา", type: "textarea" },
    ],
    lists: [
      {
        key: "cards",
        label: "การ์ด 4 ใบ",
        addLabel: "เพิ่มการ์ด",
        fields: [
          { key: "title", label: "หัวข้อ", type: "text" },
          { key: "desc", label: "รายละเอียด", type: "textarea" },
        ],
      },
    ],
  },
  {
    key: "features",
    label: "จุดเด่นเชิงนวัตกรรม",
    fields: [
      { key: "eyebrow", label: "หัวข้อย่อยด้านบน", type: "text" },
      { key: "title", label: "หัวเรื่อง", type: "text" },
      { key: "subtitle", label: "คำโปรย", type: "text" },
    ],
    lists: [
      {
        key: "cards",
        label: "การ์ดจุดเด่น",
        addLabel: "เพิ่มจุดเด่น",
        fields: [
          { key: "title", label: "หัวข้อ", type: "text" },
          { key: "desc", label: "รายละเอียด", type: "textarea" },
        ],
      },
    ],
  },
  {
    key: "demo",
    label: "วิดีโอตัวอย่าง (Demo)",
    fields: [
      { key: "eyebrow", label: "หัวข้อย่อยด้านบน", type: "text" },
      { key: "title", label: "หัวเรื่อง", type: "text" },
      { key: "subtitle", label: "คำโปรย", type: "text" },
    ],
    lists: [
      {
        key: "videos",
        label: "รายการวิดีโอ",
        addLabel: "เพิ่มวิดีโอ",
        fields: [
          { key: "src", label: "ไฟล์วิดีโอ", type: "video" },
          { key: "title", label: "ชื่อวิดีโอ", type: "text" },
          { key: "desc", label: "รายละเอียด", type: "textarea" },
          { key: "caption", label: "ข้อความคำบรรยาย", type: "text" },
        ],
      },
    ],
  },
  {
    key: "gallery",
    label: "แกลเลอรีห้องเรียน",
    fields: [
      { key: "eyebrow", label: "หัวข้อย่อยด้านบน", type: "text" },
      { key: "title", label: "หัวเรื่อง", type: "text" },
      { key: "subtitle", label: "คำโปรย", type: "text" },
    ],
    lists: [
      {
        key: "photos",
        label: "รูปภาพ",
        addLabel: "เพิ่มรูปภาพ",
        fields: [
          { key: "src", label: "ไฟล์ภาพ", type: "image" },
          { key: "caption", label: "คำบรรยายใต้ภาพ", type: "textarea" },
          { key: "alt", label: "คำอธิบายภาพ (alt)", type: "text" },
        ],
      },
    ],
  },
  {
    key: "impact",
    label: "ผลที่คาดว่าจะได้รับ",
    fields: [
      { key: "eyebrow", label: "หัวข้อย่อยด้านบน", type: "text" },
      { key: "title", label: "หัวเรื่อง", type: "text" },
      { key: "subtitle", label: "คำโปรย", type: "text" },
      { key: "kpiTitle", label: "หัวข้อ KPI", type: "text" },
    ],
    lists: [
      {
        key: "cards",
        label: "การ์ดผลลัพธ์",
        addLabel: "เพิ่มการ์ด",
        fields: [
          { key: "n", label: "หัวข้อหลัก", type: "text" },
          { key: "l", label: "หัวข้อรอง", type: "text" },
          { key: "desc", label: "รายละเอียด", type: "textarea" },
        ],
      },
      {
        key: "kpis",
        label: "รายการ KPI",
        addLabel: "เพิ่ม KPI",
        fields: [{ key: "title", label: "ข้อความ", type: "text" }],
      },
    ],
  },
  {
    key: "footer",
    label: "ส่วนท้ายเว็บ (Footer)",
    fields: [
      { key: "brand", label: "ชื่อโครงการ", type: "text" },
      { key: "org", label: "หน่วยงาน", type: "text" },
      { key: "tagline", label: "ข้อความลิขสิทธิ์", type: "text" },
    ],
    lists: [],
  },
];
