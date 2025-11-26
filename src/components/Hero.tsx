import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Linkedin, Phone, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import profilePic from "@/assets/profile-picture.png";
import Scene3D from "./Scene3D";
import FloatingElements from "./FloatingElements";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-20 pt-32">
      {/* 3D Background */}
      <Scene3D />
      <FloatingElements />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/50 to-background/80 -z-10" />
      
      <div className="container max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="inline-block px-4 py-2 bg-primary/10 rounded-full neon-border backdrop-blur-sm"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="text-sm font-medium text-primary flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Digital Marketing Executive
              </span>
            </motion.div>
            
            <motion.h1 
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Hi, I'm{" "}
              <span className="gradient-text animate-glow">Edison Vinson</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-muted-foreground leading-relaxed max-w-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Building high-performance websites, ranking them on Google, and automating digital marketing workflows. Specialized in WordPress development, SEO optimization, and n8n automation.
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-4 pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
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
            </motion.div>
            
            {/* Contact Links */}
            <motion.div 
              className="flex gap-4 pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <motion.a 
                href="mailto:edisonvinson2004@gmail.com"
                className="p-3 bg-primary/10 rounded-lg text-primary hover:bg-primary hover:text-white transition-all hover:scale-110 hover:shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Mail className="h-5 w-5" />
              </motion.a>
              <motion.a 
                href="https://linkedin.com/in/edison-vinson-8925b4244"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-primary/10 rounded-lg text-primary hover:bg-primary hover:text-white transition-all hover:scale-110 hover:shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Linkedin className="h-5 w-5" />
              </motion.a>
              <motion.a 
                href="tel:+918089270490"
                className="p-3 bg-primary/10 rounded-lg text-primary hover:bg-primary hover:text-white transition-all hover:scale-110 hover:shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Phone className="h-5 w-5" />
              </motion.a>
            </motion.div>
          </motion.div>
          
          {/* Profile Image */}
          <motion.div 
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.4, duration: 1, type: "spring" }}
          >
            <div className="relative">
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-3xl"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div 
                className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-primary/50 shadow-[0_0_60px_rgba(16,185,129,0.5)]"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img 
                  src={profilePic}
                  alt="Edison Vinson - Digital Marketing Executive"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              {/* Orbiting Elements */}
              <motion.div
                className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full blur-sm"
                animate={{
                  x: [0, 50, 0],
                  y: [0, -50, 0],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-full blur-sm"
                animate={{
                  x: [0, -50, 0],
                  y: [0, 50, 0],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
