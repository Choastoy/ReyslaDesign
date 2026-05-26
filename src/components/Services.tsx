"use client";
import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const services = [
  {
    number: "01",
    title: "Identidade Visual",
    description:
      "Criação de marcas memoráveis que expressam a essência do seu negócio. Logotipo, paleta de cores, tipografia e manual de marca completo.",
    tags: ["Logotipo", "Branding", "Manual de Marca"],
  },
  {
    number: "02",
    title: "UI/UX Design",
    description:
      "Interfaces digitais intuitivas e belas. Desde wireframes até protótipos interativos, com foco na experiência do usuário e conversão.",
    tags: ["Figma", "Protótipo", "Pesquisa UX"],
  },
  {
    number: "03",
    title: "Design Editorial",
    description:
      "Layouts para revistas, catálogos, apresentações e materiais impressos que comunicam com clareza e elegância.",
    tags: ["Catálogo", "Apresentação", "Impresso"],
  },
  {
    number: "04",
    title: "Motion & Digital",
    description:
      "Animações, peças para redes sociais, banners e conteúdo digital que capturam atenção e engajam seu público.",
    tags: ["Social Media", "Animação", "Digital"],
  },
  {
    number: "05",
    title: "Packaging",
    description:
      "Design de embalagens que encantam no ponto de venda e reforçam a identidade da marca de forma tangível.",
    tags: ["Embalagem", "Rótulo", "3D Mock-up"],
  },
];

export default function Services() {
  const [hovered, setHovered] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yAccent = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="servicos" ref={ref} className="relative py-40 px-6 md:px-12 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundColor: "#0f0f1a" }}
      />
      <motion.div
        style={{ y: yAccent, background: "radial-gradient(circle, #c8a97e, transparent)" }}
        className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full opacity-5 blur-[120px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-6 mb-20"
        >
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: "#c8a97e" }}>02</span>
          <div className="w-16 h-px" style={{ backgroundColor: "#c8a97e" }} />
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: "#a09888" }}>Serviços</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold leading-tight"
            style={{ fontFamily: "var(--font-playfair)", color: "#f2ede4" }}
          >
            O que posso
            <br />
            fazer por{" "}
            <span className="text-gradient">você</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-lg leading-relaxed self-end"
            style={{ color: "#a09888" }}
          >
            Cada serviço é entregue com atenção aos detalhes, comunicação transparente
            e compromisso com os resultados que seu negócio precisa.
          </motion.p>
        </div>

        <div>
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              className="group relative flex items-start gap-8 py-10 border-b cursor-pointer"
              style={{ borderColor: "rgba(200,169,126,0.1)" }}
            >
              <motion.div
                className="absolute inset-0 -mx-6 rounded-sm"
                animate={{ opacity: hovered === i ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                style={{ backgroundColor: "rgba(200,169,126,0.04)" }}
              />

              <span
                className="text-sm pt-1 min-w-[2rem]"
                style={{ color: "rgba(200,169,126,0.5)", fontFamily: "var(--font-playfair)" }}
              >
                {service.number}
              </span>

              <div className="flex-1 flex flex-col md:flex-row md:items-center gap-4 md:gap-12">
                <motion.h3
                  className="text-2xl md:text-3xl font-medium min-w-[200px]"
                  animate={{ color: hovered === i ? "#c8a97e" : "#f2ede4" }}
                  transition={{ duration: 0.3 }}
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {service.title}
                </motion.h3>

                <p className="text-base leading-relaxed flex-1" style={{ color: "#a09888" }}>
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2 md:min-w-[200px] md:justify-end">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 border tracking-wider"
                      style={{
                        borderColor: "rgba(200,169,126,0.2)",
                        color: "rgba(200,169,126,0.7)",
                        borderRadius: 2,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <motion.span
                className="hidden md:block text-2xl"
                animate={{
                  x: hovered === i ? 8 : 0,
                  opacity: hovered === i ? 1 : 0.3,
                }}
                style={{ color: "#c8a97e" }}
                transition={{ duration: 0.3 }}
              >
                →
              </motion.span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
