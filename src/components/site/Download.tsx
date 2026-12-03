import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FileDown, Smartphone, BookOpen, ScanLine, ClipboardList } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import FileDownloadButton from "@/components/site/FileDownloadButton";
import { grades, lessonPlan, lessons, subjects, type AppLink, type Lesson } from "@/data/lessons";

// องค์ประกอบจริงของชุด Printable Kit
const kitContents = [
  { icon: ScanLine, label: "การ์ด AR Marker (PDF)", note: "ขนาด A6 · พิมพ์บนกระดาษ A4" },
  { icon: Smartphone, label: "แอปพลิเคชัน AR รายบทเรียน", note: "แท็บเล็ต / สมาร์ตโฟน" },
  { icon: BookOpen, label: "คู่มือการใช้งาน", note: "สำหรับครูผู้สอน" },
  { icon: ClipboardList, label: "แผนการจัดการเรียนรู้", note: "ครบทุกบทเรียน" },
];

const kits = subjects.flatMap((subject) =>
  grades.map((grade) => ({
    subject,
    grade,
    lessons: lessons.filter((l) => l.subject === subject && l.grade === grade),
    plan: lessonPlan(subject, grade),
  }))
);

const gradeLabel = (g: string) => `ประถมศึกษาปีที่ ${g.replace("ป.", "")}`;

// ช่อง QR + ลิงก์ของแต่ละแพลตฟอร์ม ถ้ายังไม่มีแอป (iOS) แสดงช่องว่าง "เร็ว ๆ นี้"
const StoreTile = ({ platform, app, lesson }: { platform: "Android" | "iOS"; app?: AppLink; lesson: Lesson }) => (
  <div className="rounded-xl border border-border/60 bg-white p-3 flex flex-col items-center gap-2 text-center">
    <span className="text-xs font-semibold text-muted-foreground">{platform}</span>
    {app ? (
      <>
        <img src={app.qr} alt={`QR Code ดาวน์โหลดแอปพลิเคชัน ${lesson.title} (${platform})`} width={330} height={330} loading="lazy" className="h-28 w-28" />
        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
          onClick={() => trackEvent("app_store_click", { kit: lesson.subject, grade: lesson.grade, lesson: lesson.appName, platform })}
        >
          ดาวน์โหลดแอปพลิเคชัน
        </a>
      </>
    ) : (
      <>
        <div className="h-28 w-28 rounded-lg border-2 border-dashed border-border grid place-items-center text-xs text-muted-foreground">เร็ว ๆ นี้</div>
        <span className="text-sm text-muted-foreground">ยังไม่เปิดให้ดาวน์โหลด</span>
      </>
    )}
  </div>
);

const Download = () => (
  <section id="download" className="py-20 lg:py-28">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">ดาวน์โหลดชุดสื่อ (Printable Kit)</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">ชุดสื่อพร้อมใช้สำหรับครู</h2>
        <p className="mt-5 text-lg text-muted-foreground">เลือกระดับชั้นและรายวิชา ดาวน์โหลด พิมพ์ และนำไปสอนได้ทันที</p>
        <a href="#guide" className="mt-3 inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline">
          ใช้งานครั้งแรก? ดูคู่มือการใช้งานแอปพลิเคชัน
        </a>
      </div>

      {/* Kit contents */}
      <div className="bg-gradient-soft rounded-2xl p-6 lg:p-8 border border-border/60 mb-10">
        <h3 className="font-bold text-center mb-5">ภายในชุด Printable Kit ประกอบด้วย</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {kitContents.map((k) => (
            <div key={k.label} className="bg-white rounded-xl p-4 text-center shadow-soft">
              <div className="h-10 w-10 mx-auto rounded-lg bg-primary/10 grid place-items-center text-primary mb-2">
                <k.icon className="h-5 w-5" />
              </div>
              <div className="text-sm font-semibold">{k.label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{k.note}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kits.map((k) => (
          <div
            key={`${k.subject}-${k.grade}`}
            className={`card-hover bg-gradient-to-br ${k.subject === "วิทยาศาสตร์" ? "from-accent/50 to-muted border-primary/20" : "from-muted to-accent/50 border-secondary/30"} rounded-2xl p-7 border shadow-soft flex flex-col`}
          >
            <span className={`self-start text-xs font-semibold px-3 py-1 rounded-full ${k.subject === "วิทยาศาสตร์" ? "bg-primary/10 text-primary" : "bg-secondary/15 text-secondary"}`}>
              {gradeLabel(k.grade)}
            </span>
            <h3 className="mt-4 text-2xl font-bold">{k.subject}</h3>
            <ul className="mt-4 space-y-2.5">
              {k.lessons.map((l) => (
                <li key={l.appName} className="flex items-center gap-3">
                  <img src={l.icon} alt="" width={256} height={256} loading="lazy" className="h-10 w-10 shrink-0 rounded-lg object-cover shadow-soft" />
                  <span className="text-sm text-foreground/80 leading-snug">{l.title}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6 space-y-2">
              <FileDownloadButton
                variant="hero"
                files={k.lessons.map((l) => l.marker)}
                title={`AR Marker ${k.subject} ${k.grade}`}
                icon={<FileDown />}
                onStart={() => trackEvent("download", { kit: k.subject, grade: k.grade, type: "pdf" })}
              >
                ดาวน์โหลด AR Marker (PDF)
              </FileDownloadButton>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="soft" size="sm" className="w-full justify-start" onClick={() => trackEvent("download", { kit: k.subject, grade: k.grade, type: "app" })}>
                    <Smartphone /> ดาวน์โหลดแอปพลิเคชัน
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl">
                  <DialogHeader>
                    <DialogTitle>ดาวน์โหลดแอปพลิเคชัน · {k.subject} {k.grade}</DialogTitle>
                    <DialogDescription>สแกน QR Code ด้วยแท็บเล็ตหรือสมาร์ตโฟน หรือกด "ดาวน์โหลดแอปพลิเคชัน" ของแต่ละบทเรียน</DialogDescription>
                  </DialogHeader>
                  <ul className="divide-y divide-border/60">
                    {k.lessons.map((l) => (
                      <li key={l.appName} className="py-4 first:pt-0 last:pb-0">
                        <div className="flex items-center gap-3">
                          <img src={l.icon} alt="" width={256} height={256} loading="lazy" className="h-10 w-10 shrink-0 rounded-lg object-cover shadow-soft" />
                          <span className="font-semibold leading-snug">{l.title}</span>
                        </div>
                        <div className="mt-3 grid grid-cols-2 gap-3">
                          <StoreTile platform="Android" app={l.android} lesson={l} />
                          <StoreTile platform="iOS" app={l.ios} lesson={l} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </DialogContent>
              </Dialog>
              <FileDownloadButton
                variant="ghost"
                progressClassName="bg-primary/10"
                files={[k.plan]}
                title={`แผนการจัดการเรียนรู้ ${k.subject} ${k.grade}`}
                icon={<BookOpen />}
                onStart={() => trackEvent("download", { kit: k.subject, grade: k.grade, type: "guide" })}
              >
                แผนการจัดการเรียนรู้บูรณาการสื่อ AR
              </FileDownloadButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Download;
