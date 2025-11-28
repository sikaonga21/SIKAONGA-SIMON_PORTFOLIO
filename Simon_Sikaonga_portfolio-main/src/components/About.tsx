import { Code2, Cloud, Shield, Headphones } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Software Development",
      description: "Experienced in building robust applications with modern technologies"
    },
    {
      icon: Cloud,
      title: "Cloud Computing",
      description: "Proficient in cloud platforms and distributed systems"
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description: "CISCO certified in Cybersecurity Essentials"
    },
    {
      icon: Headphones,
      title: "Technical Support",
      description: "Expert in system administration and user support"
    }
  ];

  return (
    <section id="about" className="py-20 bg-section">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-foreground/80">
                I am a dedicated Software Engineer with a passion for problem-solving and a strong technical skill set. 
                I excel in collaborative environments, where I contribute to innovative projects and continuously seek to enhance my skills.
              </p>
              <p className="text-lg leading-relaxed text-foreground/80">
                With a commitment to delivering high-quality solutions, I bring experience in software development, 
                cloud computing, cybersecurity, and technical support. Currently serving as an IT Officer at Rockview University, 
                I manage systems, provide technical support, and contribute to IT innovations.
              </p>
              <div className="flex gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">2+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">10+</div>
                  <div className="text-sm text-muted-foreground">Skills Mastered</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">3</div>
                  <div className="text-sm text-muted-foreground">Certifications</div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <div 
                  key={index} 
                  className="bg-card p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border border-border"
                >
                  <div className="bg-gradient-to-r from-primary to-accent p-3 rounded-lg w-fit mb-4">
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
