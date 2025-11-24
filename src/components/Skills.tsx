import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const Skills = () => {
  const skillCategories = [
    {
      category: "Digital Marketing",
      skills: [
        "Search Engine Optimization (SEO)",
        "Landing Page Optimization",
        "Content Marketing",
        "Keyword Research",
        "Google Analytics",
        "On-Page SEO",
        "Off-Page SEO",
        "Technical SEO"
      ]
    },
    {
      category: "Web Development",
      skills: [
        "WordPress",
        "HTML/CSS",
        "JavaScript",
        "React",
        "Responsive Design",
        "Theme Customization",
        "Plugin Integration",
        "Website Performance"
      ]
    },
    {
      category: "Automation & Tools",
      skills: [
        "n8n Workflows",
        "Marketing Automation",
        "Webflow",
        "Figma",
        "Git/GitHub",
        "Google Search Console",
        "SEO Tools",
        "CMS Management"
      ]
    },
    {
      category: "Programming",
      skills: [
        "Python",
        "JavaScript",
        "Java",
        "C",
        "Flask",
        "OpenCV",
        "TensorFlow",
        "Data Structures"
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 px-4">
      <div className="container max-w-6xl mx-auto">
        <div className="space-y-4 text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for modern digital marketing and web development
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <Card 
              key={index}
              className="p-8 card-hover animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-2xl font-bold mb-6 gradient-text">{category.category}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <Badge 
                    key={skillIndex}
                    variant="secondary"
                    className="px-4 py-2 text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
