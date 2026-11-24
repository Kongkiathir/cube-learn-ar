import { FlaskConical, BookOpenText, Printer, Coins, Hand, Network } from "lucide-react";
import { useSection } from "@/hooks/useSiteContent";
import { findLesson } from "@/data/lessons";

const styles = [
  { icon: FlaskConical, tone: "from-accent/60 to-muted", color: "text-primary" },
  { icon: BookOpenText, tone: "from-accent/40 to-muted", color: "text-primary" },
  { icon: Printer, tone: "from-accent/70 to-muted", color: "text-secondary" },
  { icon: Coins, tone: "from-accent/40 to-muted", color: "text-primary" },
  { icon: Hand, tone: "from-muted to-accent/50", color: "text-secondary" },
  { icon: Network, tone: "from-muted to-accent/60", color: "text-primary" },
];

// ตัวอย่างบทเรียนจริงที่แสดงใต้การ์ดรายวิชา
const examples = {
  วิทยาศาสตร์: [
    findLesson("วิทยาศาสตร์", "เสียงรอบตัว"),
    findLesson("วิทยาศาสตร์", "สิ่งมีชีวิต"),
    findLesson("วิทยาศาสตร์", "ประโยชน์ของพืช"),
  ],
  ภาษาไทย: [
    findLesson("ภาษาไทย", "สระใอ ไม้ม้วน และสระไอ ไม้มลาย"),
    findLesson("ภาษาไทย", "ไตรยางศ์"),
    findLesson("ภาษาไทย", "คำราชาศัพท์"),
  ],
};

const examplesFor = (title: string) =>
  title.includes("วิทยาศาสตร์") ? examples.วิทยาศาสตร์ : title.includes("ภาษาไทย") ? examples.ภาษาไทย : null;

const Features = () => {
  const c = useSection("features");
  return (
    <section id="features" className="py-20 lg:py-28 bg-gradient-soft">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">{c.eyebrow}</p>
          <h2 className="mt-3 text-3xl lg:text-5xl font-bold">{c.title}</h2>
          <p className="mt-5 text-lg text-muted-foreground">{c.subtitle}</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {c.cards.map((f, i) => {
            const s = styles[i % styles.length];
            const Icon = s.icon;
            const thumbs = examplesFor(f.title);
            return (
              <div key={i} className={`card-hover rounded-2xl p-7 bg-gradient-to-br ${s.tone} border border-white shadow-soft overflow-hidden`}>
                <div className={`h-14 w-14 rounded-2xl bg-white grid place-items-center ${s.color} shadow-soft mb-5`}>
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{f.title}</h3>
                <p className="mt-2 text-foreground/70">{f.desc}</p>
                {thumbs && (
                  <ul className="mt-5 flex gap-2">
                    {thumbs.map((l) => (
                      <li key={l.appName} title={l.appName}>
                        <img
                          src={l.icon}
                          alt={l.appName}
                          width={256}
                          height={256}
                          loading="lazy"
                          className="h-14 w-14 rounded-xl object-cover shadow-soft"
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
