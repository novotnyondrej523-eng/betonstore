import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import PageTransition from "../components/PageTransition";

export default function Home() {
  const isMobile =
    window.innerWidth < 768;

  return (
    <PageTransition>
      <section
        style={{
          minHeight: "100vh",

          display: "flex",

          flexDirection: "column",

          justifyContent: "center",

          padding: isMobile
            ? "120px 20px"
            : "140px 60px",

          position: "relative",

          zIndex: 10,
        }}
      >
        {/* SMALL TEXT */}
        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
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

        {/* HERO TITLE */}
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
            delay: 0.2,
          }}
          style={{
            fontSize: isMobile
              ? "72px"
              : "clamp(90px, 12vw, 220px)",

            lineHeight: "0.9",

            margin: 0,

            letterSpacing: isMobile
              ? "-4px"
              : "-10px",

            textTransform:
              "uppercase",

            maxWidth: "1200px",
          }}
        >
          бетон
          <br />
          SYSTEM
        </motion.h1>

        {/* DESCRIPTION */}
        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 1,
            delay: 0.5,
          }}
          style={{
            color: "#888",

            maxWidth: "520px",

            lineHeight: "2",

            marginTop: "40px",

            fontSize: isMobile
              ? "14px"
              : "15px",
          }}
        >
          Experimental streetwear
          inspired by brutalist
          architecture, underground
          systems and monochrome
          futurism.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 0.7,
          }}
          style={{
            display: "flex",

            flexDirection: isMobile
              ? "column"
              : "row",

            gap: "20px",

            marginTop: "50px",

            width: isMobile
              ? "100%"
              : "auto",
          }}
        >
          {/* SHOP BUTTON */}
          <Link to="/shop">
            <motion.button
              whileHover={{
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.97,
              }}
              style={{
                background: "white",

                color: "black",

                border: "none",

                padding: isMobile
                  ? "20px"
                  : "22px 42px",

                width: isMobile
                  ? "100%"
                  : "auto",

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
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.97,
              }}
              style={{
                background:
                  "transparent",

                color: "white",

                border:
                  "1px solid rgba(255,255,255,0.12)",

                padding: isMobile
                  ? "20px"
                  : "22px 42px",

                width: isMobile
                  ? "100%"
                  : "auto",

                fontWeight: "700",

                letterSpacing: "3px",

                cursor: "pointer",

                fontSize: "12px",
              }}
            >
              VIEW ARCHIVE
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </PageTransition>
  );
}