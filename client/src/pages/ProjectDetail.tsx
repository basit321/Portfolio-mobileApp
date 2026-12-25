import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { AnimatedSection, AnimatedItem } from "@/components/AnimatedSection";
import { portfolioData } from "@shared/portfolioData";
import { ArrowLeft, ExternalLink, Image as ImageIcon } from "lucide-react";
import { SiApple, SiGoogleplay } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = portfolioData.projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <main className="pt-24 pb-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">
              Project Not Found
            </h1>
            <p className="text-muted-foreground mb-8">
              The project you're looking for doesn't exist.
            </p>
            <Link href="/projects">
              <Button data-testid="button-back-projects">
                View All Projects
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-20">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <Link href="/projects">
              <Button
                variant="ghost"
                className="gap-2 mb-6"
                data-testid="button-back-projects"
              >
                <ArrowLeft className="w-4 h-4" />
                All Projects
              </Button>
            </Link>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="relative aspect-video rounded-xl overflow-hidden bg-card border border-border mb-8">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center">
                <ImageIcon className="w-24 h-24 text-muted-foreground/20" />
              </div>
              <img
                src={project.cover || project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              {!project.isLive && (
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary">Internal Project</Badge>
                </div>
              )}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge variant="outline" className="text-primary border-primary">
                {project.category}
              </Badge>
              <span className="text-sm text-muted-foreground">
                {project.year}
              </span>
            </div>

            <h1
              className="text-3xl lg:text-4xl font-bold text-foreground mb-6"
              data-testid="text-project-title"
            >
              {project.title}
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8 whitespace-pre-wrap">
              {project.fullDescription}
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Technologies Used
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    data-testid={`badge-tech-${tech.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {project.isLive && (project.links.apple || project.links.google) && (
            <AnimatedSection delay={0.4}>
              <div className="p-6 bg-card rounded-lg border border-border">
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  Download the App
                </h2>
                <div className="flex flex-wrap gap-3">
                  {project.links.apple && (
                    <a
                      href={project.links.apple}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-md font-medium hover:bg-foreground/90 transition-colors"
                      data-testid="link-app-store"
                    >
                      <SiApple className="w-5 h-5" />
                      App Store
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {project.links.google && (
                    <a
                      href={project.links.google}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
                      data-testid="link-play-store"
                    >
                      <SiGoogleplay className="w-5 h-5" />
                      Google Play
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </AnimatedSection>
          )}

          {!project.isLive && (
            <AnimatedSection delay={0.4}>
              <div className="p-6 bg-muted/50 rounded-lg border border-border">
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Internal Project
                </h2>
                <p className="text-muted-foreground">
                  This is an internal/enterprise project and is not available
                  for public download.
                </p>
              </div>
            </AnimatedSection>
          )}

          <AnimatedSection delay={0.5}>
            <div className="mt-12 pt-8 border-t border-border">
              <h2 className="text-xl font-semibold text-foreground mb-6">
                More Projects
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {portfolioData.projects
                  .filter((p) => p.id !== project.id)
                  .slice(0, 2)
                  .map((relatedProject) => (
                    <Link
                      key={relatedProject.id}
                      href={`/projects/${relatedProject.slug}`}
                    >
                      <motion.div
                        className="group p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                        data-testid={`related-project-${relatedProject.slug}`}
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                            <ImageIcon className="w-8 h-8 text-muted-foreground/30" />
                          </div>
                          <div>
                            <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                              {relatedProject.title}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-1">
                              {relatedProject.category}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </main>
      <Footer />
    </div>
  );
}
