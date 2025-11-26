import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Globe } from "lucide-react";
import { motion } from "framer-motion";

const Projects = () => {
  const projects = [
    {
      title: "Siritech",
      description: "Corporate website for IT solutions company with comprehensive service showcase and modern design",
      url: "https://siritech.net/",
      category: "Corporate",
      tech: ["WordPress", "SEO", "Responsive Design"]
    },
    {
      title: "Siritech Refurb",
      description: "E-commerce platform for refurbished electronics with product catalogs and secure checkout",
      url: "https://refurb.siritech.net/",
      category: "E-Commerce",
      tech: ["WordPress", "WooCommerce", "Payment Integration"]
    },
    {
      title: "Siritech Energy",
      description: "Energy solutions website featuring STF 520 power backup systems with detailed product specifications",
      url: "https://energy.siritech.net/",
      category: "Product Showcase",
      tech: ["WordPress", "Landing Pages", "SEO"]
    },
    {
      title: "Growlink PVT",
      description: "Business website for growth consulting services with service pages and lead generation forms",
      url: "https://growlinkpvt.in/",
      category: "Business",
      tech: ["WordPress", "Contact Forms", "Analytics"]
    },
    {
      title: "Thesis Writing Cafe",
      description: "Educational services platform for thesis and dissertation help with SEO-optimized landing pages",
      url: "https://thesiswritingcafe.com/",
      category: "Educational",
      tech: ["WordPress", "SEO", "Content Marketing"]
    }
  ];

  return (
    <section id="projects" className="py-12 sm:py-16 md:py-20 px-4 bg-muted/30 relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-20 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0]
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -50, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <div className="container max-w-6xl mx-auto relative z-10">
        <div className="space-y-4 text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            WordPress websites built from scratch with custom themes, SEO optimization, and conversion-focused design
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card 
                className="p-8 card-hover group glass-effect h-full"
              >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <motion.div 
                    className="p-3 bg-gradient-to-br from-primary to-accent rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  >
                    <Globe className="h-6 w-6 text-white" />
                  </motion.div>
                  <span className="text-sm font-medium text-muted-foreground bg-muted px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Button 
                  variant="outline"
                  className="w-full hover:bg-gradient-to-r hover:from-primary hover:to-accent hover:text-white border-primary/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all"
                  asChild
                >
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    View Live Site <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
