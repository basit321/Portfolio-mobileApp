import { Link } from "wouter";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { AnimatedSection, AnimatedItem } from "@/components/AnimatedSection";
import { portfolioData } from "@shared/portfolioData";
import { ArrowRight, ArrowLeft, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Projects() {
  const { projects } = portfolioData;

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <div className="mb-8">
              <Link href="/">
                <Button
                  variant="ghost"
                  className="gap-2 mb-6"
                  data-testid="button-back-home"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Home
                </Button>
              </Link>
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                All Projects
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                A comprehensive collection of mobile applications I've designed
                and developed
              </p>
            </div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {projects.map((project, index) => (
              <AnimatedItem key={project.id} delay={index * 0.1}>
                <Link href={`/projects/${project.slug}`}>
                  <motion.div
                    className="group relative overflow-hidden rounded-xl bg-card border border-border aspect-[4/3] cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    data-testid={`project-card-${project.slug}`}
                  >
                    <div
                      className="group relative overflow-hidden rounded-xl bg-card border border-border aspect-[16/16] cursor-pointer"
                      data-testid={`project-card-${project.slug}`}
                    >
                      {index == 0 ? (
                        <img
                          src={project.squareImage}
                          alt={project.title}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      )}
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
                  </motion.div>
                </Link>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
