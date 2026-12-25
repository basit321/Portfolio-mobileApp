import { AnimatedSection, AnimatedItem } from "./AnimatedSection";
import { Button } from "@/components/ui/button";
import { portfolioData } from "@shared/portfolioData";

export function AboutSection() {
  const { about, stats } = portfolioData;

  return (
    <section id="about" className="py-20 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimatedSection>
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 rounded-lg transform -rotate-3" />
              <div className="absolute -inset-4 bg-primary rounded-lg transform rotate-3 -z-10" />
              <div className="relative aspect-square bg-muted rounded-lg overflow-hidden border-4 border-primary flex items-center justify-center">
                <img
                  src="/images/profile.png"
                  alt="Profile photo"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </AnimatedSection>

          <div>
            <AnimatedSection delay={0.1}>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
                  About Me
                </h2>
                <div className="h-1 w-16 bg-primary rounded-full" />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                {about.bio.map((paragraph, index) => (
                  <p key={index} data-testid={`text-bio-${index}`}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
                {stats.slice(0, 3).map((stat, index) => (
                  <div
                    key={stat.label}
                    className="text-center p-4 bg-background rounded-lg border border-border"
                    data-testid={`stat-${stat.label
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                  >
                    <div className="text-2xl lg:text-3xl font-bold text-primary">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <div className="flex flex-wrap gap-3 mt-8">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors"
                  data-testid="button-hire-about"
                >
                  Hire Me
                </a>
                <a
                  href="/pdf/resume.pdf"
                  download="resume.pdf"
                  className="inline-flex items-center justify-center px-8 py-3 border-2 border-foreground text-foreground font-medium rounded-md hover:bg-foreground hover:text-background transition-colors"
                  data-testid="button-download-cv"
                >
                  Download CV
                </a>
              </div>
            </AnimatedSection>
          </div>
        </div>

        <AnimatedSection delay={0.5}>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mt-16">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center p-6 bg-background rounded-lg border border-border"
              >
                <div className="text-2xl font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
