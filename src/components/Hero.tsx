import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Linkedin, Phone, Sparkles } from "lucide-react";
import profilePic from "@/assets/profile-picture.png";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-20 pt-32">
      {/* Simple Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background -z-10" />
      
      <div className="container max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full neon-border backdrop-blur-sm">
              <span className="text-sm font-medium text-primary flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Digital Marketing Executive
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Hi, I'm{" "}
              <span className="gradient-text">Edison Vinson</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              Building high-performance websites, ranking them on Google, and automating digital marketing workflows. Specialized in WordPress development, SEO optimization, and n8n automation.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] hover:scale-105"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View My Work <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary/50 hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all hover:scale-105"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get In Touch
              </Button>
            </div>
            
            {/* Contact Links */}
            <div className="flex gap-4 pt-6">
              <a 
                href="mailto:edisonvinson2004@gmail.com"
                className="p-3 bg-primary/10 rounded-lg text-primary hover:bg-primary hover:text-white transition-all hover:scale-110"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a 
                href="https://linkedin.com/in/edison-vinson-8925b4244"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-primary/10 rounded-lg text-primary hover:bg-primary hover:text-white transition-all hover:scale-110"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="tel:+918089270490"
                className="p-3 bg-primary/10 rounded-lg text-primary hover:bg-primary hover:text-white transition-all hover:scale-110"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-3xl opacity-40" />
              <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-primary/50 shadow-[0_0_60px_rgba(16,185,129,0.5)]">
                <img 
                  src={profilePic}
                  alt="Edison Vinson - Digital Marketing Executive"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
