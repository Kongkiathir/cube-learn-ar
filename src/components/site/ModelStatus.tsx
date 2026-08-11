import { useState } from "react";
import { CheckCircle2, Clock, ExternalLink, Boxes } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { modelData } from "@/data/modelStatus";

const subjects = ["ภาษาไทย", "วิทยาศาสตร์"] as const;

const ModelStatus = () => {
  const [subject, setSubject] = useState<(typeof subjects)[number]>("ภาษาไทย");
  const rows = modelData.filter((d) => d.subject === subject);

  const total = modelData.reduce((n, s) => n + s.lessons.reduce((m, l) => m + l.items.length, 0), 0);
  const done = modelData.reduce(
    (n, s) => n + s.lessons.reduce((m, l) => m + l.items.filter((i) => i.status === "ok").length, 0),
    0
  );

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
              ตรวจสอบแล้ว <strong className="text-foreground">{done}</strong> จากทั้งหมด{" "}
              <strong className="text-foreground">{total}</strong> โมเดล
            </span>
          </div>
        </div>

        <div className="flex justify-center gap-2 mb-8">
          {subjects.map((s) => (
            <Button key={s} variant={subject === s ? "default" : "outline"} onClick={() => setSubject(s)}>
              {s}
            </Button>
          ))}
        </div>

        <div className="space-y-8">
          {rows.map((row) => (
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
                      <th scope="col" className="p-3 w-44">ประเภท</th>
                      <th scope="col" className="p-3 w-44">สถานะ</th>
                      <th scope="col" className="p-3 w-40">หมายเหตุ</th>
                      <th scope="col" className="p-3 w-24">ไฟล์</th>
                    </tr>
                  </thead>
                  <tbody>
                    {row.lessons.map((lesson) =>
                      lesson.items.map((it, i) => (
                        <tr key={`${lesson.title}-${i}`} className="border-t border-border/60 hover:bg-muted/30 transition-colors">
                          {i === 0 && (
                            <td rowSpan={lesson.items.length} className="p-3 align-top font-medium min-w-[14rem]">
                              {lesson.title}
                            </td>
                          )}
                          <td className="p-3">{it.type}</td>
                          <td className="p-3">
                            {it.status === "ok" ? (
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
                          </td>
                          <td className="p-3 text-muted-foreground">{it.note ?? "-"}</td>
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
                        </tr>
                      ))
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

export default ModelStatus;
