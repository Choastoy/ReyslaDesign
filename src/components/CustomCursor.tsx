"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [follower, setFollower] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setTimeout(() => setFollower({ x: e.clientX, y: e.clientY }), 80);
    };

    const handleHoverIn = () => setIsHovering(true);
    const handleHoverOut = () => setIsHovering(false);

    window.addEventListener("mousemove", moveCursor);

    const interactiveEls = document.querySelectorAll("a, button, [data-cursor]");
    interactiveEls.forEach((el) => {
      el.addEventListener("mouseenter", handleHoverIn);
      el.addEventListener("mouseleave", handleHoverOut);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed pointer-events-none z-[10000] rounded-full mix-blend-difference"
        style={{
          width: isHovering ? 20 : 12,
          height: isHovering ? 20 : 12,
          backgroundColor: "#c8a97e",
          left: position.x,
          top: position.y,
          translateX: "-50%",
          translateY: "-50%",
        }}
        transition={{ type: "tween", duration: 0.1 }}
      />
      <motion.div
        className="fixed pointer-events-none z-[9999] rounded-full border border-[#c8a97e]"
        style={{
          width: isHovering ? 60 : 40,
          height: isHovering ? 60 : 40,
          left: follower.x,
          top: follower.y,
          translateX: "-50%",
          translateY: "-50%",
          opacity: 0.6,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      />
    </>
  );
}
