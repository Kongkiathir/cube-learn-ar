import { Download, Printer, Smartphone, ScanLine, Lightbulb } from "lucide-react";
import { useSection } from "@/hooks/useSiteContent";

const icons = [Download, Printer, Smartphone, ScanLine, Lightbulb];

const HowItWorks = () => {
  const c = useSection("how");
  return (
    <section id="how" className="py-20 lg:py-28 bg-gradient-soft">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">{c.eyebrow}</p>
          <h2 className="mt-3 text-3xl lg:text-5xl font-bold">{c.title}</h2>
          {c.intro && <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{c.intro}</p>}
        </div>
        <ol className="relative grid grid-cols-2 md:grid-cols-5 gap-6">
          {c.steps.map((s, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li key={i} className="relative text-center">
                <div className="relative mx-auto h-20 w-20 rounded-2xl bg-gradient-hero grid place-items-center text-primary-foreground shadow-elegant">
                  <Icon className="h-9 w-9" />
                  <div className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-accent text-accent-foreground text-sm font-bold grid place-items-center shadow-soft">
                    {i + 1}
                  </div>
                </div>
                <h3 className="mt-5 font-bold">{s.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
              </li>
            );
          })}
        </ol>

        {c.videoSrc && (
          <figure className="mt-16 max-w-4xl mx-auto">
            <h3 className="text-center text-xl lg:text-2xl font-bold mb-5">{c.videoTitle}</h3>
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-foreground/90 shadow-elegant">
              <video
                src={c.videoSrc}
                controls
                playsInline
                preload="metadata"
                className="absolute inset-0 h-full w-full object-contain"
              >
                เบราว์เซอร์ของคุณไม่รองรับการเล่นวิดีโอ
              </video>
            </div>
            {c.videoCaption && (
              <figcaption className="mt-3 text-center text-sm text-muted-foreground">{c.videoCaption}</figcaption>
            )}
          </figure>
        )}
      </div>
    </section>
  );
};

export default HowItWorks;
