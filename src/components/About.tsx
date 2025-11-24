import { Card } from "@/components/ui/card";
import { Code2, Search, Workflow } from "lucide-react";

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
    <section id="about" className="py-20 px-4 bg-muted/30">
      <div className="container max-w-6xl mx-auto">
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
            <Card 
              key={index}
              className="p-8 card-hover animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-gradient-to-br from-primary to-accent rounded-2xl">
                  <item.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 animate-fade-in">
          <Card className="p-8 md:p-12 bg-gradient-to-br from-card to-muted/30">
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
        </div>
      </div>
    </section>
  );
};

export default About;
