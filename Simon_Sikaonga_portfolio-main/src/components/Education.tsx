import { GraduationCap, Award } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "Bachelor of IT with Software Engineering",
      institution: "Zambia University College of Technology (ZUT)",
      period: "2021 - 2024",
      gpa: "2.82 GPA"
    },
    {
      degree: "High School Diploma",
      institution: "Kayele Secondary School",
      period: "2016 - 2019"
    }
  ];

  const certifications = [
    {
      title: "Introduction to Cybersecurity",
      issuer: "CISCO",
      year: "2022"
    },
    {
      title: "Cybersecurity Essentials",
      issuer: "CISCO",
      year: "2022"
    },
    {
      title: "Information Technology",
      issuer: "WORD CLASS",
      year: "2021"
    }
  ];

  return (
    <section id="education" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Education & <span className="gradient-text">Certifications</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Education */}
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <GraduationCap className="h-7 w-7 text-primary" />
                Education
              </h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div 
                    key={index}
                    className="bg-card p-6 rounded-xl shadow-lg border border-border hover:shadow-xl transition-all"
                  >
                    <h4 className="text-xl font-bold mb-2">{edu.degree}</h4>
                    <p className="text-primary font-semibold mb-1">{edu.institution}</p>
                    <div className="flex items-center justify-between text-muted-foreground text-sm">
                      <span>{edu.period}</span>
                      {edu.gpa && <span className="font-medium">{edu.gpa}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Certifications */}
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Award className="h-7 w-7 text-accent" />
                Certifications
              </h3>
              <div className="space-y-6">
                {certifications.map((cert, index) => (
                  <div 
                    key={index}
                    className="bg-card p-6 rounded-xl shadow-lg border border-border hover:shadow-xl transition-all group"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                          {cert.title}
                        </h4>
                        <p className="text-muted-foreground">{cert.issuer}</p>
                      </div>
                      <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {cert.year}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
