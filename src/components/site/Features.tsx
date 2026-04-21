import { Mountain, Layers3, Printer, Sparkles, BookMarked, ClipboardList } from "lucide-react";

const features = [
  { icon: Mountain, title: "3D AR Volcano", desc: "Watch a volcano erupt with realistic magma flow, layers and gases.", tone: "from-orange-100 to-amber-50", color: "text-accent-foreground" },
  { icon: Layers3, title: "Earth Layers", desc: "Peel back the Earth — crust, mantle, outer core and inner core in 3D.", tone: "from-blue-100 to-sky-50", color: "text-primary" },
  { icon: Printer, title: "Printable AR Cube", desc: "Free PDF — print on A4 paper, fold and start scanning in minutes.", tone: "from-emerald-100 to-green-50", color: "text-secondary" },
  { icon: BookMarked, title: "Flashcards", desc: "Curriculum-aligned flashcards for Thai vocabulary and science topics.", tone: "from-violet-100 to-indigo-50", color: "text-primary" },
  { icon: ClipboardList, title: "Lesson Plans", desc: "Ready-to-use lesson plans with objectives, activities and assessment.", tone: "from-rose-100 to-pink-50", color: "text-accent-foreground" },
  { icon: Sparkles, title: "Engaging Animations", desc: "Smooth animations and audio narration keep young learners curious.", tone: "from-cyan-100 to-teal-50", color: "text-secondary" },
];

const Features = () => (
  <section id="features" className="py-20 lg:py-28 bg-gradient-soft">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">Key Features</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">Everything teachers need in one kit</h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <div key={i} className={`relative rounded-2xl p-7 bg-gradient-to-br ${f.tone} border border-white shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth overflow-hidden`}>
            <div className={`h-14 w-14 rounded-2xl bg-white grid place-items-center ${f.color} shadow-soft mb-5`}>
              <f.icon className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-foreground">{f.title}</h3>
            <p className="mt-2 text-foreground/70">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
