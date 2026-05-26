"use client";
import { motion } from "framer-motion";

const items = [
  "Design Gráfico",
  "UI/UX Design",
  "Branding",
  "Identidade Visual",
  "Motion Design",
  "Packaging",
  "Editorial",
  "Ilustração",
];

export default function MarqueeBar() {
  const repeated = [...items, ...items, ...items];

  return (
    <div
      className="relative py-6 overflow-hidden border-y"
      style={{
        borderColor: "rgba(200,169,126,0.15)",
        backgroundColor: "#0f0f1a",
      }}
    >
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-33.33%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center gap-12">
            <span
              className="text-xs tracking-[0.4em] uppercase"
              style={{ color: "#a09888" }}
            >
              {item}
            </span>
            <span style={{ color: "rgba(200,169,126,0.4)" }}>✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
