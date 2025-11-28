import { Badge } from "@/components/ui/badge";
import { 
  Code2, 
  Database, 
  Layout, 
  Server, 
  TestTube, 
  GitBranch, 
  Palette,
  Braces,
  Globe,
  FileCode,
  Package,
  Cloud,
  Figma,
  MessageSquare,
  FileText,
  Boxes
} from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      category: "Languages",
      icon: Code2,
      skills: [
        { name: "JavaScript", icon: Braces },
        { name: "Python", icon: FileCode },
        { name: "Java", icon: Code2 },
        { name: "SQL", icon: Database },
        { name: "PHP", icon: Server },
        { name: "C++", icon: Code2 }
      ]
    },
    {
      category: "Frontend",
      icon: Layout,
      skills: [
        { name: "HTML5", icon: Globe },
        { name: "CSS3", icon: Palette },
        { name: "React.js", icon: Braces },
        { name: "Next.js", icon: Package },
        { name: "Tailwind CSS", icon: Palette },
        { name: "WCAG Compliance", icon: Layout },
        { name: "Core Web Vitals", icon: Layout }
      ]
    },
    {
      category: "Backend",
      icon: Server,
      skills: [
        { name: "Node.js", icon: Server },
        { name: "Django", icon: Server },
        { name: "Flask", icon: Server },
        { name: "REST APIs", icon: Globe }
      ]
    },
    {
      category: "Databases",
      icon: Database,
      skills: [
        { name: "PostgreSQL", icon: Database },
        { name: "MySQL", icon: Database },
        { name: "MongoDB", icon: Database }
      ]
    },
    {
      category: "Testing & QA",
      icon: TestTube,
      skills: [
        { name: "Jest", icon: TestTube },
        { name: "React Testing Library", icon: TestTube },
        { name: "Pytest", icon: TestTube },
        { name: "CI Coverage", icon: TestTube }
      ]
    },
    {
      category: "DevOps & Deployment",
      icon: GitBranch,
      skills: [
        { name: "Git", icon: GitBranch },
        { name: "Github", icon: GitBranch },
        { name: "Docker", icon: Package },
        { name: "Vercel", icon: Cloud },
        { name: "Render", icon: Cloud },
        { name: "Railway", icon: Cloud }
      ]
    },
    {
      category: "Other Interests",
      icon: Boxes,
      skills: [
        { name: "Cloud deployment", icon: Cloud },
        { name: "AI API integrations", icon: Braces },
        { name: "SaaS architecture", icon: Server }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-background relative overflow-hidden">
      {/* Blue glow effects */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Tech <span className="gradient-text">Stack</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => {
              const CategoryIcon = category.icon;
              return (
                <div 
                  key={index}
                  className="bg-card p-6 rounded-xl shadow-lg border border-border hover:shadow-2xl hover:border-primary/50 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <CategoryIcon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{category.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => {
                      const SkillIcon = skill.icon;
                      return (
                        <Badge 
                          key={skillIndex}
                          variant="secondary"
                          className="px-3 py-2 text-sm hover:bg-primary/20 hover:border-primary/50 transition-all cursor-default flex items-center gap-2"
                        >
                          <SkillIcon className="h-3.5 w-3.5" />
                          {skill.name}
                        </Badge>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
