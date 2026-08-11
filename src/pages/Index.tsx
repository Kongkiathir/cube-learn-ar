import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import Features from "@/components/site/Features";
import Scope from "@/components/site/Scope";
import MarkerStatus from "@/components/site/MarkerStatus";
import ModelStatus from "@/components/site/ModelStatus";
import Demo from "@/components/site/Demo";
import Gallery from "@/components/site/Gallery";
import Download from "@/components/site/Download";
import HowItWorks from "@/components/site/HowItWorks";
import Impact from "@/components/site/Impact";
import QRDownload from "@/components/site/QRDownload";
import Proposal from "@/components/site/Proposal";
import Contact from "@/components/site/Contact";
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
        <MarkerStatus />
        <ModelStatus />


        <Demo />
        <Gallery />
        <Download />
        <HowItWorks />
        <Impact />
        <QRDownload />
        <Proposal />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
