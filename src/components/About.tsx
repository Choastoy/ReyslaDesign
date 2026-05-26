"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const stats = [
  { value: "5+", label: "Anos de experiência" },
  { value: "120+", label: "Projetos entregues" },
  { value: "98%", label: "Satisfação dos clientes" },
  { value: "40+", label: "Marcas criadas" },
];

function StatCard({ value, label, index }: { value: string; label: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-2 p-8 border"
      style={{ borderColor: "rgba(200,169,126,0.15)", borderRadius: 2 }}
    >
      <span
        className="text-5xl font-bold text-gradient"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        {value}
      </span>
      <span className="text-sm tracking-widest uppercase" style={{ color: "#a09888" }}>
        {label}
      </span>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yLeft = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yRight = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section id="sobre" ref={ref} className="relative py-40 px-6 md:px-12 overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-5 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #c8a97e, transparent)" }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-6 mb-20"
        >
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: "#c8a97e" }}>
            01
          </span>
          <div className="w-16 h-px" style={{ backgroundColor: "#c8a97e" }} />
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: "#a09888" }}>
            Sobre Mim
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left: Text */}
          <motion.div style={{ y: yLeft }} className="space-y-8">
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-6xl font-bold leading-tight"
              style={{ fontFamily: "var(--font-playfair)", color: "#f2ede4" }}
            >
              Design com{" "}
              <em className="not-italic text-gradient">propósito</em>{" "}
              e paixão
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-lg leading-relaxed"
              style={{ color: "#a09888" }}
            >
              Sou Reysla Fisher, designer gráfico e UI/UX apaixonada por criar
              experiências visuais que emocionam, comunicam e convertem. Cada
              projeto é uma oportunidade de contar uma história única.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-base leading-relaxed"
              style={{ color: "#a09888" }}
            >
              Com uma abordagem centrada no usuário e no negócio, desenvolvo
              identidades visuais coesas, interfaces intuitivas e materiais de
              comunicação que fortalecem marcas e criam conexões reais com o público.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap gap-3 pt-4"
            >
              {["Branding", "UI/UX", "Motion", "Editorial", "Ilustração"].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-1.5 text-xs tracking-widest uppercase border"
                  style={{
                    borderColor: "rgba(200,169,126,0.3)",
                    color: "#c8a97e",
                    borderRadius: 2,
                  }}
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Stats + Visual */}
          <motion.div style={{ y: yRight }} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <StatCard key={stat.label} {...stat} index={i} />
              ))}
            </div>

            {/* Decorative element */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="h-px origin-left"
              style={{ background: "linear-gradient(90deg, #c8a97e, transparent)" }}
            />
            <p className="text-xs tracking-widest uppercase text-right" style={{ color: "#a09888" }}>
              Disponível para novos projetos
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
