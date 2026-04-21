import { GraduationCap, Heart, Globe2, TrendingUp } from "lucide-react";

const stats = [
  { icon: GraduationCap, n: "92%", l: "Engagement increase", desc: "Students more focused during AR lessons." },
  { icon: Heart, n: "4.8/5", l: "Teacher satisfaction", desc: "Easy to integrate into daily lessons." },
  { icon: Globe2, n: "100+", l: "Schools reached", desc: "Pilot deployments across the country." },
  { icon: TrendingUp, n: "Scalable", l: "Nationwide ready", desc: "Low-cost kits made of paper — accessible everywhere." },
];

const Impact = () => (
  <section id="impact" className="py-20 lg:py-28 bg-gradient-soft">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">Impact</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">Built to scale across Thailand</h2>
        <p className="mt-5 text-lg text-muted-foreground">
          Affordable, printable, and effective — designed to reach every classroom regardless of budget.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-card rounded-2xl p-6 border border-border/60 shadow-soft hover:shadow-elegant transition-smooth">
            <div className="h-12 w-12 rounded-xl bg-secondary/10 grid place-items-center text-secondary mb-4">
              <s.icon className="h-6 w-6" />
            </div>
            <div className="text-3xl font-extrabold text-primary">{s.n}</div>
            <div className="font-semibold mt-1">{s.l}</div>
            <p className="text-sm text-muted-foreground mt-2">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Impact;
