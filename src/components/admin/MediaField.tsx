import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import { uploadMedia } from "@/hooks/useSiteContent";

interface Props {
  value: string;
  onChange: (v: string) => void;
  kind: "image" | "video";
  label: string;
}

const MediaField = ({ value, onChange, kind, label }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const pick = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    try {
      const url = await uploadMedia(file);
      onChange(url);
      toast.success("อัปโหลดสำเร็จ");
    } catch (e) {
      toast.error("อัปโหลดไม่สำเร็จ", { description: e instanceof Error ? e.message : String(e) });
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <div className="flex gap-3 items-start">
        <div className="h-20 w-28 shrink-0 rounded-lg overflow-hidden bg-muted grid place-items-center">
          {value ? (
            kind === "image" ? (
              <img src={value} alt={label} className="h-full w-full object-cover" />
            ) : (
              <video src={value} className="h-full w-full object-cover" muted preload="metadata" />
            )
          ) : (
            <span className="text-[10px] text-muted-foreground">ไม่มีไฟล์</span>
          )}
        </div>
        <div className="flex-1 space-y-2">
          <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder="วางลิงก์ไฟล์ หรืออัปโหลด" />
          <input
            ref={inputRef}
            type="file"
            accept={kind === "image" ? "image/*" : "video/*"}
            hidden
            onChange={(e) => pick(e.target.files?.[0])}
          />
          <Button type="button" variant="outline" size="sm" disabled={busy} onClick={() => inputRef.current?.click()}>
            <Upload className="h-4 w-4 mr-1.5" />
            {busy ? "กำลังอัปโหลด..." : kind === "image" ? "อัปโหลดรูป" : "อัปโหลดวิดีโอ"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MediaField;
