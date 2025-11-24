import { Card } from "@/components/ui/card";
import { Zap, FileText, Search } from "lucide-react";

const Automation = () => {
  const workflows = [
    {
      icon: FileText,
      title: "Automated Landing Page Creator",
      description: "Bulk landing page generation workflow using n8n that creates SEO-optimized pages based on templates and keyword lists",
      features: [
        "Template-based page generation",
        "Bulk keyword processing",
        "Automated content insertion",
        "SEO meta tag optimization",
        "Scalable page creation"
      ]
    },
    {
      icon: Search,
      title: "Competitor Analysis Workflow",
      description: "Automated competitor research tool that analyzes top-ranking websites for any given keyword",
      features: [
        "Real-time competitor discovery",
        "Top 3 competitor identification",
        "Keyword difficulty analysis",
        "Content strategy insights",
        "Automated reporting"
      ]
    }
  ];

  return (
    <section id="automation" className="py-20 px-4 bg-muted/30">
      <div className="container max-w-6xl mx-auto">
        <div className="space-y-4 text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            Marketing <span className="gradient-text">Automation</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Custom n8n workflows that automate repetitive marketing tasks and scale content creation
          </p>
        </div>

        {/* Automation Benefits */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card className="p-6 text-center card-hover animate-fade-in">
            <div className="flex flex-col items-center space-y-4">
              <div className="p-4 bg-gradient-to-br from-primary to-accent rounded-2xl">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold">10x Faster</h3>
              <p className="text-muted-foreground">
                Automated workflows complete tasks in minutes that would take hours manually
              </p>
            </div>
          </Card>

          <Card className="p-6 text-center card-hover animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <div className="flex flex-col items-center space-y-4">
              <div className="p-4 bg-gradient-to-br from-primary to-accent rounded-2xl">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold">Scalable Content</h3>
              <p className="text-muted-foreground">
                Generate hundreds of landing pages with consistent quality and SEO optimization
              </p>
            </div>
          </Card>

          <Card className="p-6 text-center card-hover animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="flex flex-col items-center space-y-4">
              <div className="p-4 bg-gradient-to-br from-primary to-accent rounded-2xl">
                <Search className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold">Data-Driven</h3>
              <p className="text-muted-foreground">
                Automated competitor analysis provides actionable insights for content strategy
              </p>
            </div>
          </Card>
        </div>

        {/* Workflow Details */}
        <div className="grid md:grid-cols-2 gap-8">
          {workflows.map((workflow, index) => (
            <Card 
              key={index}
              className="p-8 card-hover animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-4 bg-gradient-to-br from-primary to-accent rounded-xl flex-shrink-0">
                    <workflow.icon className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{workflow.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {workflow.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-sm uppercase tracking-wide text-primary">Key Features</h4>
                  <ul className="space-y-2">
                    {workflow.features.map((feature, featureIndex) => (
                      <li 
                        key={featureIndex}
                        className="flex items-start gap-3"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Technology Stack */}
        <Card className="mt-12 p-8 bg-gradient-to-br from-card to-muted/30 animate-fade-in">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h3 className="text-2xl font-bold">Powered by n8n</h3>
            <p className="text-muted-foreground leading-relaxed">
              n8n is a powerful workflow automation platform that connects different apps and services. My custom workflows integrate WordPress APIs, keyword databases, and competitor analysis tools to create end-to-end marketing automation solutions.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                n8n Workflows
              </span>
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                API Integration
              </span>
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                WordPress API
              </span>
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                Data Processing
              </span>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Automation;
