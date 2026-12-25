import { portfolioData } from "@shared/portfolioData";
import { Github, Linkedin } from "lucide-react";
import { SiFiverr, SiUpwork } from "react-icons/si";

export function Footer() {
  const { hero } = portfolioData;

  const socialLinks = [
    { icon: Github, href: hero.socials.github, label: "GitHub" },
    { icon: Linkedin, href: hero.socials.linkedin, label: "LinkedIn" },
    { icon: SiFiverr, href: hero.socials.fiverr, label: "Fiverr" },
    { icon: SiUpwork, href: hero.socials.upwork, label: "Upwork" },
  ];

  return (
    <footer className="py-8 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Abdul Basit. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid={`link-footer-${social.label.toLowerCase()}`}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
