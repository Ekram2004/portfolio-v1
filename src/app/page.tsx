import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col antialiased selection:bg-emerald-500/30">
      <Hero />
      <TechStack />
      <Projects />
      <Resume />
      <Contact />
    </div>
  );
}
