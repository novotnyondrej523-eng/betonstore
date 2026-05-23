import { motion } from "framer-motion";

import PageTransition from "../components/PageTransition";

const archiveItems = [
  {
    year: "2022",
    title: "CONCRETE SHADOWS",
    description:
      "Raw monochrome silhouettes inspired by abandoned brutalist structures.",
  },
  {
    year: "2023",
    title: "VOID SYSTEM",
    description:
      "Underground utility garments engineered for post-industrial environments.",
  },
  {
    year: "2024",
    title: "STATIC NOISE",
    description:
      "Heavyweight outerwear merged with dystopian urban architecture.",
  },
  {
    year: "2025",
    title: "BETON CORE",
    description:
      "Minimal brutalist essentials focused on concrete textures and sharp forms.",
  },
];

export default function Archive() {
  return (
    <PageTransition>
      <div
        style={{
          minHeight: "100vh",
          padding: "120px 60px",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* HEADER */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          style={{
            marginBottom: "100px",
          }}
        >
          <p
            style={{
              color: "#666",
              letterSpacing: "4px",
              fontSize: "12px",
              marginBottom: "20px",
            }}
          >
            БЕТОН ARCHIVE
          </p>

          <h1
            style={{
              fontSize: "120px",
              margin: 0,
              letterSpacing: "-7px",
              lineHeight: "0.9",
            }}
          >
            ARCHIVE
          </h1>

          <p
            style={{
              color: "#888",
              maxWidth: "560px",
              lineHeight: "2",
              marginTop: "30px",
            }}
          >
            A chronological collection of brutalist fashion systems,
            underground silhouettes and monochrome architectural concepts.
          </p>
        </motion.div>

        {/* ARCHIVE LIST */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "30px",
          }}
        >
          {archiveItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
              }}
              viewport={{
                once: true,
              }}
              whileHover={{
                backgroundColor: "rgba(255,255,255,0.02)",
              }}
              style={{
                border:
                  "1px solid rgba(255,255,255,0.06)",
                padding: "40px",
                transition: "0.3s",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "180px 1fr",
                  gap: "40px",
                  alignItems: "start",
                }}
              >
                {/* YEAR */}
                <p
                  style={{
                    fontSize: "18px",
                    color: "#666",
                    letterSpacing: "3px",
                    margin: 0,
                  }}
                >
                  {item.year}
                </p>

                {/* CONTENT */}
                <div>
                  <h2
                    style={{
                      fontSize: "42px",
                      margin: 0,
                      marginBottom: "20px",
                      letterSpacing: "-2px",
                    }}
                  >
                    {item.title}
                  </h2>

                  <p
                    style={{
                      color: "#888",
                      lineHeight: "2",
                      maxWidth: "700px",
                      margin: 0,
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}