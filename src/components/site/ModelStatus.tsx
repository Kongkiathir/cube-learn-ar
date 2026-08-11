import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Clock, ExternalLink, Boxes, XCircle, Wrench, Pencil, Search, Eye, MessageSquarePlus } from "lucide-react";
import { ModelPreview } from "@/components/site/ModelPreview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { modelData } from "@/data/modelStatus";

const subjects = ["ภาษาไทย", "วิทยาศาสตร์"] as const;
const grades = ["ป.1", "ป.2", "ป.3"] as const;

type StatusKey = "pending" | "passed" | "failed" | "revising";

const STATUS: Record<
  StatusKey,
  { label: string; desc: string; icon: typeof Clock; variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  pending: {
    label: "รอการตรวจสอบ",
    desc: "ส่งโมเดลเข้าระบบแล้ว อยู่ระหว่างรอผู้เชี่ยวชาญพิจารณา",
    icon: Clock,
    variant: "secondary",
  },
  passed: {
    label: "ผ่าน",
    desc: "ผู้เชี่ยวชาญเห็นชอบ (กรอก OK) พร้อมนำไปใช้ผลิตสื่อ AR",
    icon: CheckCircle2,
    variant: "default",
  },
  failed: {
    label: "ไม่ผ่าน",
    desc: "ต้องจัดทำใหม่ เนื่องจากไม่สอดคล้องกับเนื้อหาหรือคุณภาพไม่ถึงเกณฑ์",
    icon: XCircle,
    variant: "destructive",
  },
  revising: {
    label: "กำลังแก้ไข",
    desc: "ทีมผลิตกำลังปรับแก้ตามข้อเสนอแนะ และจะส่งตรวจอีกครั้ง",
    icon: Wrench,
    variant: "outline",
  },
};

const STORAGE_KEY = "cu-ai-model-status";
const COMMENTS_KEY = "cu-ai-model-comments";
const keyOf = (subject: string, grade: string, lesson: string, i: number) => `${subject}|${grade}|${lesson}|${i}`;

const StatusBadge = ({ status }: { status: StatusKey }) => {
  const s = STATUS[status];
  const Icon = s.icon;
  return (
    <Badge variant={s.variant} className="gap-1">
      <Icon className="h-3.5 w-3.5" />
      {s.label}
    </Badge>
  );
};

const ModelStatus = () => {
  const [subject, setSubject] = useState<(typeof subjects)[number]>("ภาษาไทย");
  const [gradeFilter, setGradeFilter] = useState<string>("ทั้งหมด");
  const [query, setQuery] = useState("");
  const [overrides, setOverrides] = useState<Record<string, StatusKey>>({});
  const [preview, setPreview] = useState<{ type: string; title: string; url: string | null } | null>(null);
  const [comments, setComments] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<{ k: string; label: string } | null>(null);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setOverrides(JSON.parse(raw));
      const rawC = localStorage.getItem(COMMENTS_KEY);
      if (rawC) setComments(JSON.parse(rawC));
    } catch {
      /* ignore */
    }
  }, []);

  const setStatus = (k: string, value: StatusKey) => {
    setOverrides((prev) => {
      const next = { ...prev, [k]: value };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
    toast.success("อัปเดตสถานะแล้ว", { description: STATUS[value].label });
  };

  const saveComment = () => {
    if (!editing) return;
    const value = draft.trim();
    setComments((prev) => {
      const next = { ...prev };
      if (value) next[editing.k] = value;
      else delete next[editing.k];
      try {
        localStorage.setItem(COMMENTS_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
    toast.success(value ? "บันทึกหมายเหตุผู้ตรวจแล้ว" : "ลบหมายเหตุผู้ตรวจแล้ว");
    setEditing(null);
  };


  const resolve = (subject: string, grade: string, lesson: string, i: number, base: string): StatusKey =>
    overrides[keyOf(subject, grade, lesson, i)] ?? (base === "ok" ? "passed" : "pending");

  const q = query.trim().toLowerCase();
  const matchLesson = (subj: string, grade: string, l: { title: string; items: { type: string; note?: string | null }[] }) =>
    q === "" ||
    l.title.toLowerCase().includes(q) ||
    l.items.some(
      (it, i) =>
        it.type.toLowerCase().includes(q) ||
        (it.note ?? "").toLowerCase().includes(q) ||
        (comments[keyOf(subj, grade, l.title, i)] ?? "").toLowerCase().includes(q)
    );
  const rows = modelData.filter(
    (d) =>
      d.subject === subject &&
      (gradeFilter === "ทั้งหมด" || d.grade === gradeFilter) &&
      d.lessons.some((l) => matchLesson(d.subject, d.grade, l))
  );

  const counts = useMemo(() => {
    const c: Record<StatusKey, number> = { pending: 0, passed: 0, failed: 0, revising: 0 };
    let total = 0;
    modelData.forEach((s) =>
      s.lessons.forEach((l) =>
        l.items.forEach((it, i) => {
          c[resolve(s.subject, s.grade, l.title, i, it.status)]++;
          total++;
        })
      )
    );
    return { ...c, total };
  }, [overrides]);

  return (
    <section id="model-status" className="py-20 lg:py-28">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">การตรวจสอบคุณภาพ</p>
          <h2 className="mt-3 text-3xl lg:text-5xl font-bold">สถานะการตรวจสอบ Model</h2>
          <p className="mt-5 text-lg text-muted-foreground">
            รายการโมเดล 3 มิติ (ตัวละคร ฉาก และวัตถุประกอบฉาก) ของวิชาภาษาไทยและวิทยาศาสตร์ ระดับชั้น ป.1–ป.3
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-card border border-border/60 px-5 py-2 shadow-soft">
            <Boxes className="h-4 w-4 text-primary" />
            <span className="text-sm">
              ผ่านแล้ว <strong className="text-foreground">{counts.passed}</strong> จากทั้งหมด{" "}
              <strong className="text-foreground">{counts.total}</strong> โมเดล
            </span>
          </div>
        </div>

        <div className="mx-auto max-w-4xl mb-8 rounded-2xl border border-border/60 bg-card p-6 shadow-soft">
          <h3 className="font-bold mb-4">คำอธิบายความหมายของสถานะ</h3>
          <ul className="grid sm:grid-cols-2 gap-4">
            {(Object.keys(STATUS) as StatusKey[]).map((k) => (
              <li key={k} className="flex items-start gap-3">
                <StatusBadge status={k} />
                <p className="text-sm text-muted-foreground flex-1">
                  {STATUS[k].desc}
                  <span className="block text-xs mt-0.5">
                    ปัจจุบัน {counts[k]} รายการ
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mb-8 max-w-3xl mx-auto">
          <div className="flex justify-center gap-2">
            {subjects.map((s) => (
              <Button key={s} variant={subject === s ? "default" : "outline"} onClick={() => setSubject(s)}>
                {s}
              </Button>
            ))}
          </div>
          <div className="flex justify-center gap-2 flex-wrap">
            {["ทั้งหมด", ...grades].map((g) => (
              <Button
                key={g}
                size="sm"
                variant={gradeFilter === g ? "default" : "outline"}
                onClick={() => setGradeFilter(g)}
              >
                {g}
              </Button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาเนื้อหา / ประเภท / หมายเหตุ"
              className="pl-9 w-full sm:w-72"
              aria-label="ค้นหาในตาราง Model"
            />
          </div>
        </div>

        <div className="space-y-8">
          {rows.map((row) => {
            const visibleLessons = row.lessons.filter((l) => matchLesson(row.subject, row.grade, l));
            if (visibleLessons.length === 0) return null;
            return (
            <div key={row.grade} className="rounded-2xl border border-border/60 bg-card shadow-soft overflow-hidden">
              <div className="px-6 py-4 border-b border-border/60 bg-muted/40">
                <h3 className="text-lg font-bold">
                  {row.subject} · ชั้นประถมศึกษาปีที่ {row.grade.replace("ป.", "")}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <caption className="sr-only">
                    ตารางสถานะการตรวจสอบ Model วิชา{row.subject} ชั้น {row.grade}
                  </caption>
                  <thead className="bg-muted/50">
                    <tr className="text-left">
                      <th scope="col" className="p-3">เนื้อหา</th>
                      <th scope="col" className="p-3 w-40">ประเภท</th>
                      <th scope="col" className="p-3 w-44">สถานะ</th>
                      <th scope="col" className="p-3 w-36">หมายเหตุ</th>
                      <th scope="col" className="p-3 w-56">หมายเหตุผู้ตรวจ</th>
                      <th scope="col" className="p-3 w-28">พรีวิว 3D</th>
                      <th scope="col" className="p-3 w-20">ไฟล์</th>
                      <th scope="col" className="p-3 w-36">อัปเดต</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleLessons.map((lesson) =>
                      lesson.items.map((it, i) => {
                        const k = keyOf(row.subject, row.grade, lesson.title, i);
                        const current = resolve(row.subject, row.grade, lesson.title, i, it.status);
                        return (
                          <tr key={k} className="border-t border-border/60 hover:bg-muted/30 transition-colors">
                            {i === 0 && (
                              <td rowSpan={lesson.items.length} className="p-3 align-top font-medium min-w-[14rem]">
                                {lesson.title}
                              </td>
                            )}
                            <td className="p-3">{it.type}</td>
                            <td className="p-3">
                              <StatusBadge status={current} />
                            </td>
                            <td className="p-3 text-muted-foreground">{it.note ?? "-"}</td>
                            <td className="p-3 align-top">
                              {comments[k] ? (
                                <p className="whitespace-pre-wrap text-foreground">{comments[k]}</p>
                              ) : (
                                <span className="text-muted-foreground">ยังไม่มีหมายเหตุ</span>
                              )}
                              <Button
                                variant="ghost"
                                size="sm"
                                className="mt-1 px-2 text-primary"
                                aria-label={`บันทึกหมายเหตุผู้ตรวจสำหรับ ${it.type} ในบทเรียน ${lesson.title}`}
                                onClick={() => {
                                  setDraft(comments[k] ?? "");
                                  setEditing({ k, label: `${lesson.title} · ${it.type}` });
                                }}
                              >
                                <MessageSquarePlus className="h-3.5 w-3.5 mr-1.5" />
                                {comments[k] ? "แก้ไขหมายเหตุ" : "เพิ่มหมายเหตุ"}
                              </Button>
                            </td>
                            <td className="p-3">
                              <Button
                                variant="secondary"
                                size="sm"
                                aria-label={`พรีวิว 3 มิติ ${it.type} ในบทเรียน ${lesson.title}`}
                                onClick={() => setPreview({ type: it.type, title: lesson.title, url: it.url })}
                              >
                                <Eye className="h-3.5 w-3.5 mr-1.5" />
                                พรีวิว
                              </Button>
                            </td>
                            <td className="p-3">
                              {it.url ? (
                                <a
                                  href={it.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-primary hover:underline"
                                >
                                  เปิด <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              ) : (
                                <span className="text-muted-foreground">-</span>
                              )}
                            </td>
                            <td className="p-3">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="outline" size="sm" aria-label={`อัปเดตสถานะของ ${it.type} ในบทเรียน ${lesson.title}`}>
                                    <Pencil className="h-3.5 w-3.5 mr-1.5" />
                                    อัปเดตสถานะ
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuLabel>เลือกสถานะใหม่</DropdownMenuLabel>
                                  <DropdownMenuSeparator />
                                  {(Object.keys(STATUS) as StatusKey[]).map((s) => {
                                    const Icon = STATUS[s].icon;
                                    return (
                                      <DropdownMenuItem key={s} onClick={() => setStatus(k, s)}>
                                        <Icon className="h-4 w-4 mr-2" />
                                        {STATUS[s].label}
                                        {current === s && <span className="ml-auto text-xs text-muted-foreground">ปัจจุบัน</span>}
                                      </DropdownMenuItem>
                                    );
                                  })}
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            );
          })}
          {rows.length === 0 && (
            <p className="text-center text-muted-foreground py-10">ไม่พบรายการที่ตรงกับการค้นหา</p>
          )}
        </div>
      </div>

      {preview && (
        <ModelPreview
          open
          onClose={() => setPreview(null)}
          type={preview.type}
          title={preview.title}
          url={preview.url}
        />
      )}

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>หมายเหตุ/คอมเมนต์ของผู้ตรวจ</DialogTitle>
            <DialogDescription>{editing?.label}</DialogDescription>
          </DialogHeader>
          <Textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={5}
            placeholder="ระบุข้อเสนอแนะ เช่น ปรับสัดส่วนโมเดล / แก้สีให้ตรงกับเนื้อหา"
            aria-label="ข้อความหมายเหตุผู้ตรวจ"
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditing(null)}>
              ยกเลิก
            </Button>
            <Button onClick={saveComment}>บันทึก</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ModelStatus;
