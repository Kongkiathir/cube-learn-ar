import { GraduationCap, Heart, Globe2, TrendingUp } from "lucide-react";
import { useSection } from "@/hooks/useSiteContent";

const icons = [GraduationCap, Heart, TrendingUp, Globe2];

const Impact = () => {
  const c = useSection("impact");
  return (
    <section id="impact" className="py-20 lg:py-28">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">{c.eyebrow}</p>
          <h2 className="mt-3 text-3xl lg:text-5xl font-bold">{c.title}</h2>
          <p className="mt-5 text-lg text-muted-foreground">{c.subtitle}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {c.cards.map((s, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div key={i} className="bg-gradient-card rounded-2xl p-6 border border-border/60 shadow-soft hover:shadow-elegant transition-smooth">
                <div className="h-12 w-12 rounded-xl bg-secondary/10 grid place-items-center text-secondary mb-4">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="text-xl font-extrabold text-primary">{s.n}</div>
                <div className="font-semibold mt-1 text-sm text-muted-foreground">{s.l}</div>
                <p className="text-sm text-foreground/70 mt-3">{s.desc}</p>
              </div>
            );
          })}
        </div>

        {/* KPI strip */}
        <div className="mt-14 rounded-3xl bg-gradient-soft border border-border/60 p-8 lg:p-10">
          <h3 className="text-center font-bold text-xl mb-6">{c.kpiTitle}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            {c.kpis.map((k, i) => (
              <div key={i} className="bg-white rounded-xl p-4 shadow-soft text-sm font-medium">
                {k.title}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;
