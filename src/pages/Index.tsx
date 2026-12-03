import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import Features from "@/components/site/Features";
import Scope from "@/components/site/Scope";
import Download from "@/components/site/Download";
import HowItWorks from "@/components/site/HowItWorks";
import AppGuide from "@/components/site/AppGuide";
import Impact from "@/components/site/Impact";
import ProjectTeam from "@/components/site/ProjectTeam";
import Footer from "@/components/site/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <Scope />
        <Download />
        <HowItWorks />
        <AppGuide />
        <Impact />
        <ProjectTeam />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
