"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const titleVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.5 },
  },
};

const charVariant = {
  hidden: { opacity: 0, y: 60, rotateX: -90 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

function AnimatedWord({ word }: { word: string }) {
  return (
    <span className="inline-flex overflow-hidden" style={{ lineHeight: 1.1 }}>
      {word.split("").map((char, i) => (
        <motion.span key={i} variants={charVariant} className="inline-block" style={{ whiteSpace: "pre" }}>
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax background orbs */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: yBg, scale }}
      >
        <div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-10 blur-[120px]"
          style={{ background: "radial-gradient(circle, #c8a97e, transparent)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-6 blur-[100px]"
          style={{ background: "radial-gradient(circle, #9a7a52, transparent)" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-4 blur-[150px]"
          style={{ background: "radial-gradient(circle, #c8a97e 0%, transparent 70%)" }}
        />
      </motion.div>

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(200,169,126,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,126,0.5) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-6xl mx-auto"
        style={{ y: yText, opacity: opacityHero }}
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-sm tracking-[0.4em] uppercase mb-8"
          style={{ color: "#c8a97e" }}
        >
          Designer Gráfico & UI/UX
        </motion.p>

        <motion.h1
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          className="text-[clamp(3.5rem,10vw,9rem)] font-bold leading-none tracking-tight mb-8"
          style={{ fontFamily: "var(--font-playfair)", color: "#f2ede4" }}
        >
          <AnimatedWord word="Reysla" />
          {" "}
          <span className="text-gradient">
            <AnimatedWord word="Fisher" />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          style={{ color: "#a09888" }}
        >
          Design que transforma visões em experiências memoráveis.
          Cada pixel conta uma história, cada cor evoca uma emoção.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex items-center justify-center gap-2 mt-16"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 cursor-pointer"
            onClick={() => document.getElementById("sobre")?.scrollIntoView({ behavior: "smooth" })}
          >
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#a09888" }}>
              Explorar
            </span>
            <div className="w-px h-12 bg-gradient-to-b from-[#c8a97e] to-transparent" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Floating accent elements */}
      <motion.div
        className="absolute top-32 right-16 w-2 h-2 rounded-full"
        style={{ backgroundColor: "#c8a97e" }}
        animate={{ y: [0, -20, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-40 left-20 w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: "#9a7a52" }}
        animate={{ y: [0, 20, 0], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute top-1/2 right-8 w-1 h-1 rounded-full"
        style={{ backgroundColor: "#e8d4b0" }}
        animate={{ y: [0, -15, 0], opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
    </section>
  );
}
