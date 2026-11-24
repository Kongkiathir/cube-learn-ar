import { ScanLine, Smartphone, Sparkles, Users } from "lucide-react";
import { useSection } from "@/hooks/useSiteContent";
import PartnerLogos from "@/components/site/PartnerLogos";

const icons = [ScanLine, Smartphone, Sparkles, Users];

const About = () => {
  const c = useSection("about");
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="container">
        {/* Project identity */}
        <div className="max-w-4xl mx-auto mb-16 rounded-3xl bg-gradient-card border border-border/60 shadow-soft p-7 lg:p-10 text-center">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">{c.eyebrow}</p>
          <h2 className="mt-3 text-2xl lg:text-4xl font-bold leading-snug">{c.projectName}</h2>
          <p className="mt-3 text-lg lg:text-xl font-semibold text-secondary">{c.projectSubtitle}</p>
          <p className="mt-6 text-base lg:text-lg text-muted-foreground leading-relaxed text-left sm:text-center">
            {c.support}
          </p>
          <div className="mt-8 flex justify-center">
            <PartnerLogos heightClass="h-10 sm:h-12" />
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center mb-14">
          <h3 className="text-3xl lg:text-5xl font-bold leading-tight">
            {c.title} <span className="text-secondary">{c.titleHighlight}</span>
          </h3>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{c.body}</p>
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 text-sm">
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">เห็น</span>
            <span className="text-muted-foreground">+</span>
            <span className="px-3 py-1 rounded-full bg-secondary/10 text-secondary font-medium">จับ</span>
            <span className="text-muted-foreground">+</span>
            <span className="px-3 py-1 rounded-full bg-accent/20 text-accent-foreground font-medium">สแกน</span>
            <span className="text-muted-foreground">+</span>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">โต้ตอบ</span>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {c.cards.map((f, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div key={i} className="bg-gradient-card rounded-2xl p-6 border border-border/60 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth">
                <div className="h-12 w-12 rounded-xl bg-primary/10 grid place-items-center text-primary mb-4">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
