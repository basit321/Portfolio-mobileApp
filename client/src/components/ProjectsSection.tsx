import { Link } from "wouter";
import { AnimatedSection, AnimatedItem } from "./AnimatedSection";
import { portfolioData } from "@shared/portfolioData";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProjectsSection() {
  const featuredProjects = portfolioData.projects
    .filter((p) => p.featured)
    .slice(0, 3);

  return (
    <section id="projects" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Featured Projects
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              A selection of mobile applications I've designed and developed
            </p>
          </div>
        </AnimatedSection>

        <div className="space-y-6">
          {featuredProjects[0] && (
            <AnimatedSection delay={0.1}>
              <Link href={`/projects/${featuredProjects[0].slug}`}>
                <div
                  className="group relative overflow-hidden rounded-xl bg-card border border-border aspect-[16/16] md:aspect-[16/7] cursor-pointer"
                  data-testid={`project-card-${featuredProjects[0].slug}`}
                >
                  <img
                    src={
                      featuredProjects[0].squareImage ||
                      featuredProjects[0].image
                    }
                    alt={featuredProjects[0].title}
                    className="absolute inset-0 w-full h-full object-cover md:hidden"
                  />
                  <img
                    src={featuredProjects[0].image}
                    alt={featuredProjects[0].title}
                    className="absolute inset-0 w-full h-full object-cover hidden md:block"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-sm font-medium rounded-full mb-3">
                      {featuredProjects[0].category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="p-3 bg-white/10 backdrop-blur-sm rounded-full">
                      <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          )}

          <div className="grid md:grid-cols-2 gap-6">
            {featuredProjects.slice(1, 3).map((project, index) => (
              <AnimatedItem key={project.id} delay={0.2 + index * 0.1}>
                <Link href={`/projects/${project.slug}`}>
                  <div
                    className="group relative overflow-hidden rounded-xl bg-card border border-border aspect-[16/16] cursor-pointer"
                    data-testid={`project-card-${project.slug}`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-sm font-medium rounded-full mb-2">
                        {project.category}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="p-2 bg-white/10 backdrop-blur-sm rounded-full">
                        <ArrowRight className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>
                </Link>
              </AnimatedItem>
            ))}
          </div>

          <AnimatedSection delay={0.4}>
            <div className="text-center mt-8">
              <Link href="/projects">
                <Button
                  variant="outline"
                  size="lg"
                  className="gap-2"
                  data-testid="button-see-all-projects"
                >
                  See All Projects
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
