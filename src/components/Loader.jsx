import { motion, AnimatePresence } from "framer-motion";

export default function Loader({
  loading,
}) {
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: 1.2,
          }}
          style={{
            position: "fixed",
            inset: 0,
            background: "#050505",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {/* GRAIN */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.04,
              backgroundImage:
                "url('https://grainy-gradients.vercel.app/noise.svg')",
            }}
          />

          {/* CONTENT */}
          <div
            style={{
              textAlign: "center",
              position: "relative",
              zIndex: 2,
            }}
          >
            {/* LOGO */}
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
              }}
              style={{
                fontSize: "clamp(80px, 14vw, 180px)",
                margin: 0,
                letterSpacing: "-8px",
                fontWeight: "900",
                textTransform: "uppercase",
              }}
            >
              бетон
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
                delay: 0.8,
                duration: 1,
              }}
              style={{
                marginTop: "20px",
                color: "#666",
                letterSpacing: "6px",
                fontSize: "12px",
              }}
            >
              LOADING SYSTEM...
            </motion.p>

            {/* LINE */}
            <motion.div
              initial={{
                width: 0,
              }}
              animate={{
                width: "220px",
              }}
              transition={{
                delay: 0.5,
                duration: 1.6,
                ease: "easeInOut",
              }}
              style={{
                height: "1px",
                background:
                  "rgba(255,255,255,0.3)",
                margin: "30px auto 0",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}