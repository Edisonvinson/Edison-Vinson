import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import SEOAchievements from "@/components/SEOAchievements";
import Automation from "@/components/Automation";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <SEOAchievements />
      <Automation />
      <Contact />
      
      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border bg-muted/30">
        <div className="container max-w-6xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 Edison Vinson. All rights reserved.</p>
          <p className="mt-2">Digital Marketing Executive | WordPress Developer | SEO Specialist</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
