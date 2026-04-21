import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => (
  <section id="contact" className="py-20 lg:py-28 bg-gradient-soft">
    <div className="container grid lg:grid-cols-2 gap-12">
      <div>
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">Contact</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">Partner with CU-AI</h2>
        <p className="mt-5 text-lg text-muted-foreground">
          Interested in bringing AR learning to your school or supporting our mission?
          We'd love to hear from teachers, schools, and funding partners.
        </p>
        <div className="mt-8 space-y-4">
          {[
            { icon: Mail, label: "Email", value: "contact@cu-ai.education" },
            { icon: Phone, label: "Phone", value: "+66 (0) 2 123 4567" },
            { icon: MapPin, label: "Address", value: "Faculty of Education, Bangkok, Thailand" },
          ].map((c, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-xl bg-primary/10 grid place-items-center text-primary shrink-0">
                <c.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">{c.label}</div>
                <div className="font-semibold">{c.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <form className="bg-card rounded-2xl p-8 border border-border/60 shadow-soft space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Name</label>
            <Input className="mt-1.5" placeholder="Your name" />
          </div>
          <div>
            <label className="text-sm font-medium">Organization</label>
            <Input className="mt-1.5" placeholder="School / Org" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium">Email</label>
          <Input className="mt-1.5" type="email" placeholder="you@email.com" />
        </div>
        <div>
          <label className="text-sm font-medium">Message</label>
          <Textarea className="mt-1.5 min-h-[120px]" placeholder="Tell us how we can help..." />
        </div>
        <Button variant="hero" size="lg" className="w-full">Send Message</Button>
      </form>
    </div>
  </section>
);

export default Contact;
