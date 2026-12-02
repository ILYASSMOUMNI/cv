import React from "react";
import { motion } from "framer-motion";
import { Download, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "../../data/profile";
import { useTypewriter } from "../../hooks/useTypewriter";
import FloatingShapes from "../ui/FloatingShapes";

const Hero: React.FC = () => {
  const { displayText, isTyping } = useTypewriter({ words: profile.taglines, typeSpeed: 70, deleteSpeed: 35, pauseDuration: 2200 });

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
  };

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } } };
  const itemVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as any } } };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingShapes section="hero" />
        {/* Subtle dot grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `linear-gradient(rgba(0,170,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(0,170,255,0.6) 1px, transparent 1px)`, backgroundSize: "60px 60px" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="text-center lg:text-left">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-8">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-dm-surface/85 border border-dm-border">
                <span className="w-2 h-2 rounded-full bg-dm-emerald" aria-hidden="true" />
                <span className="text-dm-text-dim text-sm">Available for opportunities</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-dm-text mb-3 tracking-tight">
                Ilyass Moumni
              </h1>
            </motion.div>

            <motion.div variants={itemVariants} className="mb-6">
              <div className="text-lg sm:text-2xl text-dm-text-dim min-h-12 sm:min-h-8 flex items-center justify-center lg:justify-start">
                <span>{displayText}</span>
                <span className={`ml-0.5 inline-block w-0.5 h-6 bg-dm-accent ${isTyping ? "animate-blink" : "opacity-0"}`} />
              </div>
            </motion.div>

            <motion.p variants={itemVariants} className="text-lg text-dm-text-dim leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Software engineer specializing in{" "}
              <span className="text-dm-text font-medium">full-stack development</span>,{" "}
              <span className="text-dm-text font-medium">data engineering</span>, and{" "}
              <span className="text-dm-text font-medium">algorithmic trading systems</span>. I build products that are technically rigorous and product-minded.
            </motion.p>

            <motion.div variants={itemVariants} className="flex items-center gap-2 justify-center lg:justify-start mb-8 text-dm-text-muted">
              <MapPin size={14} />
              <span className="text-sm">{profile.location}</span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <motion.button
                onClick={() => scrollToSection("contact")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl button-primary font-medium transition-all duration-300"
              >
                Hire Me
              </motion.button>
              <motion.button
                onClick={() => scrollToSection("projects")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-dm-border bg-dm-card/50 text-dm-text-dim hover:text-dm-text hover:border-dm-accent/30 font-medium transition-all duration-300"
              >
                View Projects
              </motion.button>
              <motion.a
                href={profile.resumeUrl}
                download="Ilyass_Moumni_Resume.pdf"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-dm-border/50 bg-transparent text-dm-text-muted hover:text-dm-text-dim hover:border-dm-border font-medium transition-all duration-300 text-sm"
              >
                <Download size={15} /> Resume
              </motion.a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-8 justify-center lg:justify-start">
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-dm-text-dim hover:text-dm-accent transition-colors duration-200 group">
                <Github size={18} /><span className="text-sm">GitHub</span>
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-dm-text-dim hover:text-dm-accent transition-colors duration-200 group">
                <Linkedin size={18} /><span className="text-sm">LinkedIn</span>
              </a>
              <a href={`mailto:${profile.email}`} className="text-sm text-dm-text-dim hover:text-dm-accent transition-colors duration-200">{profile.email}</a>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.8, x: 60 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }} className="flex flex-col items-center gap-8">
            <div className="relative">
              <div className="absolute -inset-3 rounded-full border border-dashed border-dm-accent/30 animate-spin-very-slow" />
              <div aria-hidden="true" className="relative grid w-48 h-48 sm:w-56 sm:h-56 place-items-center rounded-full border border-dm-border-bright bg-dm-surface/90 backdrop-blur-sm">
                <span className="text-6xl sm:text-7xl font-medium tracking-tight text-dm-text">IM</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
              {profile.stats.map((stat, i) => (
                <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.1 }}
                  className="rounded-xl bg-dm-card/60 border border-dm-border p-4 text-center backdrop-blur-sm">
                  <div className="text-2xl font-semibold text-dm-text">{stat.value}</div>
                  <div className="text-sm text-dm-text-dim mt-0.5">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
