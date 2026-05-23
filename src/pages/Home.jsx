import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import PageTransition from "../components/PageTransition";

export default function Home() {
  return (
    <PageTransition>
      <div
        style={{
          minHeight: "100vh",
          position: "relative",
          zIndex: 10,
          padding: "0 60px",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* HERO CONTENT */}
        <div
          style={{
            maxWidth: "900px",
          }}
        >
          {/* SMALL TEXT */}
          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.2,
            }}
            style={{
              color: "#666",
              letterSpacing: "5px",
              fontSize: "12px",
              marginBottom: "30px",
            }}
          >
            BRUTALIST FASHION SYSTEM
          </motion.p>

          {/* TITLE */}
          <motion.h1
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
              delay: 0.4,
            }}
            style={{
              fontSize: "150px",
              lineHeight: "0.9",
              margin: 0,
              letterSpacing: "-8px",
              fontWeight: "900",
              textTransform: "uppercase",
            }}
          >
            бетон
          </motion.h1>

          {/* SUBTEXT */}
          <motion.p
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
              delay: 0.6,
            }}
            style={{
              maxWidth: "600px",
              marginTop: "40px",
              color: "#888",
              fontSize: "18px",
              lineHeight: "2",
            }}
          >
            Monochrome underground garments inspired by brutalist
            structures, concrete architecture and post-industrial systems.
          </motion.p>

          {/* BUTTONS */}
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
              delay: 0.8,
            }}
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "50px",
            }}
          >
            {/* SHOP BUTTON */}
            <Link to="/shop">
              <motion.button
                whileHover={{
                  scale: 1.04,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                style={{
                  background: "white",
                  color: "black",
                  border: "none",
                  padding: "22px 50px",
                  fontWeight: "700",
                  letterSpacing: "3px",
                  cursor: "pointer",
                  fontSize: "12px",
                }}
              >
                ENTER STORE
              </motion.button>
            </Link>

            {/* ARCHIVE BUTTON */}
            <Link to="/archive">
              <motion.button
                whileHover={{
                  borderColor: "white",
                }}
                style={{
                  background: "transparent",
                  color: "white",
                  border:
                    "1px solid rgba(255,255,255,0.15)",
                  padding: "22px 50px",
                  fontWeight: "700",
                  letterSpacing: "3px",
                  cursor: "pointer",
                  fontSize: "12px",
                }}
              >
                ARCHIVE
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}