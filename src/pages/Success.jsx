import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import PageTransition from "../components/PageTransition";

export default function Success() {
  return (
    <PageTransition>
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px",
          position: "relative",
          zIndex: 10,
          textAlign: "center",
        }}
      >
        <div>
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
            БЕТОН SYSTEM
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
              delay: 0.2,
            }}
            style={{
              fontSize:
                "clamp(70px, 10vw, 160px)",
              margin: 0,
              lineHeight: "0.9",
              letterSpacing: "-6px",
              textTransform: "uppercase",
            }}
          >
            ORDER
            <br />
            CONFIRMED
          </motion.h1>

          {/* TEXT */}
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
              margin:
                "40px auto 60px",
            }}
          >
            Your order has been processed
            through the бетон system.
            Confirmation details were sent
            to your encrypted channel.
          </motion.p>

          {/* BUTTON */}
          <Link to="/">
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
                padding: "22px 50px",
                fontWeight: "700",
                letterSpacing: "3px",
                cursor: "pointer",
                fontSize: "12px",
              }}
            >
              RETURN HOME
            </motion.button>
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}