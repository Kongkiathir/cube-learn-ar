// รายการบทเรียนจริงของโครงการ (ตรงกับแอป AR และ Marker ที่ผลิตจริง)
import sciP1AnimalBody from "@/assets/lessons/sci-p1-animal-body.webp";
import sciP1Habitat from "@/assets/lessons/sci-p1-habitat.webp";
import sciP1Sound from "@/assets/lessons/sci-p1-sound.webp";
import sciP2LivingThings from "@/assets/lessons/sci-p2-living-things.webp";
import sciP2PlantBenefits from "@/assets/lessons/sci-p2-plant-benefits.webp";
import sciP2Soil from "@/assets/lessons/sci-p2-soil.webp";
import sciP3LifeCycle from "@/assets/lessons/sci-p3-life-cycle.webp";
import sciP3NaturalManmade from "@/assets/lessons/sci-p3-natural-manmade.webp";
import sciP3Electricity from "@/assets/lessons/sci-p3-electricity.webp";
import thP1SaraAi from "@/assets/lessons/th-p1-sara-ai.webp";
import thP1MaeKod from "@/assets/lessons/th-p1-mae-kod.webp";
import thP1Play from "@/assets/lessons/th-p1-play.webp";
import thP2Triyang from "@/assets/lessons/th-p2-triyang.webp";
import thP2Tone from "@/assets/lessons/th-p2-tone.webp";
import thP2Dialect from "@/assets/lessons/th-p2-dialect.webp";
import thP3MatraKod from "@/assets/lessons/th-p3-matra-kod.webp";
import thP3RoyalWords from "@/assets/lessons/th-p3-royal-words.webp";
import thP3Reading from "@/assets/lessons/th-p3-reading.webp";

export type Subject = "วิทยาศาสตร์" | "ภาษาไทย";
export type Grade = "ป.1" | "ป.2" | "ป.3";

/** ลิงก์ร้านแอปและภาพ QR Code ของแอปหนึ่งแพลตฟอร์ม */
export interface AppLink {
  url: string;
  qr: string;
}

export interface Lesson {
  subject: Subject;
  grade: Grade;
  title: string;
  /** ชื่อแอปตามรูปแบบที่แหล่งทุนกำหนด: ชื่อวิชาภาษาอังกฤษ ชั้น ชื่อบท */
  appName: string;
  icon: string;
  android: AppLink;
  /** ยังไม่มีแอป iOS: เมื่อพร้อมให้ใส่ { url, qr } หน้าเว็บจะแสดงแทนช่อง "เร็ว ๆ นี้" เอง */
  ios?: AppLink;
  marker: MarkerPdf;
}

/** การ์ด AR Marker (PDF): url = ไฟล์ใน public/markers, name = ชื่อไฟล์เดิมจากทีมผลิตที่ผู้ใช้จะได้ตอนดาวน์โหลด */
export interface MarkerPdf {
  url: string;
  name: string;
  /**
   * ขนาดไฟล์ (ไบต์) ใช้แสดงบนปุ่มและคำนวณ % ตอนดาวน์โหลด
   * เปลี่ยนไฟล์ใน public/ แล้วต้องแก้ตัวเลขนี้ด้วย (src/test/lessons.test.ts จะเตือนถ้าไม่ตรง)
   */
  size: number;
}

// เก็บไฟล์บนเว็บด้วยชื่อรหัสบทเรียน (ส่วนก่อน "_" แรกของชื่อเดิม เช่น 10302.pdf) เลี่ยงปัญหาชื่อไฟล์ภาษาไทยใน URL
const marker = (name: string, size: number): MarkerPdf => ({ url: `/markers/${name.split("_")[0]}.pdf`, name, size });

const lessonPlanSizes: Record<string, number> = {
  sci1: 3_340_367,
  sci2: 2_469_879,
  sci3: 3_100_732,
  th1: 1_915_842,
  th2: 2_301_666,
  th3: 6_789_538,
};

/** แผนการจัดการเรียนรู้ (แผน A และ B ครบ 3 บท) 1 ไฟล์ต่อวิชาต่อชั้น ใน public/lesson-plans ดาวน์โหลดออกมาเป็นชื่อไฟล์เดิม */
export const lessonPlan = (subject: Subject, grade: Grade): MarkerPdf => {
  const [code, label] = subject === "ภาษาไทย" ? ["th", "ภาษาไทย"] : ["sci", "วิทย์"];
  const file = `${code}${grade.slice(-1)}`;
  return { url: `/lesson-plans/${file}.pdf`, name: `Lesson plan ${label} ${grade} แผนAและB.pdf`, size: lessonPlanSizes[file] };
};

// QR Code จาก Google Sheet ของโครงการ ตั้งชื่อไฟล์ตามรหัสแอป เช่น sci1_1.png = com.archula.sci1_1
const qrImages = import.meta.glob<string>("../assets/qr/*.png", { eager: true, import: "default" });

const android = (id: string): AppLink => ({
  url: `https://play.google.com/store/apps/details?id=com.archula.${id}`,
  qr: qrImages[`../assets/qr/${id}.png`],
});

export const lessons: Lesson[] = [
  { subject: "วิทยาศาสตร์", grade: "ป.1", title: "ร่างกายของสัตว์", appName: "Science ป.1 ร่างกายของสัตว์", icon: sciP1AnimalBody, android: android("sci1_1"), marker: marker("20101_Template A4_ เรื่องลักษณะและหน้าที่ของส่วนต่าง ๆ ของร่างกายสัตว์.pdf", 7_714_998) },
  { subject: "วิทยาศาสตร์", grade: "ป.1", title: "บริเวณที่สัตว์อาศัยอยู่", appName: "Science ป.1 บริเวณที่สัตว์อาศัยอยู่", icon: sciP1Habitat, android: android("sci1_2"), marker: marker("20102_Template A4_บริเวณที่สัตว์อาศัยอยู่.pdf", 11_398_101) },
  { subject: "วิทยาศาสตร์", grade: "ป.1", title: "เสียงรอบตัว", appName: "Science ป.1 เสียงรอบตัว", icon: sciP1Sound, android: android("sci1_3"), marker: marker("20103_Template A4_เรียงรอบตัว.pdf", 9_844_400) },
  { subject: "วิทยาศาสตร์", grade: "ป.2", title: "สิ่งมีชีวิต", appName: "Science ป.2 สิ่งมีชีวิต", icon: sciP2LivingThings, android: android("sci2_1"), marker: marker("20203_Template A4_เรื่องสิ่งมีชีวิต และสิ่งไม่มีชีวิต.pdf", 9_967_098) },
  { subject: "วิทยาศาสตร์", grade: "ป.2", title: "ประโยชน์ของพืช", appName: "Science ป.2 ประโยชน์ของพืช", icon: sciP2PlantBenefits, android: android("sci2_2"), marker: marker("20201_Template A4_ประโยชน์ของพืช.pdf", 9_623_988) },
  { subject: "วิทยาศาสตร์", grade: "ป.2", title: "ส่วนประกอบของดิน", appName: "Science ป.2 ส่วนประกอบของดิน", icon: sciP2Soil, android: android("sci2_3"), marker: marker("20202_Template A4_ส่วนประกอบของดิน.pdf", 9_205_639) },
  { subject: "วิทยาศาสตร์", grade: "ป.3", title: "Life Cycle", appName: "Science ป.3 Life Cycle", icon: sciP3LifeCycle, android: android("sci3_1"), marker: marker("20301_Template A4_Life Cycle.pdf", 10_285_410) },
  { subject: "วิทยาศาสตร์", grade: "ป.3", title: "Natural vs Man-made", appName: "Science ป.3 Natural vs Manmade", icon: sciP3NaturalManmade, android: android("sci3_2"), marker: marker("20302_Template A4_Natural VS Man made.pdf", 7_571_867) },
  { subject: "วิทยาศาสตร์", grade: "ป.3", title: "How Electricity is Generated", appName: "Science ป.3 How Electricity is Generated", icon: sciP3Electricity, android: android("sci3_3"), marker: marker("20303_Template A4_How electricity generated.pdf", 11_513_062) },
  { subject: "ภาษาไทย", grade: "ป.1", title: "สระใอ ไม้ม้วน และสระไอ ไม้มลาย", appName: "Thai ป.1 สระใอ ไม้ม้วน สระไอ ไม้มลาย", icon: thP1SaraAi, android: android("th1_1"), marker: marker("10101_Template A4_สระ สระใอ ไม้ม้วน สระไอ ไม้มลาย.pdf", 7_516_688) },
  { subject: "ภาษาไทย", grade: "ป.1", title: "มาตราตัวสะกด แม่กด", appName: "Thai ป.1 แม่กด", icon: thP1MaeKod, android: android("th1_2"), marker: marker("10102_Template A4_มาตราตัวสะกด มาตรากด.pdf", 9_865_962) },
  { subject: "ภาษาไทย", grade: "ป.1", title: "วรรณคดีลำนำ เรื่อง มาเล่นกันไหม", appName: "Thai ป.1 มาเล่นกันไหม", icon: thP1Play, android: android("th1_3"), marker: marker("10103_Template A4_วรรณคดีลำนำ บทที่ 2 เรื่อง มาเล่นกันไหม.pdf", 9_547_586) },
  { subject: "ภาษาไทย", grade: "ป.2", title: "ไตรยางศ์", appName: "Thai ป.2 ไตรยางศ์", icon: thP2Triyang, android: android("th2_1"), marker: marker("10201_Template A4_ไตรยางศ์.pdf", 8_157_373) },
  { subject: "ภาษาไทย", grade: "ป.2", title: "การผันวรรณยุกต์อักษรสูง", appName: "Thai ป.2 การผันวรรณยุกต์อักษรสูง", icon: thP2Tone, android: android("th2_2"), marker: marker("10202_Template A4_การผันวรรณยุกต์อักษรสูง.pdf", 10_536_380) },
  { subject: "ภาษาไทย", grade: "ป.2", title: "ภาษาไทยมาตรฐานและภาษาถิ่น", appName: "Thai ป.2 ภาษาไทยมาตรฐานและภาษาถิ่น", icon: thP2Dialect, android: android("th2_3"), marker: marker("10203_Template A4_ภาษาไทยมาตรฐานและภาษาถิ่น.pdf", 10_038_914) },
  { subject: "ภาษาไทย", grade: "ป.3", title: "มาตรากด", appName: "Thai ป.3 มาตรากด", icon: thP3MatraKod, android: android("th3_1"), marker: marker("10301_Template A4_มาตรากด.pdf", 10_809_015) },
  { subject: "ภาษาไทย", grade: "ป.3", title: "คำราชาศัพท์", appName: "Thai ป.3 คำราชาศัพท์", icon: thP3RoyalWords, android: android("th3_2"), marker: marker("10302_Template A4 _คำราชาศัพท์ (หมวดร่างกาย + ของใช้).pdf", 90_313_800) },
  { subject: "ภาษาไทย", grade: "ป.3", title: "อ่านจับใจความ เรื่องปฏิบัติการสายลับจิ๋ว", appName: "Thai ป.3 การอ่าน", icon: thP3Reading, android: android("th3_3"), marker: marker("10303_Template A4_อ่านจับใจความ เรื่องปฏิบัติการสายลับจิ๋ว.pdf", 9_429_527) },
];

export const grades: Grade[] = ["ป.1", "ป.2", "ป.3"];
export const subjects: Subject[] = ["วิทยาศาสตร์", "ภาษาไทย"];

export const findLesson = (subject: Subject, title: string) =>
  lessons.find((l) => l.subject === subject && l.title === title)!;
