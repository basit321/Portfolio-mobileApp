import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import { SiFiverr, SiUpwork } from "react-icons/si";
import { portfolioData } from "@shared/portfolioData";

export function HeroSection() {
  const { hero } = portfolioData;

  const socialLinks = [
    { icon: Github, href: hero.socials.github, label: "GitHub" },
    { icon: Linkedin, href: hero.socials.linkedin, label: "LinkedIn" },
    { icon: SiFiverr, href: hero.socials.fiverr, label: "Fiverr" },
    { icon: SiUpwork, href: hero.socials.upwork, label: "Upwork" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.03)_0%,transparent_70%)]" />

      {/* Social links: vertical on desktop, row at bottom-left on mobile */}
      <div className="absolute left-4 sm:left-6 lg:left-12 top-1/2 -translate-y-1/2 sm:flex hidden flex-col gap-4 z-10">
        {socialLinks.map((social, index) => (
          <motion.a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
            className="p-3 rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            data-testid={`link-social-${social.label.toLowerCase()}`}
          >
            <social.icon className="w-5 h-5" />
          </motion.a>
        ))}
      </div>

      {/* Mobile socials (row) moved into the content to avoid overlap */}

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
            {hero.heading.split(" ").map((word, i) => (
              <span key={i}>
                {word === "DEVELOPMENT" ? (
                  <span className="text-primary">{word}</span>
                ) : (
                  word
                )}{" "}
              </span>
            ))}
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-6 text-xl md:text-2xl text-muted-foreground font-light"
          data-testid="text-hero-subtitle"
        >
          {hero.subHeading}
        </motion.p>

        {/* Mobile-only socials between title and subtitle */}
        <div className="mt-4 flex sm:hidden items-center justify-center gap-3">
          {socialLinks.map((social, index) => (
            <motion.a
              key={`m-inline-${social.label}`}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.06, duration: 0.3 }}
              className="p-2 rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            >
              <social.icon className="w-4 h-4" />
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-2 px-4"
        >
          <a
            href="#projects"
            className="inline-flex items-center justify-center w-full sm:w-auto px-6 sm:px-8 py-3 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors"
            data-testid="button-view-projects"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center w-full sm:w-auto px-6 sm:px-8 py-3 border-2 border-foreground text-foreground font-medium rounded-md hover:bg-foreground hover:text-background transition-colors"
            data-testid="button-get-in-touch"
          >
            Get In Touch
          </a>
        </motion.div>
      </div>

      {/* Tags: vertical on desktop, row on mobile */}
      <div className="absolute right-6 lg:right-12 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-3 z-10">
        {hero.tags.map((tag, index) => (
          <motion.div
            key={tag}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
            className="px-4 py-2 bg-card border border-border rounded-full text-sm font-medium text-muted-foreground"
            data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, "-")}`}
          >
            {tag}
          </motion.div>
        ))}
      </div>

      {/* Mobile tags removed to reduce clutter */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-sm">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-muted-foreground/50 rounded-full flex justify-center pt-2"
          >
            <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
