"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const [formState, setFormState] = useState({ name: "", email: "", project: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputClass =
    "w-full bg-transparent border-b py-4 text-base outline-none transition-colors duration-300 placeholder:text-[#a09888] focus:border-[#c8a97e]";
  const inputStyle = { borderColor: "rgba(200,169,126,0.2)", color: "#f2ede4" };

  return (
    <section id="contato" ref={ref} className="relative py-40 px-6 md:px-12 overflow-hidden">
      <motion.div
        style={{ y: yBg, background: "radial-gradient(ellipse, rgba(200,169,126,0.15), transparent)" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full opacity-8 blur-[120px] pointer-events-none"
      />

      <div className="max-w-4xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-6 mb-20"
        >
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: "#c8a97e" }}>05</span>
          <div className="w-16 h-px" style={{ backgroundColor: "#c8a97e" }} />
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: "#a09888" }}>Contato</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold leading-tight mb-6"
          style={{ fontFamily: "var(--font-playfair)", color: "#f2ede4" }}
        >
          Vamos criar
          <br />
          <span className="text-gradient">algo incrível</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-lg mb-16"
          style={{ color: "#a09888" }}
        >
          Tem um projeto em mente? Me conte. Estou animada para ouvir suas ideias
          e transformá-las em design que faz diferença.
        </motion.p>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
              className="text-6xl mb-6"
            >
              ✦
            </motion.div>
            <h3
              className="text-3xl font-bold mb-4 text-gradient"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Mensagem enviada!
            </h3>
            <p style={{ color: "#a09888" }}>
              Em breve entrarei em contato. Mal posso esperar para trabalhar com você!
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-10"
          >
            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <input
                  type="text"
                  placeholder="Seu nome"
                  required
                  className={inputClass}
                  style={inputStyle}
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Seu e-mail"
                  required
                  className={inputClass}
                  style={inputStyle}
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                />
              </div>
            </div>

            <div>
              <input
                type="text"
                placeholder="Tipo de projeto (ex: Identidade Visual, UI Design...)"
                className={inputClass}
                style={inputStyle}
                value={formState.project}
                onChange={(e) => setFormState({ ...formState, project: e.target.value })}
              />
            </div>

            <div>
              <textarea
                placeholder="Fale sobre seu projeto..."
                rows={5}
                required
                className={`${inputClass} resize-none`}
                style={inputStyle}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              />
            </div>

            <div className="flex items-center justify-between pt-4">
              <p className="text-sm" style={{ color: "#a09888" }}>
                Resposta em até 24h úteis
              </p>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative overflow-hidden px-10 py-4 text-sm tracking-widest uppercase font-medium"
                style={{
                  backgroundColor: "#c8a97e",
                  color: "#080810",
                  borderRadius: 2,
                }}
              >
                <motion.span
                  className="absolute inset-0"
                  style={{ backgroundColor: "#e8d4b0" }}
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative">Enviar mensagem</span>
              </motion.button>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
}
