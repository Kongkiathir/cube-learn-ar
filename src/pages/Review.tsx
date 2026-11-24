import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import MarkerStatus from "@/components/site/MarkerStatus";
import ModelStatus from "@/components/site/ModelStatus";

/** หน้าภายในสำหรับทีมผู้เชี่ยวชาญตรวจสอบ Marker/Model (ไม่แสดงบนหน้าเว็บหลัก) */
const Review = () => (
  <div className="min-h-screen bg-background">
    <header className="border-b border-border/60">
      <div className="container flex h-14 items-center justify-between">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> กลับหน้าหลัก
        </Link>
        <span className="text-sm font-semibold">สถานะการตรวจสอบสื่อ (ภายใน)</span>
      </div>
    </header>
    <main>
      <MarkerStatus />
      <ModelStatus />
    </main>
  </div>
);

export default Review;
