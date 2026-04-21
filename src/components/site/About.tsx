import { Box, BookOpen, Users } from "lucide-react";

const About = () => (
  <section id="about" className="py-20 lg:py-28">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">About the Project</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">Learning that you can <span className="text-secondary">see, touch and explore</span></h2>
        <p className="mt-5 text-lg text-muted-foreground">
          CU-AI combines a printable AR cube and flashcards with a mobile app, turning everyday paper
          into immersive 3D experiences. Students engage in Active Learning — observing, questioning
          and discovering core concepts in Thai Language and Science.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { icon: Box, title: "Printable AR Cube", desc: "Fold a paper cube with marker patterns. Each side triggers a different 3D model." },
          { icon: BookOpen, title: "Flashcards", desc: "Beautifully illustrated cards reinforce vocabulary and scientific concepts." },
          { icon: Users, title: "Active Learning", desc: "Students collaborate, scan and explore — moving from passive to participative learning." },
        ].map((f, i) => (
          <div key={i} className="bg-gradient-card rounded-2xl p-7 border border-border/60 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth">
            <div className="h-12 w-12 rounded-xl bg-primary/10 grid place-items-center text-primary mb-4">
              <f.icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">{f.title}</h3>
            <p className="mt-2 text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
