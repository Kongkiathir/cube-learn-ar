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

export interface Lesson {
  subject: Subject;
  grade: Grade;
  title: string;
  /** ชื่อแอปตามรูปแบบที่แหล่งทุนกำหนด: ชื่อวิชาภาษาอังกฤษ ชั้น ชื่อบท */
  appName: string;
  icon: string;
}

export const lessons: Lesson[] = [
  { subject: "วิทยาศาสตร์", grade: "ป.1", title: "ร่างกายของสัตว์", appName: "Science ป.1 ร่างกายของสัตว์", icon: sciP1AnimalBody },
  { subject: "วิทยาศาสตร์", grade: "ป.1", title: "บริเวณที่สัตว์อาศัยอยู่", appName: "Science ป.1 บริเวณที่สัตว์อาศัยอยู่", icon: sciP1Habitat },
  { subject: "วิทยาศาสตร์", grade: "ป.1", title: "เสียงรอบตัว", appName: "Science ป.1 เสียงรอบตัว", icon: sciP1Sound },
  { subject: "วิทยาศาสตร์", grade: "ป.2", title: "สิ่งมีชีวิต", appName: "Science ป.2 สิ่งมีชีวิต", icon: sciP2LivingThings },
  { subject: "วิทยาศาสตร์", grade: "ป.2", title: "ประโยชน์ของพืช", appName: "Science ป.2 ประโยชน์ของพืช", icon: sciP2PlantBenefits },
  { subject: "วิทยาศาสตร์", grade: "ป.2", title: "ส่วนประกอบของดิน", appName: "Science ป.2 ส่วนประกอบของดิน", icon: sciP2Soil },
  { subject: "วิทยาศาสตร์", grade: "ป.3", title: "Life Cycle", appName: "Science ป.3 Life Cycle", icon: sciP3LifeCycle },
  { subject: "วิทยาศาสตร์", grade: "ป.3", title: "Natural vs Man-made", appName: "Science ป.3 Natural vs Manmade", icon: sciP3NaturalManmade },
  { subject: "วิทยาศาสตร์", grade: "ป.3", title: "How Electricity is Generated", appName: "Science ป.3 How Electricity is Generated", icon: sciP3Electricity },
  { subject: "ภาษาไทย", grade: "ป.1", title: "สระใอ ไม้ม้วน และสระไอ ไม้มลาย", appName: "Thai ป.1 สระใอ ไม้ม้วน สระไอ ไม้มลาย", icon: thP1SaraAi },
  { subject: "ภาษาไทย", grade: "ป.1", title: "มาตราตัวสะกด แม่กด", appName: "Thai ป.1 แม่กด", icon: thP1MaeKod },
  { subject: "ภาษาไทย", grade: "ป.1", title: "วรรณคดีลำนำ เรื่อง มาเล่นกันไหม", appName: "Thai ป.1 มาเล่นกันไหม", icon: thP1Play },
  { subject: "ภาษาไทย", grade: "ป.2", title: "ไตรยางศ์", appName: "Thai ป.2 ไตรยางศ์", icon: thP2Triyang },
  { subject: "ภาษาไทย", grade: "ป.2", title: "การผันวรรณยุกต์อักษรสูง", appName: "Thai ป.2 การผันวรรณยุกต์อักษรสูง", icon: thP2Tone },
  { subject: "ภาษาไทย", grade: "ป.2", title: "ภาษาไทยมาตรฐานและภาษาถิ่น", appName: "Thai ป.2 ภาษาไทยมาตรฐานและภาษาถิ่น", icon: thP2Dialect },
  { subject: "ภาษาไทย", grade: "ป.3", title: "มาตรากด", appName: "Thai ป.3 มาตรากด", icon: thP3MatraKod },
  { subject: "ภาษาไทย", grade: "ป.3", title: "คำราชาศัพท์", appName: "Thai ป.3 คำราชาศัพท์", icon: thP3RoyalWords },
  { subject: "ภาษาไทย", grade: "ป.3", title: "อ่านจับใจความ เรื่องปฏิบัติการสายลับจิ๋ว", appName: "Thai ป.3 การอ่าน", icon: thP3Reading },
];

export const grades: Grade[] = ["ป.1", "ป.2", "ป.3"];
export const subjects: Subject[] = ["วิทยาศาสตร์", "ภาษาไทย"];

export const findLesson = (subject: Subject, title: string) =>
  lessons.find((l) => l.subject === subject && l.title === title)!;
