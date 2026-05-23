import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import PageTransition from "../components/PageTransition";
import products from "../data/products";

export default function Shop() {
  return (
    <PageTransition>
      <div
        style={{
          position: "relative",
          zIndex: 10,
          padding: "120px 60px",
          minHeight: "100vh",
        }}
      >
        {/* HEADER */}
        <motion.div
          initial={{
            opacity: 0,
            y: 60,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          style={{
            marginBottom: "80px",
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
            БЕТОН STORE
          </p>

          <h1
            style={{
              fontSize: "120px",
              margin: 0,
              letterSpacing: "-6px",
              lineHeight: "0.9",
            }}
          >
            SHOP
          </h1>

          <p
            style={{
              color: "#888",
              maxWidth: "520px",
              lineHeight: "2",
              marginTop: "30px",
              fontSize: "16px",
            }}
          >
            Brutalist monochrome essentials engineered for
            underground urban systems and post-industrial
            aesthetics.
          </p>
        </motion.div>

        {/* PRODUCTS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(420px, 1fr))",
            gap: "40px",
          }}
        >
          {products.map((product, index) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              style={{
                textDecoration: "none",
                color: "white",
              }}
            >
              <motion.div
                initial={{
                  opacity: 0,
                  y: 80,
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
                  y: -8,
                }}
                style={{
                  cursor: "pointer",
                }}
              >
                {/* IMAGE */}
                <div
                  style={{
                    height: "700px",
                    overflow: "hidden",
                    position: "relative",
                    background: "#111",
                    marginBottom: "25px",
                  }}
                >
                  <motion.img
                    whileHover={{
                      scale: 1.04,
                    }}
                    transition={{
                      duration: 0.5,
                    }}
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      filter:
                        "grayscale(100%) brightness(0.75)",
                    }}
                  />

                  {/* OVERLAY */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
                    }}
                  />
                </div>

                {/* INFO */}
                <div
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <div>
                    <h2
                      style={{
                        fontSize: "28px",
                        margin: 0,
                        marginBottom: "10px",
                        letterSpacing: "-1px",
                      }}
                    >
                      {product.name}
                    </h2>

                    <p
                      style={{
                        color: "#666",
                        fontSize: "11px",
                        letterSpacing: "3px",
                        margin: 0,
                      }}
                    >
                      FW26 SYSTEM
                    </p>
                  </div>

                  <p
                    style={{
                      fontSize: "22px",
                      color: "#d0d0d0",
                      margin: 0,
                    }}
                  >
                    {product.price}
                  </p>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}