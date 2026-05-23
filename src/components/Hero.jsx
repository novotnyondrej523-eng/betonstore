import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      style={{
        position: "relative",
        zIndex: 10,
        minHeight: "92vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 80px",
      }}
    >
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        style={{
          color: "#666",
          letterSpacing: "8px",
          fontSize: "12px",
          marginBottom: "24px",
        }}
      >
        URBAN UNIFORM SYSTEM
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        style={{
          fontSize: "180px",
          lineHeight: "0.88",
          margin: 0,
          fontWeight: "900",
          letterSpacing: "-10px",
        }}
      >
        БЕТОН
      </motion.h1>

      <div
        style={{
          width: "120px",
          height: "2px",
          background: "#444",
          margin: "36px 0",
        }}
      />

      <p
        style={{
          maxWidth: "560px",
          color: "#8b8b8b",
          fontSize: "18px",
          lineHeight: "1.9",
        }}
      >
        Monochrome silhouettes inspired by brutalist architecture,
        underground movement and cold urban systems.
      </p>
    </motion.section>
  );
}