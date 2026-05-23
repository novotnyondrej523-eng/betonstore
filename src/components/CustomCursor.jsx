import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [position, setPosition] =
    useState({
      x: 0,
      y: 0,
    });

  const [hovering, setHovering] =
    useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    const hoverOn = () =>
      setHovering(true);

    const hoverOff = () =>
      setHovering(false);

    window.addEventListener(
      "mousemove",
      moveCursor
    );

    const targets =
      document.querySelectorAll(
        "button, a"
      );

    targets.forEach((el) => {
      el.addEventListener(
        "mouseenter",
        hoverOn
      );

      el.addEventListener(
        "mouseleave",
        hoverOff
      );
    });

    return () => {
      window.removeEventListener(
        "mousemove",
        moveCursor
      );

      targets.forEach((el) => {
        el.removeEventListener(
          "mouseenter",
          hoverOn
        );

        el.removeEventListener(
          "mouseleave",
          hoverOff
        );
      });
    };
  }, []);

  return (
    <>
      {/* SOFT GLOW */}
      <motion.div
        animate={{
          x: position.x - 16,
          y: position.y - 16,
          scale: hovering ? 1.8 : 1,
          opacity: hovering ? 0.18 : 0.1,
        }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 18,
        }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "32px",
          height: "32px",
          background:
            "rgba(255,255,255,0.9)",
          borderRadius: "50%",
          filter: "blur(18px)",
          pointerEvents: "none",
          zIndex: 99998,
        }}
      />

      {/* MAIN DOT */}
      <motion.div
        animate={{
          x: position.x - 3,
          y: position.y - 3,
          scale: hovering ? 1.8 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
        }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "6px",
          height: "6px",
          background: "white",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 99999,
          mixBlendMode: "difference",
        }}
      />
    </>
  );
}