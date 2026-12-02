import facultyLogo from "@/assets/logos/faculty-of-education-chula.png";
import connextLogo from "@/assets/logos/connext-ed.png";
import cpfLogo from "@/assets/logos/cpf.png";
import partnersCombined from "@/assets/logos/partners-combined.webp";
import { cn } from "@/lib/utils";

// ลำดับตามที่แหล่งทุนกำหนด: (1) คณะครุศาสตร์ จุฬาฯ (2) มูลนิธิสานอนาคตการศึกษา (3) CPF
export const partnerLogos = [
  { src: facultyLogo, alt: "คณะครุศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย", width: 249 },
  { src: connextLogo, alt: "มูลนิธิสานอนาคตการศึกษา คอนเน็กซ์อีดี (CONNEXT ED)", width: 632 },
  { src: cpfLogo, alt: "บริษัท เจริญโภคภัณฑ์อาหาร จำกัด (มหาชน) (CPF)", width: 160 },
];

interface Props {
  /** Tailwind height class applied to every logo, e.g. "h-10" */
  heightClass?: string;
  className?: string;
  divider?: boolean;
}

const PartnerLogos = ({ heightClass = "h-10", className, divider = true }: Props) => (
  <div className={cn("flex items-center gap-3 sm:gap-4", className)}>
    {partnerLogos.map((logo, i) => (
      <div key={logo.alt} className="flex items-center gap-3 sm:gap-4">
        {divider && i > 0 && <span aria-hidden className="h-3/4 w-px self-stretch bg-border" />}
        <img
          src={logo.src}
          alt={logo.alt}
          width={logo.width}
          height={160}
          className={cn(heightClass, "w-auto object-contain")}
          loading="eager"
          decoding="async"
        />
      </div>
    ))}
  </div>
);

// ภาพรวม 3 โลโก้ในไฟล์เดียว (Logo_EDU_EN connext cpf.png จากแหล่งทุน) ใช้ที่หัวเว็บและท้ายเว็บ
export const PartnerLogosCombined = ({ className }: { className?: string }) => (
  <img
    src={partnersCombined}
    alt={partnerLogos.map((l) => l.alt).join(" · ")}
    width={1077}
    height={200}
    className={cn("w-auto object-contain", className)}
    loading="eager"
    decoding="async"
  />
);

export default PartnerLogos;
