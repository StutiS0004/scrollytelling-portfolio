import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white relative min-h-screen selection:bg-amber-500/30">
      <Navbar />
      
      {/* 500vh Scrolly Canvas Section replaces Hero and is the starting point */}
      <ScrollyCanvas />
      
      {/* Resume Content Sections */}
      <Education />
      <Skills />
      <Projects />
      <Publications />
      <Contact />
      
      <Footer />
    </main>
  );
}
