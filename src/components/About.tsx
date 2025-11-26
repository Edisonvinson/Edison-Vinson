import { Card } from "@/components/ui/card";
import { Code2, Search, Workflow } from "lucide-react";
import { motion } from "framer-motion";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "WordPress Development",
      description: "Built 4 production websites from scratch with custom themes and optimal performance"
    },
    {
      icon: Search,
      title: "SEO Optimization",
      description: "Ranked landing pages and blogs on Google's first page for competitive keywords"
    },
    {
      icon: Workflow,
      title: "Marketing Automation",
      description: "Created n8n workflows for bulk landing page generation and competitor analysis"
    }
  ];

  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 px-4 bg-muted/30 relative overflow-hidden">
      {/* Floating Gradient Orbs */}
      <motion.div
        className="absolute top-1/4 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 7, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{ duration: 9, repeat: Infinity }}
      />
      <div className="container max-w-6xl mx-auto relative z-10">
        <div className="space-y-4 text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="gradient-text">My Work</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Digital Marketing Specialist at PValue Solutions with hands-on experience in web development, SEO, and automation
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card 
                className="p-8 card-hover glass-effect h-full"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <motion.div 
                    className="p-4 bg-gradient-to-br from-primary to-accent rounded-2xl shadow-[0_0_30px_rgba(16,185,129,0.4)]"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  >
                    <item.icon className="h-8 w-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="p-8 md:p-12 glass-effect bg-gradient-to-br from-card to-primary/5 neon-border">
            <div className="max-w-3xl mx-auto space-y-6">
              <h3 className="text-2xl font-bold">My Journey</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  As a Digital Marketing Executive at PValue Solutions PVT LTD, I combine technical expertise with marketing strategy to deliver measurable results. My background in Computer Science (B.C.A from Bangalore University) gives me a unique edge in understanding both the technical and creative aspects of digital marketing.
                </p>
                <p>
                  During my internship, I mastered the complete digital marketing workflow - from building responsive WordPress websites to implementing advanced SEO strategies that consistently rank pages on Google's first page. I've also developed automation solutions using n8n that streamline content creation and competitive analysis.
                </p>
                <p>
                  My approach focuses on data-driven strategies, continuous optimization, and leveraging the latest tools to achieve business goals. Whether it's improving search rankings, building conversion-optimized landing pages, or automating repetitive tasks, I deliver solutions that drive growth.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
