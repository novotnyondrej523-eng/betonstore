import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import products from "../data/products";
import PageTransition from "../components/PageTransition";

export default function Shop() {
  const isMobile =
    window.innerWidth < 768;

  return (
    <PageTransition>
      <div
        style={{
          minHeight: "100vh",

          padding: isMobile
            ? "120px 20px 60px"
            : "140px 60px 80px",

          position: "relative",

          zIndex: 10,
        }}
      >
        {/* HEADER */}
        <motion.div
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
          }}
          style={{
            marginBottom: isMobile
              ? "50px"
              : "80px",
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
            БЕТОН COLLECTION
          </p>

          <h1
            style={{
              fontSize: isMobile
                ? "72px"
                : "clamp(80px, 10vw, 160px)",

              margin: 0,

              lineHeight: "0.9",

              letterSpacing: isMobile
                ? "-4px"
                : "-6px",

              textTransform:
                "uppercase",
            }}
          >
            SHOP
          </h1>
        </motion.div>

        {/* PRODUCTS GRID */}
        <div
          style={{
            display: "grid",

            gridTemplateColumns:
              isMobile
                ? "1fr"
                : "repeat(3, 1fr)",

            gap: isMobile
              ? "30px"
              : "40px",
          }}
        >
          {products.map(
            (product, index) => (
              <motion.div
                key={product.id}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.8,
                  delay:
                    index * 0.1,
                }}
              >
                <Link
                  to={`/product/${product.id}`}
                  style={{
                    textDecoration:
                      "none",

                    color: "white",
                  }}
                >
                  {/* IMAGE */}
                  <div
                    style={{
                      overflow:
                        "hidden",

                      marginBottom:
                        "24px",

                      background:
                        "#111",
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

                        height: isMobile
                          ? "480px"
                          : "620px",

                        objectFit:
                          "cover",

                        display:
                          "block",

                        filter:
                          "grayscale(100%) contrast(1.05)",
                      }}
                    />
                  </div>

                  {/* INFO */}
                  <div>
                    <p
                      style={{
                        color:
                          "#666",

                        fontSize:
                          "11px",

                        letterSpacing:
                          "3px",

                        marginBottom:
                          "14px",
                      }}
                    >
                      {
                        product.category
                      }
                    </p>

                    <h2
                      style={{
                        margin: 0,

                        marginBottom:
                          "12px",

                        fontSize:
                          isMobile
                            ? "22px"
                            : "26px",

                        letterSpacing:
                          "-1px",

                        textTransform:
                          "uppercase",
                      }}
                    >
                      {
                        product.name
                      }
                    </h2>

                    <p
                      style={{
                        margin: 0,

                        color:
                          "#aaa",

                        fontSize:
                          "14px",
                      }}
                    >
                      $
                      {
                        product.price
                      }
                    </p>
                  </div>
                </Link>
              </motion.div>
            )
          )}
        </div>
      </div>
    </PageTransition>
  );
}