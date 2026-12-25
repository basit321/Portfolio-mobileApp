import { AnimatedSection, AnimatedItem } from "./AnimatedSection";
import { portfolioData } from "@shared/portfolioData";
import { Award, Star, Trophy, BadgeCheck, Download, Smartphone, Users } from "lucide-react";

const iconMap: Record<string, any> = {
  award: Award,
  star: Star,
  trophy: Trophy,
  badge: BadgeCheck,
  download: Download,
  smartphone: Smartphone,
  users: Users,
};

export function AchievementsSection() {
  const { achievements } = portfolioData;

  return (
    <section id="achievements" className="py-20 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Achievements
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Milestones and recognitions throughout my career
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => {
            const IconComponent = iconMap[achievement.icon] || Award;
            return (
              <AnimatedItem key={achievement.id} delay={index * 0.1}>
                <div
                  className="p-6 bg-background rounded-lg border border-border hover:border-primary/50 transition-colors"
                  data-testid={`achievement-${achievement.id}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      {achievement.year && (
                        <div className="text-xs text-primary font-medium mb-1">
                          {achievement.year}
                        </div>
                      )}
                      <h3 className="font-semibold text-foreground mb-2">
                        {achievement.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedItem>
            );
          })}
        </div>
      </div>
    </section>
  );
}
