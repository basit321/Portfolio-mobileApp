import { AnimatedSection, AnimatedItem } from "./AnimatedSection";
import { portfolioData } from "@shared/portfolioData";
import { Mail, Phone, MapPin, Globe, Github, Linkedin } from "lucide-react";
import { SiFiverr, SiUpwork } from "react-icons/si";

export function ContactSection() {
  const { contact, hero } = portfolioData;

  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s/g, "")}`,
    },
    { icon: MapPin, label: "Location", value: contact.location },
    { icon: Globe, label: "Availability", value: contact.availability },
  ];

  const socialLinks = [
    { icon: Github, href: hero.socials.github, label: "GitHub" },
    { icon: Linkedin, href: hero.socials.linkedin, label: "LinkedIn" },
    { icon: SiFiverr, href: hero.socials.fiverr, label: "Fiverr" },
    { icon: SiUpwork, href: hero.socials.upwork, label: "Upwork" },
  ];

  return (
    <section id="contact" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Get In Touch
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Hiring for a mobile or full stack role? Email or call me.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {contactItems.map((item, index) => (
            <AnimatedItem key={item.label} delay={index * 0.1}>
              <div className="flex items-center gap-4 h-full p-6 bg-card rounded-lg border border-border">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm text-muted-foreground">
                    {item.label}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-foreground hover:text-primary transition-colors break-words"
                      data-testid={`link-${item.label.toLowerCase()}`}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span
                      className="text-foreground"
                      data-testid={`text-${item.label.toLowerCase()}`}
                    >
                      {item.value}
                    </span>
                  )}
                </div>
              </div>
            </AnimatedItem>
          ))}
        </div>

        <AnimatedSection delay={0.2}>
          <div className="mt-12 text-center">
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Connect With Me
            </h3>
            <div className="flex justify-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-12 h-12 bg-card border border-border rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                  data-testid={`link-contact-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
