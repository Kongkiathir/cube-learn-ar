import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

type Member = { name: string; role?: string };
type Group = { title: string; note?: string; tag?: string; members: Member[] };

const groups: Group[] = [
  {
    title: "ผู้พัฒนา",
    note: "ภาควิชาเทคโนโลยีและสื่อสารการศึกษา คณะครุศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย",
    members: [
      { role: "Project Director", name: "รองศาสตราจารย์ ดร.ปราวีณยา สุวรรณณัฐโชติ" },
      { role: "Learning Content Specialist & Coordinator", name: "อ.นพมาศ ว่องวิทยสกุล" },
      { role: "Lead Instructional designer & Project manager", name: "คุณศศิธร ฤดีสิริศักดิ์" },
    ],
  },
  {
    title: "คณาจารย์โรงเรียนสาธิตจุฬาลงกรณ์มหาวิทยาลัย ฝ่ายประถม",
    note: "ผู้เชี่ยวชาญเนื้อหา ออกแบบแผนการจัดการเรียนรู้บูรณาการสื่อ AR เชิงโต้ตอบ",
    tag: "Content Expert & Script Developer",
    members: [
      { name: "อ.กมนนัทธ์ นุ้ยแบบ", role: "วิชาภาษาไทย ป.1" },
      { name: "อ.ณสรวงสรณ์ สิทธิมนต์", role: "วิชาภาษาไทย ป.2" },
      { name: "อ.นพมาศ ว่องวิทยสกุล", role: "วิชาภาษาไทย ป.3" },
      { name: "อ.เกวลี แสนปัญญา", role: "วิชาวิทยาศาสตร์ ป.1" },
      { name: "อ.วรปรัชญ์ ยาดี", role: "วิชาวิทยาศาสตร์ ป.2" },
      { name: "อ.ธันยธร วงศ์อนันต์ศักดิ์", role: "วิชาวิทยาศาสตร์ ป.3" },
    ],
  },
  {
    title: "AR Technical Development Team",
    members: [{ name: "บริษัท อีเทอร์นอลอินเตอร์เทค จำกัด" }],
  },
];

const ProjectTeam = () => (
  <section id="team" className="pb-20 lg:pb-28">
    <div className="container">
      <Accordion type="single" collapsible className="rounded-3xl bg-gradient-soft border border-border/60">
        <AccordionItem value="team" className="border-b-0">
          <AccordionTrigger className="justify-center gap-3 px-6 py-6 text-xl font-bold hover:no-underline lg:px-10">
            ทีมงานโครงการ (Project Team Member)
          </AccordionTrigger>
          <AccordionContent className="space-y-10 px-6 pb-8 lg:px-10 lg:pb-10">
            {groups.map((g) => (
              <div key={g.title}>
                <div className="text-center">
                  <h4 className="font-bold text-lg text-primary">{g.title}</h4>
                  {g.note && <p className="mt-1 text-muted-foreground">{g.note}</p>}
                  {g.tag && <p className="mt-1 font-semibold text-foreground/80">{g.tag}</p>}
                </div>
                <ul className="mt-5 flex flex-wrap justify-center gap-4">
                  {g.members.map((m) => (
                    <li
                      key={m.name + m.role}
                      className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)] bg-white rounded-xl p-4 shadow-soft text-center"
                    >
                      {m.role && <p className="text-xs font-medium text-muted-foreground">{m.role}</p>}
                      <p className="mt-1 font-semibold text-foreground">{m.name}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  </section>
);

export default ProjectTeam;
