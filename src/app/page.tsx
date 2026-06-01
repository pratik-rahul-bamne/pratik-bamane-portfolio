import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Timeline from "@/components/sections/Timeline";
import Projects from "@/components/sections/Projects";
import AILab from "@/components/sections/AILab";
import Skills from "@/components/sections/Skills";
import GitHubAnalytics from "@/components/sections/GitHubAnalytics";
import Certifications from "@/components/sections/Certifications";
import Resume from "@/components/sections/Resume";
import AskPratik from "@/components/sections/AskPratik";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Timeline />
      <Projects />
      <AILab />
      <Skills />
      <GitHubAnalytics />
      <Certifications />
      <Resume />
      <AskPratik />
      <Contact />
    </main>
  );
}
