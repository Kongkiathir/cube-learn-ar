import partnersCombined from "@/assets/logos/partners-combined.webp";
import { cn } from "@/lib/utils";

// ภาพรวม 3 โลโก้ในไฟล์เดียว (Logo_EDU_EN connext cpf.png จากแหล่งทุน)
// ลำดับตามที่แหล่งทุนกำหนด: (1) คณะครุศาสตร์ จุฬาฯ (2) มูลนิธิสานอนาคตการศึกษา (3) CPF
const alt = [
  "คณะครุศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย",
  "มูลนิธิสานอนาคตการศึกษา คอนเน็กซ์อีดี (CONNEXT ED)",
  "บริษัท เจริญโภคภัณฑ์อาหาร จำกัด (มหาชน) (CPF)",
].join(" · ");

/** className ใส่ความสูงด้วย Tailwind เช่น "h-10" ความกว้างปรับตามสัดส่วนภาพเอง */
const PartnerLogos = ({ className }: { className?: string }) => (
  <img
    src={partnersCombined}
    alt={alt}
    width={1077}
    height={200}
    className={cn("w-auto object-contain", className)}
    loading="eager"
    decoding="async"
  />
);

export default PartnerLogos;
