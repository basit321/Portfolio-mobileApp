import { AnimatedSection, AnimatedItem } from "./AnimatedSection";
import { portfolioData } from "@shared/portfolioData";
import { useInView } from "framer-motion";
import { useRef } from "react";

export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-20 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Technical Skills
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Expertise in modern mobile development technologies and frameworks
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.map((skill, index) => {
            const SkillCard = () => {
              const ref = useRef(null);
              const isInView = useInView(ref, { once: true, margin: "-50px" });

              return (
                <div
                  ref={ref}
                  className="p-6 bg-background rounded-lg border border-border"
                  data-testid={`skill-${skill.name
                    .toLowerCase()
                    .replace(/\./g, "")
                    .replace(/\s+/g, "-")}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-medium text-foreground">
                      {skill.name}
                    </span>
                    <span className="text-sm text-primary font-semibold">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: isInView ? `${skill.level}%` : "0%",
                        transitionDelay: "600ms",
                      }}
                    />
                  </div>
                </div>
              );
            };

            return (
              <AnimatedItem key={skill.name} delay={index * 0.1}>
                <SkillCard />
              </AnimatedItem>
            );
          })}
        </div>
      </div>
    </section>
  );
}
