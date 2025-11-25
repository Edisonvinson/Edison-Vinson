import { Card } from "@/components/ui/card";
import { TrendingUp, Target, Award, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

const SEOAchievements = () => {
  const achievements = [
    {
      icon: TrendingUp,
      metric: "First Page Rankings",
      description: "Successfully ranked multiple landing pages and blog posts on Google's first page for competitive keywords"
    },
    {
      icon: Target,
      metric: "Landing Page Creation",
      description: "Created and optimized dozens of high-converting landing pages with targeted keyword strategies"
    },
    {
      icon: Award,
      metric: "Thesis Helper Keywords",
      description: "Ranked for competitive thesis-related search terms including 'thesis helper', 'MBA dissertation help', and 'biostatistics services'"
    },
    {
      icon: BarChart3,
      metric: "Technical SEO",
      description: "Implemented comprehensive on-page optimization, meta tags, structured data, and performance improvements"
    }
  ];

  const keywordRankings = [
    { keyword: "Thesis Helper", position: "Top 3", domain: "thesiswritingcafe.com" },
    { keyword: "MBA Dissertation Help", position: "First Page", domain: "thesiswritingcafe.com" },
    { keyword: "Affordable Biostatistics Services", position: "First Page", domain: "thesiswritingcafe.com" },
    { keyword: "PhD Thesis Writing Services Bangalore", position: "First Page", domain: "thesiswritingcafe.com" }
  ];

  return (
    <section id="seo" className="py-20 px-4">
      <div className="container max-w-6xl mx-auto">
        <div className="space-y-4 text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            SEO <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Proven track record of ranking websites on Google's first page for competitive keywords
          </p>
        </div>

        {/* Achievement Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card 
                className="p-6 card-hover text-center glass-effect h-full"
              >
                <div className="flex flex-col items-center space-y-4">
                  <motion.div 
                    className="p-4 bg-gradient-to-br from-primary to-accent rounded-2xl shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  >
                    <achievement.icon className="h-6 w-6 text-white" />
                  </motion.div>
                  <h3 className="font-bold text-lg">{achievement.metric}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Keyword Rankings Table */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="p-8 glass-effect neon-border">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <h3 className="text-2xl font-bold gradient-text">Featured Keyword Rankings</h3>
              <div className="flex flex-wrap gap-3">
                <a 
                  href="/seo_ranked_pages.pdf" 
                  download 
                  className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 font-medium shadow-lg"
                >
                  Download SEO Rankings PDF
                </a>
                <a 
                  href="/website_screenshots_1.pdf" 
                  download 
                  className="inline-flex items-center px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-all duration-300 hover:scale-105 font-medium shadow-lg"
                >
                  Download Website Screenshots
                </a>
              </div>
            </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-bold text-foreground">Keyword</th>
                  <th className="text-left py-4 px-4 font-bold text-foreground">Position</th>
                  <th className="text-left py-4 px-4 font-bold text-foreground">Domain</th>
                </tr>
              </thead>
              <tbody>
                {keywordRankings.map((ranking, index) => (
                  <tr 
                    key={index}
                    className="border-b border-border/50 hover:bg-primary/5 transition-colors"
                  >
                    <td className="py-4 px-4 font-medium">{ranking.keyword}</td>
                    <td className="py-4 px-4">
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary-foreground rounded-full text-sm font-medium">
                        {ranking.position}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">{ranking.domain}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        </motion.div>

        {/* SEO Process */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {[
            {
              number: "01",
              title: "Research & Planning",
              description: "Comprehensive keyword research, competitor analysis, and content strategy development"
            },
            {
              number: "02",
              title: "Optimization",
              description: "On-page SEO implementation, technical optimization, and content optimization for target keywords"
            },
            {
              number: "03",
              title: "Results & Monitoring",
              description: "Continuous tracking, performance analysis, and iterative improvements to maintain rankings"
            }
          ].map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 card-hover glass-effect h-full">
                <div className="space-y-3">
                  <motion.div 
                    className="text-4xl font-bold gradient-text"
                    whileHover={{ scale: 1.2 }}
                  >
                    {step.number}
                  </motion.div>
                  <h4 className="text-xl font-bold">{step.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SEOAchievements;
