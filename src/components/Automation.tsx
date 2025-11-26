import { Card } from "@/components/ui/card";
import { Zap, FileText, Search } from "lucide-react";
import { motion } from "framer-motion";

const Automation = () => {
  const workflows = [
    {
      icon: FileText,
      title: "Automated Landing Page Creator",
      description: "Bulk landing page generation workflow using n8n that creates SEO-optimized pages based on templates and keyword lists",
      link: "https://drive.google.com/file/d/1JzcNc2IIyTx09d6Ag_Fyb0e8n1E2xBY5/view?usp=sharing",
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
      link: "https://drive.google.com/file/d/1sE-Yl7uLZq5K6qJD-04EBthjd81S1Dq6/view?usp=sharing",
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
          {[
            { icon: Zap, title: "10x Faster", description: "Automated workflows complete tasks in minutes that would take hours manually" },
            { icon: FileText, title: "Scalable Content", description: "Generate hundreds of landing pages with consistent quality and SEO optimization" },
            { icon: Search, title: "Data-Driven", description: "Automated competitor analysis provides actionable insights for content strategy" }
          ].map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 text-center card-hover glass-effect h-full">
                <div className="flex flex-col items-center space-y-4">
                  <motion.div 
                    className="p-4 bg-gradient-to-br from-primary to-accent rounded-2xl shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  >
                    <benefit.icon className="h-8 w-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold">{benefit.title}</h3>
                  <p className="text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Workflow Details */}
        <div className="grid md:grid-cols-2 gap-8">
          {workflows.map((workflow, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card 
                className="p-8 card-hover glass-effect neon-border h-full"
              >
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <motion.div 
                    className="p-4 bg-gradient-to-br from-primary to-accent rounded-xl flex-shrink-0 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <workflow.icon className="h-8 w-8 text-white" />
                  </motion.div>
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

                <a 
                  href={workflow.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  View Workflow Screenshots
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>
              </div>
            </Card>
            </motion.div>
          ))}
        </div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="mt-12 p-8 glass-effect neon-border">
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
        </motion.div>
      </div>
    </section>
  );
};

export default Automation;

