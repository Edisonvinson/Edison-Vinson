import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Globe } from "lucide-react";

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
    <section id="projects" className="py-20 px-4 bg-muted/30">
      <div className="container max-w-6xl mx-auto">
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
            <Card 
              key={index}
              className="p-8 card-hover group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-xl group-hover:scale-110 transition-transform">
                    <Globe className="h-6 w-6 text-white" />
                  </div>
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
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors"
                  asChild
                >
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    View Live Site <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
