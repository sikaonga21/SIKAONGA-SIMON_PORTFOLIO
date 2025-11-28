import { Button } from "@/components/ui/button";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const Hero = () => {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/SIKAONGA_SIMON_CV_2025.pdf';
    link.download = 'SIKAONGA_SIMON_CV_2025.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="min-h-screen flex items-center justify-center section-gradient relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-5xl mx-auto animate-fade-in">
          <div className="flex flex-col md:flex-row items-center gap-12 mb-8">
            <div className="flex-shrink-0 animate-slide-up">
              <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-primary shadow-2xl shadow-primary/30">
                <img 
                  src={profilePhoto} 
                  alt="Simon Sikaonga - Software Engineer" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="flex-1 text-center md:text-left animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
                Available for Opportunities
              </span>
              <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
                Hi, I'm <span className="gradient-text">Simon Sikaonga</span>
              </h1>
              <h2 className="text-3xl md:text-4xl font-semibold text-muted-foreground mb-6">
                Software Engineer
              </h2>
            </div>
          </div>
          
          <p className="text-xl text-foreground/80 mb-8 max-w-3xl mx-auto md:mx-0 text-center md:text-left leading-relaxed animate-slide-up" style={{ animationDelay: '0.4s' }}>
            A dedicated Software Engineer with a passion for problem-solving and innovative solutions. 
            Specializing in software development, cloud computing, and cybersecurity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center mb-12 animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all transform hover:scale-105 shadow-lg text-lg px-8 py-6"
              onClick={handleDownloadResume}
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 hover:bg-primary/5 text-lg px-8 py-6"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Mail className="mr-2 h-5 w-5" />
              Contact Me
            </Button>
          </div>
          
          <div className="flex gap-6 justify-center md:justify-start animate-slide-up" style={{ animationDelay: '0.8s' }}>
            <a 
              href="mailto:simonsikaonga21@gmail.com" 
              className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all transform hover:scale-110 shadow-md"
              aria-label="Email"
            >
              <Mail className="h-6 w-6" />
            </a>
            <a 
              href="https://github.com/sikaonga21?tab=repositories" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all transform hover:scale-110 shadow-md"
              aria-label="GitHub"
            >
              <Github className="h-6 w-6" />
            </a>
            <a 
              href="https://www.linkedin.com/in/simon-sikaonga-17225024a" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all transform hover:scale-110 shadow-md"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-foreground/30 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
