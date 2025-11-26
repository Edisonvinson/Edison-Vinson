import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Linkedin, Phone, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import profilePic from "@/assets/profile-picture.png";
import Scene3D from "./Scene3D";
import FloatingElements from "./FloatingElements";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-20 pt-32 sm:pt-24">
      {/* 3D Background */}
      <Scene3D />
      <FloatingElements />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/70 via-background/40 to-background/70 -z-10" />
      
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
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-sm font-medium text-primary flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Digital Marketing Executive
              </span>
            </motion.div>
            
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Hi, I'm{" "}
              <motion.span 
                className="gradient-text animate-glow"
                animate={{ 
                  textShadow: [
                    "0 0 20px rgba(255,215,0,0.5)",
                    "0 0 40px rgba(255,215,0,0.8)",
                    "0 0 20px rgba(255,215,0,0.5)",
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Edison Vinson
              </motion.span>
            </motion.h1>
            
            <motion.p 
              className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl"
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
            className="flex justify-center lg:justify-end mt-12 lg:mt-0"
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.4, duration: 1, type: "spring" }}
          >
            <div className="relative">
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-3xl"
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 0.7, 0.4],
                  rotate: [0, 180, 360]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div 
                className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-primary/50 shadow-[0_0_80px_rgba(255,215,0,0.6)]"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 100px rgba(255,215,0,0.8)"
                }}
                transition={{ type: "spring", stiffness: 300 }}
                animate={{
                  boxShadow: [
                    "0 0 60px rgba(255,215,0,0.5)",
                    "0 0 80px rgba(255,215,0,0.7)",
                    "0 0 60px rgba(255,215,0,0.5)",
                  ]
                }}
              >
                <img 
                  src={profilePic}
                  alt="Edison Vinson - Digital Marketing Executive"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              {/* Orbiting Elements */}
              <motion.div
                className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-primary to-accent rounded-full blur-sm"
                animate={{
                  x: [0, 50, 0],
                  y: [0, -50, 0],
                  scale: [1, 1.2, 1],
                  rotate: [0, 360]
                }}
                transition={{ duration: 5, repeat: Infinity }}
              />
              <motion.div
                className="absolute bottom-0 left-0 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-accent to-primary rounded-full blur-sm"
                animate={{
                  x: [0, -50, 0],
                  y: [0, 50, 0],
                  scale: [1, 1.3, 1],
                  rotate: [360, 0]
                }}
                transition={{ duration: 6, repeat: Infinity }}
              />
              <motion.div
                className="absolute top-1/2 right-0 w-8 h-8 bg-primary rounded-full"
                animate={{
                  x: [0, 80, 0],
                  y: [0, -80, 0],
                  opacity: [1, 0.5, 1]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div
                className="absolute top-1/2 left-0 w-10 h-10 bg-accent rounded-full"
                animate={{
                  x: [0, -80, 0],
                  y: [0, 80, 0],
                  opacity: [1, 0.5, 1]
                }}
                transition={{ duration: 4.5, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
