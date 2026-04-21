import { Button } from "@/components/ui/button";
import { FileDown, Smartphone, BookOpen } from "lucide-react";

const kits = [
  { grade: "Grade 1", subject: "Thai Language", topics: "Consonants, vowels, basic words", color: "from-sky-50 to-blue-50", border: "border-primary/20", badge: "bg-primary/10 text-primary" },
  { grade: "Grade 2", subject: "Science", topics: "Plants, animals, weather", color: "from-emerald-50 to-green-50", border: "border-secondary/20", badge: "bg-secondary/10 text-secondary" },
  { grade: "Grade 3", subject: "Science", topics: "Earth layers, volcano, solar system", color: "from-amber-50 to-orange-50", border: "border-accent/30", badge: "bg-accent/20 text-accent-foreground" },
];

const Download = () => (
  <section id="download" className="py-20 lg:py-28 bg-gradient-soft">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">Learning Kit Download</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">Free kits for every classroom</h2>
        <p className="mt-5 text-lg text-muted-foreground">Choose a grade, download the PDF, install the app, follow the guide.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {kits.map((k, i) => (
          <div key={i} className={`bg-gradient-to-br ${k.color} rounded-2xl p-7 border ${k.border} shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth`}>
            <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${k.badge}`}>{k.grade}</span>
            <h3 className="mt-4 text-2xl font-bold">{k.subject}</h3>
            <p className="mt-2 text-muted-foreground text-sm">{k.topics}</p>
            <div className="mt-6 space-y-2">
              <Button variant="hero" size="sm" className="w-full justify-start">
                <FileDown /> Download PDF
              </Button>
              <Button variant="soft" size="sm" className="w-full justify-start">
                <Smartphone /> Get the App
              </Button>
              <Button variant="ghost" size="sm" className="w-full justify-start">
                <BookOpen /> Teacher's Guide
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Download;
