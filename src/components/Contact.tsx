import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 px-4 relative overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="w-full h-full"
          style={{
            backgroundImage: "linear-gradient(rgba(255,215,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,0.3) 1px, transparent 1px)",
            backgroundSize: "50px 50px"
          }}
          animate={{
            backgroundPosition: ["0px 0px", "50px 50px"],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      </div>
      <div className="container max-w-6xl mx-auto relative z-10">
        <div className="space-y-4 text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Available for freelance projects, collaborations, or full-time opportunities in digital marketing
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Contact Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 card-hover glass-effect neon-border h-full">
            <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
            <div className="space-y-6">
              <a 
                href="mailto:edisonvinson2004@gmail.com"
                className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
              >
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Email</div>
                  <div className="text-sm">edisonvinson2004@gmail.com</div>
                </div>
              </a>

              <a 
                href="tel:+918089270490"
                className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
              >
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Phone</div>
                  <div className="text-sm">+91 8089270490</div>
                </div>
              </a>

              <a 
                href="https://linkedin.com/in/edison-vinson-8925b4244"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
              >
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Linkedin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">LinkedIn</div>
                  <div className="text-sm">edison-vinson-8925b4244</div>
                </div>
              </a>

              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Location</div>
                  <div className="text-sm">Bengaluru, Karnataka, India</div>
                </div>
              </div>
            </div>
          </Card>
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 bg-gradient-to-br from-primary to-accent text-white neon-border shadow-[0_0_60px_rgba(16,185,129,0.4)] h-full">
            <div className="space-y-6 h-full flex flex-col justify-center">
              <h3 className="text-2xl font-bold">Ready to Collaborate?</h3>
              <p className="text-white/90 leading-relaxed">
                Whether you need a high-performance website, want to improve your search rankings, or need marketing automation solutions, I'm here to help bring your digital marketing goals to life.
              </p>
              <div className="space-y-4">
                <Button 
                  size="lg"
                  variant="secondary"
                  className="w-full bg-white text-primary hover:bg-white/90"
                  asChild
                >
                  <a href="mailto:edisonvinson2004@gmail.com">
                    <Mail className="mr-2 h-5 w-5" />
                    Send an Email
                  </a>
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="w-full border-white text-white hover:bg-white/10"
                  asChild
                >
                  <a 
                    href="https://linkedin.com/in/edison-vinson-8925b4244"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="mr-2 h-5 w-5" />
                    Connect on LinkedIn
                  </a>
                </Button>
              </div>
            </div>
          </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
