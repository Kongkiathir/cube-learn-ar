import { Button } from "@/components/ui/button";
import { FileText, Sparkles, Target, Package, Download as DownloadIcon, ExternalLink } from "lucide-react";

const proposalBlocks = [
  {
    icon: Sparkles,
    title: "Innovation Highlights",
    desc: "Low-cost, hybrid online + offline, Active Learning + STEM, curriculum-aligned, nationwide scalable.",
    tone: "from-pink-50 to-rose-50",
    color: "text-primary",
  },
  {
    icon: Target,
    title: "Expected Outcomes",
    desc: "Quality AR media, classroom-ready lesson plans, increased engagement, scalable to schools nationwide.",
    tone: "from-rose-50 to-pink-50",
    color: "text-secondary",
  },
  {
    icon: Package,
    title: "Printable Kit Details",
    desc: "AR Marker Cube, Flash Cards, Teacher's Manual, Lesson Plans, and App QR Code — all in one PDF.",
    tone: "from-orange-50 to-pink-50",
    color: "text-accent-foreground",
  },
];

const Proposal = () => (
  <section id="proposal" className="py-20 lg:py-28">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">Download Proposal</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold leading-tight">
          ชุดเอกสารสำหรับ <span className="text-secondary">ครูและผู้สนับสนุน</span>
        </h2>
        <p className="mt-5 text-lg text-muted-foreground">
          สรุปโครงการแบบครบจบในไฟล์เดียว — เหมาะสำหรับการนำเสนอขอทุน การประชาสัมพันธ์ในโรงเรียน
          และการพิจารณาความร่วมมือ
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-stretch">
        {/* Main download card */}
        <div className="lg:col-span-2 relative rounded-3xl bg-gradient-hero p-8 lg:p-12 shadow-elegant overflow-hidden">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid sm:grid-cols-[auto_1fr] gap-6 items-center text-primary-foreground">
            <div className="h-24 w-20 rounded-xl bg-white/95 grid place-items-center text-primary shadow-elegant relative">
              <FileText className="h-10 w-10" />
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-bold bg-accent text-accent-foreground px-2 py-0.5 rounded-md shadow-soft">PDF</span>
            </div>
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold">CU-AI Proposal Summary</h3>
              <p className="mt-2 text-primary-foreground/90">
                Project overview · Innovation highlights · Scope · Kit contents · Outcomes · KPIs · Sustainability
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur">A4 · 2 pages</span>
                <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur">English summary</span>
                <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur">Funding-ready</span>
              </div>
            </div>
          </div>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <Button variant="soft" size="lg" asChild>
              <a href="/downloads/CU-AI-Proposal-Summary.pdf" download>
                <DownloadIcon /> Download PDF
              </a>
            </Button>
            <Button variant="ghost" size="lg" className="text-primary-foreground hover:bg-white/15 hover:text-primary-foreground" asChild>
              <a href="/downloads/CU-AI-Proposal-Summary.pdf" target="_blank" rel="noopener noreferrer">
                <ExternalLink /> Preview
              </a>
            </Button>
          </div>
        </div>

        {/* What's inside */}
        <div className="bg-gradient-card rounded-3xl p-7 border border-border/60 shadow-soft">
          <h3 className="font-bold text-lg mb-4">What's inside</h3>
          <ul className="space-y-3 text-sm">
            {[
              "Project overview & rationale",
              "Innovation highlights",
              "Scope: 3 lessons × 6–7 AR pieces",
              "Printable Kit contents",
              "Expected outcomes",
              "KPI table",
              "Sustainability & responsible org",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1 h-5 w-5 rounded-full bg-primary/10 text-primary grid place-items-center text-xs font-bold shrink-0">
                  {i + 1}
                </span>
                <span className="text-foreground/80">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Proposal-ready content blocks */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {proposalBlocks.map((b, i) => (
          <div
            key={i}
            className={`rounded-2xl p-6 bg-gradient-to-br ${b.tone} border border-white shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth`}
          >
            <div className={`h-12 w-12 rounded-xl bg-white grid place-items-center ${b.color} shadow-soft mb-4`}>
              <b.icon className="h-6 w-6" />
            </div>
            <h4 className="font-bold text-lg">{b.title}</h4>
            <p className="mt-2 text-sm text-foreground/70">{b.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Proposal;
