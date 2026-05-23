import { motion } from "framer-motion";

export default function Featured() {
  return (
    <section
      style={{
        position: "relative",
        zIndex: 10,
        padding: "40px 60px 180px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "50px",
          alignItems: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          style={{
            height: "760px",
            overflow: "hidden",
            background: "#111",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1974&auto=format&fit=crop"
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "grayscale(100%) brightness(0.7)",
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <p
            style={{
              color: "#666",
              letterSpacing: "4px",
              fontSize: "12px",
              marginBottom: "20px",
            }}
          >
            FEATURED DROP
          </p>

          <h2
            style={{
              fontSize: "90px",
              lineHeight: "0.95",
              margin: 0,
            }}
          >
            VOID-01
          </h2>

          <p
            style={{
              color: "#8a8a8a",
              lineHeight: "2",
              fontSize: "17px",
              marginTop: "30px",
            }}
          >
            Oversized monochrome outerwear system inspired by underground
            architecture and brutalist geometry.
          </p>
        </motion.div>
      </div>
    </section>
  );
}