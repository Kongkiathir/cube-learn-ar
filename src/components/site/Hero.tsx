import { Button } from "@/components/ui/button";
import { PlayCircle, Download, Sparkles } from "lucide-react";
import { useSection } from "@/hooks/useSiteContent";

const Hero = () => {
  const c = useSection("hero");

  return (
    <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-gradient-soft">
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute top-40 -right-24 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />

      <div className="container relative grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur border border-primary/20 px-4 py-1.5 text-sm font-medium text-primary shadow-soft">
            <Sparkles className="h-4 w-4" />
            {c.badge}
          </div>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-foreground">
            {c.titleLine1}
            <span className="block bg-gradient-hero bg-clip-text text-transparent">{c.titleLine2}</span>
            <span className="block text-3xl sm:text-4xl lg:text-5xl mt-2 text-foreground/80">{c.titleLine3}</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">{c.description}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href="#demo"><PlayCircle /> {c.cta1}</a>
            </Button>
            <Button variant="soft" size="xl" asChild>
              <a href="#download"><Download /> {c.cta2}</a>
            </Button>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {c.stats.map((s, i) => (
              <div key={i}>
                <div className="text-2xl font-bold text-primary">{s.n}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="absolute inset-0 bg-gradient-hero rounded-[2.5rem] blur-2xl opacity-30 animate-pulse-glow" />
          <img
            src={c.image}
            alt={c.imageAlt}
            className="relative rounded-[2rem] shadow-elegant w-full animate-float-slow"
          />
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-elegant p-4 flex items-center gap-3 animate-float">
            <div className="h-10 w-10 rounded-xl bg-secondary/15 grid place-items-center text-secondary text-xl">🌋</div>
            <div>
              <div className="text-xs text-muted-foreground">กำลังสแกน</div>
              <div className="text-sm font-semibold">การปะทุของภูเขาไฟ</div>
            </div>
          </div>
          <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-elegant p-3 flex items-center gap-2 animate-float" style={{ animationDelay: "1s" }}>
            <div className="h-9 w-9 rounded-xl bg-primary/15 grid place-items-center text-primary text-lg">🌍</div>
            <div className="text-sm font-semibold pr-1">โครงสร้างโลก</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
