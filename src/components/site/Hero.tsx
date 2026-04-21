import { Button } from "@/components/ui/button";
import { PlayCircle, Download, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-ar.jpg";

const Hero = () => {
  return (
    <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-gradient-soft">
      {/* Decorative blobs */}
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute top-40 -right-24 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />

      <div className="container relative grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur border border-primary/20 px-4 py-1.5 text-sm font-medium text-primary shadow-soft">
            <Sparkles className="h-4 w-4" />
            Augmented Reality for Grades 1–3
          </div>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] text-foreground">
            AR Learning Innovation
            <span className="block bg-gradient-hero bg-clip-text text-transparent">for Primary Education</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            Interactive learning through Augmented Reality — printable cube markers and flashcards
            bring Thai Language and Science lessons to life with 3D models students can explore.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href="#demo"><PlayCircle /> Watch Demo</a>
            </Button>
            <Button variant="soft" size="xl" asChild>
              <a href="#download"><Download /> Download Learning Kit</a>
            </Button>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[
              { n: "30+", l: "3D Models" },
              { n: "2", l: "Subjects" },
              { n: "G1–3", l: "Grade Range" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-2xl font-bold text-primary">{s.n}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="absolute inset-0 bg-gradient-hero rounded-[2.5rem] blur-2xl opacity-30 animate-pulse-glow" />
          <img
            src={heroImg}
            alt="Children using AR learning kit with cube marker and tablet"
            className="relative rounded-[2rem] shadow-elegant w-full animate-float-slow"
          />
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-elegant p-4 flex items-center gap-3 animate-float">
            <div className="h-10 w-10 rounded-xl bg-secondary/15 grid place-items-center text-secondary text-xl">🌋</div>
            <div>
              <div className="text-xs text-muted-foreground">Now scanning</div>
              <div className="text-sm font-semibold">Volcano Eruption</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
