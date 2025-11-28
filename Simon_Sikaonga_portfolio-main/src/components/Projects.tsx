import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Project Title 1",
      description: "Brief description of your project and what it accomplishes. Explain the problem it solves and the value it provides.",
      technologies: ["Java", "Android"],
      link: "https://your-project-link.com",
      category: "Mobile Development"
    },
    {
      title: "Project Title 2",
      description: "Brief description of your project and what it accomplishes. Explain the problem it solves and the value it provides.",
      technologies: ["Python", "Django", "JavaScript"],
      link: "https://your-project-link.com",
      category: "Web Development"
    },
    {
      title: "Project Title 3",
      description: "Brief description of your project and what it accomplishes. Explain the problem it solves and the value it provides.",
      technologies: ["HTML", "CSS", "JavaScript"],
      link: "https://your-project-link.com",
      category: "Web Development"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Recent <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-muted-foreground text-lg">Quality work I've recently completed</p>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-border bg-card"
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="secondary" className="mb-2">
                      {project.category}
                    </Badge>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-accent transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge 
                        key={techIndex}
                        variant="outline"
                        className="text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
