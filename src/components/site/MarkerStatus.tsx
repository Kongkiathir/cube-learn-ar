import { useState } from "react";
import { CheckCircle2, Clock, ExternalLink, ClipboardCheck, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { markerData } from "@/data/markerStatus";
import { useReviewStatus } from "@/hooks/useReviewStatus";

const subjects = ["ภาษาไทย", "วิทยาศาสตร์"] as const;
const SECRET = "2499";

type Review = "pass" | "fail";

const MarkerStatus = () => {
  const [subject, setSubject] = useState<(typeof subjects)[number]>("ภาษาไทย");
  const [codes, setCodes] = useState<Record<string, string>>({});
  const { entries, save } = useReviewStatus("marker");
  const rows = markerData.filter((d) => d.subject === subject);

  const setReview = async (key: string, value: Review) => {
    const ok = await save(key, { review: value });
    if (ok) toast.success(value === "pass" ? "บันทึกสถานะ: ผ่าน" : "บันทึกสถานะ: ไม่ผ่าน");
    else toast.error("บันทึกไม่สำเร็จ");
  };


  const total = markerData.reduce(
    (n, s) => n + s.lessons.reduce((m, l) => m + l.markers.length, 0),
    0
  );
  const done = markerData.reduce(
    (n, s) =>
      n +
      s.lessons.reduce(
        (m, l) =>
          m +
          l.markers.filter((k, i) => {
            const key = `${s.subject}|${s.grade}|${l.no}|${i}`;
            const review = entries[key]?.review;
            return review ? review === "pass" : k.status === "ok";
          }).length,
        0
      ),
    0
  );


  return (
    <section id="marker-status" className="py-20 lg:py-28 bg-muted/30">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">การตรวจสอบคุณภาพ</p>
          <h2 className="mt-3 text-3xl lg:text-5xl font-bold">สถานะการตรวจสอบ Marker</h2>
          <p className="mt-5 text-lg text-muted-foreground">
            รายการ Marker ทั้งหมดของวิชาภาษาไทยและวิทยาศาสตร์ ระดับชั้น ป.1–ป.3 พร้อมสถานะการยืนยันจากผู้เชี่ยวชาญ
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-card border border-border/60 px-5 py-2 shadow-soft">
            <ClipboardCheck className="h-4 w-4 text-primary" />
            <span className="text-sm">
              ตรวจสอบแล้ว <strong className="text-foreground">{done}</strong> จากทั้งหมด{" "}
              <strong className="text-foreground">{total}</strong> Marker
            </span>
          </div>
        </div>

        <div className="flex justify-center gap-2 mb-8">
          {subjects.map((s) => (
            <Button
              key={s}
              variant={subject === s ? "default" : "outline"}
              onClick={() => setSubject(s)}
            >
              {s}
            </Button>
          ))}
        </div>

        <div className="space-y-8">
          {rows.map((row) => (
            <div key={row.grade} className="rounded-2xl border border-border/60 bg-card shadow-soft overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 border-b border-border/60 bg-muted/40">
                <h3 className="text-lg font-bold">
                  {row.subject} · ชั้นประถมศึกษาปีที่ {row.grade.replace("ป.", "")}
                </h3>
                <span className="text-sm text-muted-foreground">ผู้พัฒนาเนื้อหา: {row.teacher}</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <caption className="sr-only">
                    ตารางสถานะการตรวจสอบ Marker วิชา{row.subject} ชั้น {row.grade}
                  </caption>
                  <thead className="bg-muted/50">
                    <tr className="text-left">
                      <th scope="col" className="p-3 w-16">บทที่</th>
                      <th scope="col" className="p-3">เนื้อหา</th>
                      <th scope="col" className="p-3">Marker</th>
                      <th scope="col" className="p-3 w-64">สถานะ</th>
                      <th scope="col" className="p-3 w-24">ไฟล์</th>
                    </tr>
                  </thead>
                  <tbody>
                    {row.lessons.map((lesson) =>
                      lesson.markers.map((m, i) => {
                        const key = `${row.subject}|${row.grade}|${lesson.no}|${i}`;
                        const unlocked = (codes[key] ?? "") === SECRET;
                        const review = entries[key]?.review;
                        return (
                        <tr key={`${lesson.no}-${i}`} className="border-t border-border/60 hover:bg-muted/30 transition-colors">
                          {i === 0 && (
                            <>
                              <td rowSpan={lesson.markers.length} className="p-3 align-top font-bold text-primary">
                                {lesson.no}
                              </td>
                              <td rowSpan={lesson.markers.length} className="p-3 align-top font-medium min-w-[12rem]">
                                {lesson.title}
                              </td>
                            </>
                          )}
                          <td className="p-3">
                            <span className="text-muted-foreground mr-1">{i + 1}.</span>
                            {m.name}
                          </td>
                          <td className="p-3 align-top">
                            {review === "pass" ? (
                              <Badge className="gap-1 bg-green-600 text-white hover:bg-green-600">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                ผ่าน
                              </Badge>
                            ) : review === "fail" ? (
                              <Badge variant="destructive" className="gap-1">
                                <XCircle className="h-3.5 w-3.5" />
                                ไม่ผ่าน
                              </Badge>
                            ) : m.status === "ok" ? (
                              <Badge className="gap-1">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                ตรวจสอบแล้ว
                              </Badge>
                            ) : (
                              <Badge variant="secondary" className="gap-1">
                                <Clock className="h-3.5 w-3.5" />
                                รอการตรวจสอบ
                              </Badge>
                            )}
                            <div className="mt-2 flex flex-wrap items-center gap-2">
                              <Input
                                value={codes[key] ?? ""}
                                onChange={(e) =>
                                  setCodes((p) => ({ ...p, [key]: e.target.value.slice(0, 4) }))
                                }
                                maxLength={4}
                                inputMode="numeric"
                                placeholder="รหัสลับ"
                                aria-label={`รหัสลับสำหรับ ${m.name}`}
                                className="h-8 w-24 text-center tracking-widest"
                              />
                              <Button
                                size="sm"
                                disabled={!unlocked}
                                onClick={() => setReview(key, "pass")}
                                className="h-8 bg-green-600 text-white hover:bg-green-700"
                              >
                                ผ่าน
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                disabled={!unlocked}
                                onClick={() => setReview(key, "fail")}
                                className="h-8"
                              >
                                ไม่ผ่าน
                              </Button>
                            </div>
                          </td>

                          <td className="p-3">
                            {m.url ? (
                              <a
                                href={m.url}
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
                        </tr>
                        );
                      })

                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarkerStatus;
