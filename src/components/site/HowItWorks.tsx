import { Download, Printer, Box, ScanLine, Lightbulb } from "lucide-react";

const steps = [
  { icon: Download, title: "Download", desc: "Get the free PDF kit and install the AR app." },
  { icon: Printer, title: "Print", desc: "Print the cube and flashcards on A4 paper." },
  { icon: Box, title: "Fold Cube", desc: "Cut and fold the paper into a cube marker." },
  { icon: ScanLine, title: "Scan", desc: "Open the app and point at the cube." },
  { icon: Lightbulb, title: "Learn", desc: "Explore 3D models and learn interactively." },
];

const HowItWorks = () => (
  <section id="how" className="py-20 lg:py-28">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">How It Works</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">From paper to AR in 5 steps</h2>
      </div>
      <div className="relative grid grid-cols-2 md:grid-cols-5 gap-6">
        {steps.map((s, i) => (
          <div key={i} className="relative text-center">
            <div className="relative mx-auto h-20 w-20 rounded-2xl bg-gradient-hero grid place-items-center text-primary-foreground shadow-elegant">
              <s.icon className="h-9 w-9" />
              <div className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-accent text-accent-foreground text-sm font-bold grid place-items-center shadow-soft">
                {i + 1}
              </div>
            </div>
            <h3 className="mt-5 font-bold">{s.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
