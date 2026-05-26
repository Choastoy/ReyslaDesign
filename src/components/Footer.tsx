"use client";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative px-6 md:px-12 py-16 border-t"
      style={{ borderColor: "rgba(200,169,126,0.1)", backgroundColor: "#0a0a12" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <h2
              className="text-3xl font-bold mb-4 text-gradient"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              RF
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "#a09888" }}>
              Design que transforma.
              <br />
              Identidades que inspiram.
            </p>
          </div>

          <div>
            <h3
              className="text-xs tracking-widest uppercase mb-6"
              style={{ color: "#c8a97e" }}
            >
              Navegação
            </h3>
            <ul className="space-y-3">
              {["Sobre", "Serviços", "Portfólio", "Processo", "Contato"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() =>
                      document
                        .getElementById(item.toLowerCase().replace("ó", "o").replace("é", "e"))
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="text-sm hover:text-[#c8a97e] transition-colors duration-300"
                    style={{ color: "#a09888" }}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              className="text-xs tracking-widest uppercase mb-6"
              style={{ color: "#c8a97e" }}
            >
              Contato
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:contato@reyslafisher.com"
                  className="text-sm hover:text-[#c8a97e] transition-colors duration-300"
                  style={{ color: "#a09888" }}
                >
                  contato@reyslafisher.com
                </a>
              </li>
              <li className="flex gap-4 pt-2">
                {["Instagram", "Behance", "LinkedIn"].map((social) => (
                  <motion.a
                    key={social}
                    href="#"
                    className="text-xs tracking-widest uppercase border-b pb-0.5 hover:text-[#c8a97e] transition-colors duration-300"
                    style={{ color: "#a09888", borderColor: "rgba(160,152,136,0.3)" }}
                    whileHover={{ y: -2 }}
                  >
                    {social}
                  </motion.a>
                ))}
              </li>
            </ul>
          </div>
        </div>

        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t"
          style={{ borderColor: "rgba(200,169,126,0.1)" }}
        >
          <p className="text-xs tracking-widest" style={{ color: "rgba(160,152,136,0.5)" }}>
            © {currentYear} Reysla Fisher. Todos os direitos reservados.
          </p>
          <p className="text-xs" style={{ color: "rgba(160,152,136,0.4)" }}>
            Design & Desenvolvimento com ♡
          </p>
        </div>
      </div>
    </footer>
  );
}
