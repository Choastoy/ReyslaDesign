"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Identidade Visual — Atelier Noveau",
    category: "Branding",
    year: "2024",
    color: "from-[#2a1f12] to-[#1a1408]",
    accent: "#c8a97e",
  },
  {
    id: 2,
    title: "App de Bem-Estar — Serenity",
    category: "UI/UX",
    year: "2024",
    color: "from-[#121a2a] to-[#080f1a]",
    accent: "#7e9ac8",
  },
  {
    id: 3,
    title: "Packaging — Terra Viva",
    category: "Packaging",
    year: "2023",
    color: "from-[#122a12] to-[#081408]",
    accent: "#7ec87e",
  },
  {
    id: 4,
    title: "E-commerce — Luxe Store",
    category: "UI/UX",
    year: "2023",
    color: "from-[#2a1228] to-[#1a0818]",
    accent: "#c87ec0",
  },
  {
    id: 5,
    title: "Editorial — Revista Forma",
    category: "Editorial",
    year: "2023",
    color: "from-[#2a2012] to-[#1a1408]",
    accent: "#c8b07e",
  },
  {
    id: 6,
    title: "Motion — Campanha Viva",
    category: "Motion",
    year: "2024",
    color: "from-[#1a1a2a] to-[#0f0f1a]",
    accent: "#a07ec8",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.15, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative overflow-hidden cursor-pointer group"
      style={{ borderRadius: 4 }}
    >
      {/* Background gradient */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${project.color}`}
        animate={{ scale: hovered ? 1.05 : 1 }}
        transition={{ duration: 0.5 }}
      />

      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Accent orb */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full blur-[60px]"
        style={{ backgroundColor: project.accent }}
        animate={{ opacity: hovered ? 0.25 : 0.1, scale: hovered ? 1.3 : 1 }}
        transition={{ duration: 0.5 }}
      />

      {/* Content */}
      <div className="relative z-10 p-10 h-[320px] flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <span
            className="text-xs tracking-[0.3em] uppercase px-3 py-1 border"
            style={{
              borderColor: `${project.accent}40`,
              color: project.accent,
              borderRadius: 2,
            }}
          >
            {project.category}
          </span>
          <span className="text-xs" style={{ color: "rgba(242,237,228,0.4)" }}>
            {project.year}
          </span>
        </div>

        <div>
          <motion.h3
            className="text-2xl font-bold mb-4"
            style={{ fontFamily: "var(--font-playfair)", color: "#f2ede4" }}
            animate={{ y: hovered ? -8 : 0 }}
            transition={{ duration: 0.4 }}
          >
            {project.title}
          </motion.h3>
          <motion.div
            className="flex items-center gap-2"
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-xs tracking-widest uppercase" style={{ color: project.accent }}>
              Ver projeto
            </span>
            <span style={{ color: project.accent }}>→</span>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Portfolio() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yTitle = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="portfolio" ref={ref} className="relative py-40 px-6 md:px-12 overflow-hidden">
      <div
        className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full opacity-5 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #c8a97e, transparent)" }}
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-6 mb-20"
        >
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: "#c8a97e" }}>03</span>
          <div className="w-16 h-px" style={{ backgroundColor: "#c8a97e" }} />
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: "#a09888" }}>Portfólio</span>
        </motion.div>

        <motion.div style={{ y: yTitle }} className="mb-20">
          <h2
            className="text-5xl md:text-6xl font-bold leading-tight"
            style={{ fontFamily: "var(--font-playfair)", color: "#f2ede4" }}
          >
            Projetos que
            <br />
            <span className="text-gradient">contam histórias</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <p className="text-sm tracking-widest uppercase" style={{ color: "#a09888" }}>
            Mais projetos disponíveis sob consulta
          </p>
        </motion.div>
      </div>
    </section>
  );
}
