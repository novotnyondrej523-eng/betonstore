import { motion } from "framer-motion";

import PageTransition from "../components/PageTransition";

export default function Contact() {
  return (
    <PageTransition>
      <div
        style={{
          minHeight: "100vh",
          padding: "120px 60px",
          position: "relative",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 520px",
            gap: "80px",
            alignItems: "center",
          }}
        >
          {/* LEFT */}
          <motion.div
            initial={{
              opacity: 0,
              x: -60,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 1,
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
              БЕТОН CONTACT
            </p>

            <h1
              style={{
                fontSize: "120px",
                lineHeight: "0.9",
                margin: 0,
                marginBottom: "40px",
                letterSpacing: "-7px",
              }}
            >
              CONTACT
            </h1>

            <p
              style={{
                color: "#888",
                maxWidth: "600px",
                lineHeight: "2",
                fontSize: "16px",
                marginBottom: "60px",
              }}
            >
              For collaborations, archive requests,
              wholesale inquiries or underground
              partnerships contact the БЕТОН system.
            </p>

            {/* INFO */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "25px",
              }}
            >
              <div>
                <p
                  style={{
                    color: "#666",
                    fontSize: "11px",
                    letterSpacing: "3px",
                    marginBottom: "10px",
                  }}
                >
                  EMAIL
                </p>

                <p
                  style={{
                    margin: 0,
                    fontSize: "18px",
                  }}
                >
                  beton@system.com
                </p>
              </div>

              <div>
                <p
                  style={{
                    color: "#666",
                    fontSize: "11px",
                    letterSpacing: "3px",
                    marginBottom: "10px",
                  }}
                >
                  INSTAGRAM
                </p>

                <p
                  style={{
                    margin: 0,
                    fontSize: "18px",
                  }}
                >
                  @beton.world
                </p>
              </div>

              <div>
                <p
                  style={{
                    color: "#666",
                    fontSize: "11px",
                    letterSpacing: "3px",
                    marginBottom: "10px",
                  }}
                >
                  LOCATION
                </p>

                <p
                  style={{
                    margin: 0,
                    fontSize: "18px",
                  }}
                >
                  PRAGUE / BERLIN
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{
              opacity: 0,
              x: 60,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 1,
            }}
            style={{
              background: "#0d0d0d",
              border:
                "1px solid rgba(255,255,255,0.06)",
              padding: "50px",
            }}
          >
            <h2
              style={{
                marginTop: 0,
                marginBottom: "40px",
                fontSize: "32px",
              }}
            >
              SEND MESSAGE
            </h2>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <input
                placeholder="FULL NAME"
                style={inputStyle}
              />

              <input
                placeholder="EMAIL"
                style={inputStyle}
              />

              <textarea
                placeholder="MESSAGE"
                rows={8}
                style={{
                  ...inputStyle,
                  resize: "none",
                }}
              />

              <motion.button
                whileHover={{
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                style={{
                  width: "100%",
                  background: "white",
                  color: "black",
                  border: "none",
                  padding: "22px",
                  fontWeight: "700",
                  letterSpacing: "2px",
                  cursor: "pointer",
                  fontSize: "12px",
                  marginTop: "10px",
                }}
              >
                SEND MESSAGE
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}

const inputStyle = {
  background: "transparent",
  border:
    "1px solid rgba(255,255,255,0.08)",
  padding: "20px",
  color: "white",
  fontSize: "14px",
  outline: "none",
};