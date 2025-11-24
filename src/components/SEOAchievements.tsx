import { Card } from "@/components/ui/card";
import { TrendingUp, Target, Award, BarChart3 } from "lucide-react";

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
            <Card 
              key={index}
              className="p-6 card-hover text-center animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col items-center space-y-4">
                <div className="p-4 bg-gradient-to-br from-primary to-accent rounded-2xl">
                  <achievement.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-lg">{achievement.metric}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Keyword Rankings Table */}
        <Card className="p-8 animate-fade-in">
          <h3 className="text-2xl font-bold mb-6 gradient-text">Featured Keyword Rankings</h3>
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
                    className="border-b border-border/50 hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-4 px-4 font-medium">{ranking.keyword}</td>
                    <td className="py-4 px-4">
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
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

        {/* SEO Process */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <Card className="p-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <div className="space-y-3">
              <div className="text-4xl font-bold gradient-text">01</div>
              <h4 className="text-xl font-bold">Research & Planning</h4>
              <p className="text-muted-foreground leading-relaxed">
                Comprehensive keyword research, competitor analysis, and content strategy development
              </p>
            </div>
          </Card>
          
          <Card className="p-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="space-y-3">
              <div className="text-4xl font-bold gradient-text">02</div>
              <h4 className="text-xl font-bold">Optimization</h4>
              <p className="text-muted-foreground leading-relaxed">
                On-page SEO implementation, technical optimization, and content optimization for target keywords
              </p>
            </div>
          </Card>
          
          <Card className="p-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="space-y-3">
              <div className="text-4xl font-bold gradient-text">03</div>
              <h4 className="text-xl font-bold">Results & Monitoring</h4>
              <p className="text-muted-foreground leading-relaxed">
                Continuous tracking, performance analysis, and iterative improvements to maintain rankings
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SEOAchievements;
