import { AnimatedSection, AnimatedItem } from "./AnimatedSection";
import { portfolioData } from "@shared/portfolioData";
import { Briefcase, MapPin } from "lucide-react";

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Experience
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Where I've worked and what I built there
            </p>
          </div>
        </AnimatedSection>

        <ol className="relative max-w-4xl mx-auto space-y-8 sm:border-l sm:border-border sm:pl-12">
          {experience.map((job, index) => (
            <li key={job.company} className="relative">
              <div className="hidden sm:flex absolute -left-12 top-6 -translate-x-1/2 w-12 h-12 bg-card border border-border rounded-lg items-center justify-center">
                <Briefcase className="w-5 h-5 text-primary" />
              </div>
              <AnimatedItem delay={index * 0.1}>
                <div className="p-6 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {job.role}
                      </h3>
                      <div className="text-primary font-medium">
                        {job.company}
                      </div>
                    </div>
                    <span className="self-start px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full whitespace-nowrap">
                      {job.period}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    {job.location}
                  </div>
                  <ul className="mt-4 space-y-2 list-disc pl-5 marker:text-primary text-sm text-muted-foreground leading-relaxed">
                    {job.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </AnimatedItem>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
