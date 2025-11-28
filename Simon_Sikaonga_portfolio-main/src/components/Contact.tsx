import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "simonsikaonga21@gmail.com",
      href: "mailto:simonsikaonga21@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+260 973 831 835",
      href: "tel:+260973831835"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Lusaka, Zambia"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-section">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              I'm always open to discussing new opportunities, innovative projects, or potential collaborations.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {contactInfo.map((info, index) => (
              <div 
                key={index}
                className="bg-card p-6 rounded-xl shadow-lg border border-border hover:shadow-xl transition-all text-center"
              >
                <div className="bg-gradient-to-r from-primary to-accent p-4 rounded-full w-fit mx-auto mb-4">
                  <info.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">{info.label}</h3>
                {info.href ? (
                  <a 
                    href={info.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-muted-foreground">{info.value}</p>
                )}
              </div>
            ))}
          </div>
          
          <div className="bg-gradient-to-r from-primary to-accent p-1 rounded-xl">
            <div className="bg-card p-12 rounded-lg text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to work together?</h3>
              <p className="text-muted-foreground mb-6">
                Let's create something amazing together. Feel free to reach out!
              </p>
              <Button 
                size="lg"
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all transform hover:scale-105 shadow-lg"
                onClick={() => window.location.href = 'mailto:simonsikaonga21@gmail.com'}
              >
                <Mail className="mr-2 h-5 w-5" />
                Send me an email
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
