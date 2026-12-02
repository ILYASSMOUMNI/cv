import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Star } from "lucide-react";
import { projects, categoryLabels, type Project } from "../../data/projects";
import { AnimatedSection, StaggerContainer, StaggerItem } from "../ui/AnimatedSection";
import { GlassCard, SectionHeader, Badge } from "../ui/GlassCard";
import { cn } from "../../lib/utils";
import FloatingShapes from "../ui/FloatingShapes";

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <GlassCard className="h-full overflow-hidden" hover>
    <div className="p-6 flex flex-col flex-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="glass" size="sm" className="font-mono">{categoryLabels[project.category]}</Badge>
            {project.featured && (
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-dm-accent/10 border border-dm-accent/30 text-dm-accent text-xs">
                <Star size={10} fill="currentColor" /> Featured
              </div>
            )}
          </div>
          <h3 className="text-dm-text font-bold text-lg leading-tight">{project.title}</h3>
        </div>
        <div className="flex items-center gap-2 ml-4 flex-shrink-0">
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
            className="w-8 h-8 rounded-lg bg-dm-surface border border-dm-border flex items-center justify-center text-dm-text-dim hover:text-dm-accent hover:border-dm-accent/30 transition-all duration-200"
            onClick={(e) => e.stopPropagation()} aria-label="View on GitHub">
            <Github size={14} />
          </a>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-dm-surface border border-dm-border flex items-center justify-center text-dm-text-dim hover:text-dm-accent hover:border-dm-accent/30 transition-all duration-200"
              onClick={(e) => e.stopPropagation()} aria-label="Live demo">
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
      <p className="text-dm-text-dim text-sm leading-relaxed mb-4 flex-1">{project.description}</p>
      {project.highlight && (
        <div className="flex items-center gap-2 mb-4 text-xs text-dm-text-muted">
          <span aria-hidden="true" className="h-px w-3 shrink-0 bg-dm-border-bright" />
          {project.highlight}
        </div>
      )}
      <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-dm-border">
        {project.technologies.map((tech) => <Badge key={tech} variant="glass" size="sm">{tech}</Badge>)}
      </div>
    </div>
  </GlassCard>
);

type FilterKey = "all" | "featured" | Project["category"];

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<FilterKey>("all");

  const filters: Array<{ key: FilterKey; label: string }> = [
    { key: "all", label: "All Projects" }, { key: "featured", label: "Featured" },
    { key: "fullstack", label: "Full Stack" }, { key: "data", label: "Data & AI" },
    { key: "systems", label: "Systems" }, { key: "backend", label: "Backend" }, { key: "frontend", label: "Frontend" },
  ];

  const filtered = filter === "all" ? projects : filter === "featured" ? projects.filter((p) => p.featured) : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-dm-purple/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/4 left-0 w-[300px] h-[300px] bg-dm-accent/5 rounded-full blur-[100px]" />
      </div>
      <FloatingShapes section="projects" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader tag="Projects" title="Built with purpose" subtitle="A curated selection of projects from GitHub — each one tackling a real problem with production-quality engineering." />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {filters.map((f) => (
              <motion.button key={f.key} onClick={() => setFilter(f.key)} aria-pressed={filter === f.key} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className={cn("flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all duration-200",
                  filter === f.key
                    ? "button-primary"
                    : "bg-dm-card/60 border border-dm-border text-dm-text-dim hover:text-dm-text hover:border-dm-accent/30")}>
                {f.label}
              </motion.button>
            ))}
          </div>
        </AnimatedSection>

        <AnimatePresence mode="wait">
          <motion.div key={filter} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
              {filtered.map((project) => <StaggerItem key={project.id}><ProjectCard project={project} /></StaggerItem>)}
            </StaggerContainer>
            {filtered.length === 0 && <div className="text-center py-20 text-dm-text-muted">No projects in this category yet.</div>}
          </motion.div>
        </AnimatePresence>

        <AnimatedSection delay={0.3} className="mt-16">
          <GlassCard className="p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-dm-surface border border-dm-border flex items-center justify-center mx-auto mb-4">
              <Github size={28} className="text-dm-accent" />
            </div>
            <h3 className="text-dm-text text-xl font-bold mb-2">See everything on GitHub</h3>
            <p className="text-dm-text-dim text-sm mb-6 max-w-md mx-auto">Explore all my repositories, contributions, and open-source work — including projects in progress.</p>
            <motion.a href="https://github.com/ILYASSMOUMNI" target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl button-primary font-medium">
              <Github size={18} /> View GitHub Profile
            </motion.a>
          </GlassCard>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Projects;
