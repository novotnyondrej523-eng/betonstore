import { motion } from "framer-motion";

export default function PageTransition({
  children,
}) {
  return (
    <>
      {/* PAGE */}
      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: -40,
        }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
      >
        {children}
      </motion.div>

      {/* OVERLAY */}
      <motion.div
        initial={{
          scaleY: 1,
        }}
        animate={{
          scaleY: 0,
        }}
        exit={{
          scaleY: 1,
        }}
        transition={{
          duration: 1,
          ease: [0.77, 0, 0.175, 1],
        }}
        style={{
          position: "fixed",
          inset: 0,
          background: "#050505",
          transformOrigin: "top",
          zIndex: 9999,
          pointerEvents: "none",
        }}
      />
    </>
  );
}