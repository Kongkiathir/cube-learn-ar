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
    /** เว้นว่างไว้ = ใช้ภาพแท็บเล็ตแสดงบทเรียนจริง (HeroVisual) */
    image: string;
    imageAlt: string;
    stats: { n: string; l: string }[];
  };
  about: {
    eyebrow: string;
    projectName: string;
    projectSubtitle: string;
    support: string;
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
  how: {
    eyebrow: string;
    title: string;
    intro: string;
    steps: TextPair[];
    videoTitle: string;
    videoSrc: string;
    videoCaption: string;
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
    support: string;
    copyright: string;
  };
}

const supportText =
  "โครงการนี้ได้รับการสนับสนุนจากมูลนิธิสานอนาคตการศึกษา คอนเน็กซ์อีดี และบริษัท เจริญโภคภัณฑ์อาหาร จำกัด (มหาชน) ร่วมกับคณะครุศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย";

export const defaultContent: SiteContent = {
  hero: {
    badge: "สื่อ AR สำหรับประถมศึกษาปีที่ 1–3",
    titleLine1: "สื่อการเรียนรู้",
    titleLine2: "ด้วยเทคโนโลยี AR",
    titleLine3: "เพื่อการศึกษาขั้นพื้นฐาน",
    description:
      "สื่อผสมผสานระหว่างสื่อสิ่งพิมพ์และเทคโนโลยีความเป็นจริงเสริม (AR Hybrid Learning Media) สำหรับรายวิชาภาษาไทย และวิทยาศาสตร์ — เห็น • จับ • สแกน • โต้ตอบ",
    cta1: "ดูวิธีใช้งาน",
    cta2: "ดาวน์โหลดชุดสื่อ",
    image: "",
    imageAlt: "สื่อการเรียนรู้ AR วิชาวิทยาศาสตร์และภาษาไทย ระดับประถมศึกษาปีที่ 1–3",
    stats: [
      { n: "ป.1–3", l: "ระดับชั้น" },
      { n: "2", l: "รายวิชา" },
      { n: "Low-cost", l: "พิมพ์ใช้เองได้" },
    ],
  },
  about: {
    eyebrow: "เกี่ยวกับโครงการ",
    projectName:
      "โครงการพัฒนาสื่อดิจิทัลเพื่อการเรียนรู้เชิงรุกสำหรับนักเรียนประถมศึกษาตอนต้น ระยะที่ 1",
    projectSubtitle:
      "ชุดสื่อการเรียนรู้เทคโนโลยีความเป็นจริงเสริม (AR) วิชาภาษาไทยและวิชาวิทยาศาสตร์",
    support:
      "โครงการนี้ได้รับการสนับสนุนจากมูลนิธิสานอนาคตการศึกษา คอนเน็กซ์อีดี และบริษัท เจริญโภคภัณฑ์อาหาร จำกัด (มหาชน) ร่วมกับคณะครุศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย (ดำเนินการโดยภาควิชาเทคโนโลยีและสื่อสารการศึกษา) มีความมุ่งหมายที่จะเสริมสร้างการเรียนรู้เชิงรุกสำหรับนักเรียนประถมศึกษา และช่วยลดภาระงานการเตรียมสอนและการผลิตสื่อของครู อีกทั้งยังสร้างผลงานเชิงนวัตกรรมเทคโนโลยีการศึกษาที่สามารถขยายผลไปยังโรงเรียนอื่น ๆ ได้อย่างกว้างขวาง",
    title: "การเรียนรู้ที่",
    titleHighlight: "เห็นได้ จับได้ และโต้ตอบได้",
    body:
      "สื่อการเรียนรู้แบบผสมผสานระหว่างสื่อสิ่งพิมพ์และเทคโนโลยีความเป็นจริงเสริม (AR) สำหรับนักเรียนระดับประถมศึกษาปีที่ 1–3 ในรายวิชาภาษาไทยและวิทยาศาสตร์ เพื่อส่งเสริมการเรียนรู้เชิงรุก (Active Learning) และเชื่อมโยงนามธรรมสู่รูปธรรม ผ่านฉากและตัวละคร 3 มิติที่นักเรียนสำรวจและโต้ตอบได้จริง",
    cards: [
      { title: "AR Marker", desc: "การ์ด Marker ขนาด A6 พิมพ์เองได้บนกระดาษ A4 สแกนแล้วแสดงสื่อ AR ของแต่ละบทเรียน" },
      { title: "แอปพลิเคชัน AR รายบทเรียน", desc: "แต่ละบทเรียนมีแอปพลิเคชันของตนเอง เช่น Science ป.1 เสียงรอบตัว และ Thai ป.3 มาตรากด" },
      { title: "AR แสดงผล 3 มิติ", desc: "ฉาก ตัวละคร และวัตถุ 3 มิติ พร้อมเสียงและภาพเคลื่อนไหว" },
      { title: "Active Learning", desc: "นักเรียนมีส่วนร่วม สำรวจ และค้นพบความรู้ด้วยตนเอง" },
    ],
  },
  features: {
    eyebrow: "จุดเด่นเชิงนวัตกรรม",
    title: "นวัตกรรมต้นทุนต่ำ ขยายผลได้จริง",
    subtitle: "ออกแบบมาให้โรงเรียนทุกขนาดเข้าถึงและนำไปใช้ได้",
    cards: [
      {
        title: "สื่อวิชาวิทยาศาสตร์",
        desc: "สื่อการเรียนรู้วิชาวิทยาศาสตร์ สำหรับนักเรียนประถมศึกษาปีที่ 1–3 เช่น เรื่อง เสียงรอบตัว สิ่งมีชีวิต ประโยชน์ของพืช",
      },
      {
        title: "สื่อวิชาภาษาไทย",
        desc: "สื่อการเรียนรู้วิชาภาษาไทย สำหรับนักเรียนประถมศึกษาปีที่ 1–3 เช่น เรื่อง สระใอไม้ม้วน สระไอไม้มลาย ไตรยางศ์ คำราชาศัพท์",
      },
      { title: "พิมพ์ใช้เองได้ (PDF)", desc: "AR Marker พร้อมพิมพ์บนกระดาษ A4" },
      { title: "Low-cost Innovation", desc: "ใช้งานได้โดยไม่ต้องใช้อุปกรณ์ราคาแพง" },
      {
        title: "Interactive",
        desc: "สื่อ AR แบบมีปฏิสัมพันธ์ให้ผู้เรียนได้มีปฏิสัมพันธ์กับเนื้อหา ครูผู้สอนสามารถนำไปประยุกต์ออกแบบแผนการเรียนรู้ที่เหมาะสมกับนักเรียนได้",
      },
      { title: "ขยายผลระดับประเทศ", desc: "รองรับการนำไปใช้ในสถานศึกษาทั่วประเทศ" },
    ],
  },
  how: {
    eyebrow: "วิธีใช้งาน",
    title: "จากกระดาษสู่ AR ใน 5 ขั้นตอน",
    intro:
      "ครูดาวน์โหลดและพิมพ์การ์ด AR Marker ของบทเรียน ติดตั้งแอปพลิเคชัน AR บนแท็บเล็ตหรือสมาร์ตโฟน จากนั้นให้นักเรียนส่องกล้องไปที่การ์ด เนื้อหา 3 มิติจะปรากฏขึ้นให้สำรวจและทำกิจกรรมได้ทันที",
    steps: [
      { title: "ดาวน์โหลด", desc: "ดาวน์โหลดไฟล์ AR Marker (PDF) และติดตั้งแอปพลิเคชัน AR ของบทเรียน" },
      { title: "พิมพ์", desc: "พิมพ์การ์ด Marker ขนาด A6 บนกระดาษ A4 แล้วตัดตามเส้น" },
      { title: "เปิดแอปพลิเคชัน", desc: "เปิดแอปพลิเคชัน AR ของบทเรียนบนแท็บเล็ตหรือสมาร์ตโฟน" },
      { title: "สแกน", desc: "ถืออุปกรณ์ห่างจากการ์ด 30–50 ซม. เอียงทำมุม 45°–60°" },
      { title: "เรียนรู้", desc: "สำรวจฉาก 3 มิติ และทำกิจกรรมแบบโต้ตอบ" },
    ],
    videoTitle: "วิดีโอตัวอย่างขั้นตอนการใช้งาน",
    videoSrc: "",
    videoCaption: "",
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
    brand: "CU-AR (Primary Ed_Science & Thai) Project",
    support: supportText,
    copyright: "Copyright 2026 CONNEXT ED. All rights reserved.",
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
      { key: "cta1", label: "ปุ่มที่ 1 (ไปที่วิธีใช้งาน)", type: "text" },
      { key: "cta2", label: "ปุ่มที่ 2 (ไปที่ดาวน์โหลด)", type: "text" },
      { key: "image", label: "ภาพหลัก (เว้นว่าง = ใช้ภาพแท็บเล็ตแสดงบทเรียนจริง)", type: "image" },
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
      { key: "projectName", label: "ชื่อโครงการ", type: "textarea" },
      { key: "projectSubtitle", label: "ชื่อชุดสื่อ", type: "textarea" },
      { key: "support", label: "ข้อความผู้สนับสนุนโครงการ", type: "textarea" },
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
    key: "how",
    label: "วิธีใช้งาน",
    fields: [
      { key: "eyebrow", label: "หัวข้อย่อยด้านบน", type: "text" },
      { key: "title", label: "หัวเรื่อง", type: "text" },
      { key: "intro", label: "คำอธิบายอย่างย่อ", type: "textarea" },
      { key: "videoTitle", label: "หัวข้อวิดีโอ", type: "text" },
      { key: "videoSrc", label: "วิดีโอตัวอย่างขั้นตอน (เว้นว่าง = ไม่แสดงวิดีโอ)", type: "video" },
      { key: "videoCaption", label: "คำอธิบายใต้วิดีโอ", type: "text" },
    ],
    lists: [
      {
        key: "steps",
        label: "ขั้นตอน",
        addLabel: "เพิ่มขั้นตอน",
        fields: [
          { key: "title", label: "ชื่อขั้นตอน", type: "text" },
          { key: "desc", label: "รายละเอียด", type: "textarea" },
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
      { key: "support", label: "ข้อความผู้สนับสนุน", type: "textarea" },
      { key: "copyright", label: "ข้อความลิขสิทธิ์", type: "text" },
    ],
    lists: [],
  },
];
