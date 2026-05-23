import { motion } from "framer-motion";

export default function Collections() {
  const collections = [
    {
      title: "OUTERWEAR",
      desc: "Heavy silhouettes and concrete-inspired layering.",
    },
    {
      title: "ESSENTIALS",
      desc: "Minimal street uniforms for everyday systems.",
    },
    {
      title: "ARCHIVE",
      desc: "Experimental monochrome archive pieces.",
    },
  ];

  return (
    <section
      style={{
        position: "relative",
        zIndex: 10,
        padding: "40px 60px 140px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "24px",
        }}
      >
        {collections.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              padding: "40px",
              minHeight: "320px",
            }}
          >
            <p
              style={{
                color: "#666",
                letterSpacing: "3px",
                fontSize: "11px",
                marginBottom: "24px",
              }}
            >
              DROP 2026
            </p>

            <h3
              style={{
                fontSize: "36px",
                marginBottom: "24px",
              }}
            >
              {item.title}
            </h3>

            <p
              style={{
                color: "#8b8b8b",
                lineHeight: "1.9",
              }}
            >
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}