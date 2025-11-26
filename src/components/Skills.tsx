import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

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
    <section id="skills" className="py-12 sm:py-16 md:py-20 px-4 relative overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,215,0,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,215,0,0.15) 0%, transparent 50%)"
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
      />
      <div className="container max-w-6xl mx-auto relative z-10">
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
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card 
                className="p-8 card-hover glass-effect h-full neon-border"
              >
              <h3 className="text-2xl font-bold mb-6 gradient-text">{category.category}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: skillIndex * 0.05, duration: 0.3 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <Badge 
                      variant="secondary"
                      className="px-4 py-2 text-sm font-medium bg-primary/10 hover:bg-gradient-to-r hover:from-primary hover:to-accent hover:text-white transition-all cursor-pointer hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                    >
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
