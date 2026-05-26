"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Descoberta",
    description:
      "Entendo seu negócio, seus objetivos e seu público. Uma conversa profunda para alinhar visão, valores e expectativas antes de qualquer linha criativa.",
  },
  {
    num: "02",
    title: "Estratégia",
    description:
      "Pesquiso referências, analiso concorrentes e defino a direção criativa. Uma estratégia sólida é a fundação de um design eficaz.",
  },
  {
    num: "03",
    title: "Criação",
    description:
      "Transformo a estratégia em visuals. Exploro conceitos, refino ideias e apresento soluções que surpreendem e encantam.",
  },
  {
    num: "04",
    title: "Refinamento",
    description:
      "Itero baseada em feedback, ajustando até que cada detalhe esteja perfeito. Seu projeto só está pronto quando você estiver satisfeito.",
  },
  {
    num: "05",
    title: "Entrega",
    description:
      "Arquivos organizados, formatos corretos e suporte pós-entrega. Você recebe tudo pronto para usar com total tranquilidade.",
  },
];

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);
  const yBg = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section id="processo" ref={ref} className="relative py-40 px-6 md:px-12 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundColor: "#0f0f1a" }}
      />
      <motion.div
        style={{ y: yBg, background: "radial-gradient(ellipse, #c8a97e, transparent)" }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-5 blur-[120px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-6 mb-20"
        >
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: "#c8a97e" }}>04</span>
          <div className="w-16 h-px" style={{ backgroundColor: "#c8a97e" }} />
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: "#a09888" }}>Processo</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2
              className="text-5xl md:text-6xl font-bold leading-tight mb-8"
              style={{ fontFamily: "var(--font-playfair)", color: "#f2ede4" }}
            >
              Como eu
              <br />
              <span className="text-gradient">trabalho</span>
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: "#a09888" }}>
              Um processo colaborativo e transparente que transforma
              sua ideia em realidade com clareza e qualidade em cada etapa.
            </p>
          </motion.div>

          <div className="relative">
            {/* Animated timeline line */}
            <div className="absolute left-[20px] top-0 bottom-0 w-px" style={{ backgroundColor: "rgba(200,169,126,0.1)" }}>
              <motion.div
                className="absolute top-0 left-0 w-full origin-top"
                style={{
                  height: lineHeight,
                  background: "linear-gradient(to bottom, #c8a97e, rgba(200,169,126,0.2))",
                }}
              />
            </div>

            <div className="space-y-0">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative flex gap-8 pb-12"
                >
                  {/* Dot */}
                  <motion.div
                    className="relative z-10 w-10 h-10 rounded-full border flex items-center justify-center flex-shrink-0"
                    style={{
                      borderColor: "rgba(200,169,126,0.4)",
                      backgroundColor: "#0f0f1a",
                    }}
                    whileInView={{ borderColor: "#c8a97e" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
                  >
                    <span className="text-xs" style={{ color: "#c8a97e" }}>{step.num}</span>
                  </motion.div>

                  <div className="pt-2">
                    <h3
                      className="text-xl font-bold mb-3"
                      style={{ fontFamily: "var(--font-playfair)", color: "#f2ede4" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-base leading-relaxed" style={{ color: "#a09888" }}>
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
