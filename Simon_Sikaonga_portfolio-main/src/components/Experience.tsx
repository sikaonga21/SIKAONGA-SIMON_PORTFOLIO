import { Briefcase, Calendar } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "IT Officer / Systems Intern",
      company: "Rockview University",
      period: "June 2025 - Present",
      responsibilities: [
        "User support and help desk services",
        "System and server management",
        "Software and hardware installation and maintenance",
        "Support for e-learning and online platforms",
        "Website and email system administration",
        "Support for IT-related projects and innovations",
        "Managed institutional systems and servers, ensuring security and uptime",
        "Installed, configured, and maintained software and hardware assets",
        "Provided support for e-learning platforms and digital academic tools",
        "Administered the Rockview University system including user accounts, access control, and system updates",
        "Served as NMCZ System Administrator, managing student portal operations, enrolments, and system data accuracy",
        "Conducted ICT skills lecturing and training for students and staff in computer and digital literacy skills",
        "Collaborated on IT-related projects, digital innovation initiatives, and system improvements"
      ]
    },
    {
      title: "IT Administrator",
      company: "Sure Safety",
      period: "June 2023 - December 2023",
      responsibilities: [
        "Network & Server Management",
        "Technical Support & Troubleshooting",
        "User & Data Security",
        "User Training & Improvement",
        "Technical support and troubleshooting for staff and system users",
        "Supervised on-site construction activities",
        "Managed documentation, reports, and technical records for internal use",
        "Ensured company compliance with government policy",
        "Managed company email systems, ensuring efficient communication flow",
        "Conducted user training and supported continuous operational improvements"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-section">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent hidden md:block"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-5 h-5 bg-primary rounded-full border-4 border-background hidden md:block"></div>

                  <div className="md:ml-20 bg-card p-8 rounded-xl shadow-lg hover:shadow-xl transition-all border border-border">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold mb-2">{exp.title}</h3>
                        <div className="flex items-center gap-2 text-primary font-semibold">
                          <Briefcase className="h-5 w-5" />
                          <span>{exp.company}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground mt-2 md:mt-0">
                        <Calendar className="h-5 w-5" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 mt-4">
                      {exp.responsibilities.map((resp, respIndex) => (
                        <li key={respIndex} className="flex items-start gap-3">
                          <div className="min-w-2 h-2 bg-primary rounded-full mt-2"></div>
                          <span className="text-foreground/80">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
