import { useEffect, useRef, useState, type ReactNode } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { downloadFiles, formatMB, saveAs, totalSize, type DownloadFile, type DownloadProgress } from "@/lib/downloadFiles";

type Status = { state: "idle" } | { state: "downloading"; progress: DownloadProgress } | { state: "done" };

interface Props {
  files: DownloadFile[];
  /** ชื่อชุดไฟล์ในข้อความแจ้งเตือน เช่น "AR Marker วิทยาศาสตร์ ป.1" */
  title: string;
  icon: ReactNode;
  children: ReactNode;
  variant?: ButtonProps["variant"];
  className?: string;
  /** แถบความคืบหน้าในปุ่ม ต้องตัดกับสีพื้นปุ่ม */
  progressClassName?: string;
  onStart?: () => void;
}

/**
 * ปุ่มดาวน์โหลดไฟล์ใหญ่: บอกขนาดก่อนกด, กดแล้วเห็น % ในปุ่มทันที พร้อมจำนวนไฟล์/MB และปุ่มยกเลิก,
 * เสร็จแล้วบอกว่าไฟล์อยู่ที่โฟลเดอร์ดาวน์โหลด, ถ้าโหลดไม่สำเร็จมีปุ่มเปิดไฟล์โดยตรงให้ลองอีกทาง
 */
const FileDownloadButton = ({ files, title, icon, children, variant, className, progressClassName = "bg-primary-foreground/25", onStart }: Props) => {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const abort = useRef<AbortController>();
  const size = formatMB(totalSize(files));

  // ยกเลิกการโหลดถ้าผู้ใช้ออกจากหน้า / คอมโพเนนต์ถูกถอด
  useEffect(() => () => abort.current?.abort(), []);

  // กลับเป็นปุ่มปกติหลังแจ้งว่าเสร็จสักครู่
  useEffect(() => {
    if (status.state !== "done") return;
    const t = setTimeout(() => setStatus({ state: "idle" }), 8000);
    return () => clearTimeout(t);
  }, [status.state]);

  const start = async () => {
    if (status.state === "downloading") return;
    onStart?.();
    const ctrl = new AbortController();
    abort.current = ctrl;
    let lastPct = -1;
    setStatus({ state: "downloading", progress: { index: 0, count: files.length, loaded: 0, total: totalSize(files) } });
    try {
      await downloadFiles(files, {
        signal: ctrl.signal,
        onProgress: (progress) => {
          // อัปเดตหน้าจอเฉพาะตอน % เปลี่ยน ไม่ต้อง render ทุก chunk
          const pct = Math.floor((progress.loaded / progress.total) * 100);
          if (pct === lastPct && progress.loaded < progress.total) return;
          lastPct = pct;
          setStatus({ state: "downloading", progress });
        },
      });
      setStatus({ state: "done" });
      toast.success(`ดาวน์โหลด ${title} เสร็จแล้ว`, {
        description: `${files.length > 1 ? `${files.length} ไฟล์ ` : ""}บันทึกไว้ในโฟลเดอร์ "ดาวน์โหลด" (Downloads) ของเครื่อง`,
      });
    } catch (err) {
      setStatus({ state: "idle" });
      if (ctrl.signal.aborted) {
        toast(`ยกเลิกการดาวน์โหลด ${title} แล้ว`);
        return;
      }
      console.error(err);
      toast.error(`ดาวน์โหลด ${title} ไม่สำเร็จ`, {
        description: "ตรวจสอบการเชื่อมต่ออินเทอร์เน็ตแล้วลองใหม่ หรือกด “เปิดไฟล์โดยตรง”",
        duration: 15000,
        action: { label: "เปิดไฟล์โดยตรง", onClick: () => files.forEach((f, i) => setTimeout(() => saveAs(f.url, f.name), i * 800)) },
      });
    }
  };

  const busy = status.state === "downloading";
  const progress = busy ? status.progress : undefined;
  const pct = progress ? Math.min(100, Math.floor((progress.loaded / progress.total) * 100)) : 0;

  // บรรทัดบน = สิ่งที่ปุ่มทำ / สถานะ, บรรทัดล่าง = จำนวนไฟล์และขนาด เพื่อให้รู้ล่วงหน้าว่าไฟล์ใหญ่
  const [main, sub] = progress
    ? [`กำลังดาวน์โหลด… ${pct}%`, `${progress.count > 1 ? `ไฟล์ ${progress.index + 1}/${progress.count} · ` : ""}${formatMB(progress.loaded)} จาก ${size}`]
    : status.state === "done"
      ? ["ดาวน์โหลดเสร็จแล้ว", `อยู่ในโฟลเดอร์ "ดาวน์โหลด" ของเครื่อง`]
      : [children, `${files.length > 1 ? `${files.length} ไฟล์` : "PDF"} · ${size}`];

  return (
    <div>
      <Button
        variant={variant}
        size="sm"
        className={cn("relative h-auto min-h-9 w-full justify-start overflow-hidden whitespace-normal py-2", busy && "cursor-progress", className)}
        onClick={start}
        aria-busy={busy}
      >
        {busy && (
          <span aria-hidden className={cn("absolute inset-y-0 left-0 transition-[width] duration-300", progressClassName)} style={{ width: `${pct}%` }} />
        )}
        <span className="relative flex w-full items-center gap-2.5">
          {busy ? <Loader2 className="animate-spin" /> : status.state === "done" ? <CheckCircle2 /> : icon}
          <span className="flex min-w-0 flex-col text-left leading-snug">
            <span>{main}</span>
            <span className="text-xs font-normal opacity-80">{sub}</span>
          </span>
        </span>
      </Button>

      <div aria-live="polite" className="text-xs text-muted-foreground">
        {progress && (
          <div className="flex items-start gap-2 px-1 pt-1.5">
            {progress.count > 1 && <span>ถ้าเบราว์เซอร์ถามเรื่องดาวน์โหลดหลายไฟล์ ให้กด “อนุญาต”</span>}
            <button type="button" onClick={() => abort.current?.abort()} className="ml-auto shrink-0 font-semibold text-primary underline-offset-4 hover:underline">
              ยกเลิก
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileDownloadButton;
