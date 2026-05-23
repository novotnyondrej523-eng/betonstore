import { useParams } from "react-router-dom";
import { motion } from "framer-motion";

import products from "../data/products";
import { useCart } from "../context/CartContext";

import PageTransition from "../components/PageTransition";

export default function Product() {
  const { id } = useParams();

  const { addToCart } = useCart();

  const isMobile =
    window.innerWidth < 768;

  const product = products.find(
    (p) => p.id === Number(id)
  );

  if (!product) {
    return (
      <div
        style={{
          color: "white",
          padding: "140px 40px",
        }}
      >
        Product not found.
      </div>
    );
  }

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
        {/* LAYOUT */}
        <div
          style={{
            display: "grid",

            gridTemplateColumns:
              isMobile
                ? "1fr"
                : "1fr 1fr",

            gap: isMobile
              ? "50px"
              : "80px",

            alignItems: "start",
          }}
        >
          {/* IMAGE */}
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
          >
            <div
              style={{
                overflow: "hidden",
                background: "#111",
              }}
            >
              <motion.img
                whileHover={{
                  scale: 1.03,
                }}
                transition={{
                  duration: 0.6,
                }}
                src={product.image}
                alt={product.name}
                style={{
                  width: "100%",

                  height: isMobile
                    ? "520px"
                    : "880px",

                  objectFit: "cover",

                  display: "block",

                  filter:
                    "grayscale(100%) contrast(1.05)",
                }}
              />
            </div>
          </motion.div>

          {/* INFO */}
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
              delay: 0.2,
            }}
            style={{
              position: isMobile
                ? "relative"
                : "sticky",

              top: isMobile
                ? "0"
                : "120px",
            }}
          >
            {/* CATEGORY */}
            <p
              style={{
                color: "#666",

                fontSize: "12px",

                letterSpacing: "4px",

                marginBottom: "24px",
              }}
            >
              {product.category}
            </p>

            {/* NAME */}
            <h1
              style={{
                fontSize: isMobile
                  ? "52px"
                  : "clamp(70px, 8vw, 120px)",

                lineHeight: "0.9",

                margin: 0,

                marginBottom: "30px",

                letterSpacing: isMobile
                  ? "-3px"
                  : "-6px",

                textTransform:
                  "uppercase",
              }}
            >
              {product.name}
            </h1>

            {/* PRICE */}
            <h2
              style={{
                margin: 0,

                marginBottom: "40px",

                color: "#aaa",

                fontSize: isMobile
                  ? "28px"
                  : "36px",

                fontWeight: "400",
              }}
            >
              ${product.price}
            </h2>

            {/* DESCRIPTION */}
            <p
              style={{
                color: "#888",

                lineHeight: "2",

                fontSize: isMobile
                  ? "14px"
                  : "15px",

                maxWidth: "520px",

                marginBottom: "50px",
              }}
            >
              {product.description}
            </p>

            {/* SIZES */}
            <div
              style={{
                marginBottom: "50px",
              }}
            >
              <p
                style={{
                  color: "#666",

                  fontSize: "11px",

                  letterSpacing: "3px",

                  marginBottom: "18px",
                }}
              >
                SELECT SIZE
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                {product.sizes.map(
                  (size) => (
                    <button
                      key={size}
                      style={{
                        background:
                          "transparent",

                        border:
                          "1px solid rgba(255,255,255,0.12)",

                        color: "white",

                        padding:
                          "14px 20px",

                        cursor:
                          "pointer",

                        letterSpacing:
                          "2px",

                        fontSize:
                          "11px",
                      }}
                    >
                      {size}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* BUTTON */}
            <motion.button
              whileHover={{
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.98,
              }}
              onClick={() =>
                addToCart(product)
              }
              style={{
                width: isMobile
                  ? "100%"
                  : "420px",

                background: "white",

                color: "black",

                border: "none",

                padding: "24px",

                fontWeight: "700",

                letterSpacing: "3px",

                cursor: "pointer",

                fontSize: "12px",

                marginBottom: "60px",
              }}
            >
              ADD TO CART
            </motion.button>

            {/* EXTRA INFO */}
            <div
              style={{
                borderTop:
                  "1px solid rgba(255,255,255,0.08)",

                paddingTop: "40px",

                display: "flex",

                flexDirection: "column",

                gap: "24px",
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
                  SHIPPING
                </p>

                <p
                  style={{
                    color: "#888",

                    lineHeight: "1.8",

                    margin: 0,
                  }}
                >
                  Worldwide delivery
                  available through the
                  бетон distribution
                  network.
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
                  MATERIAL
                </p>

                <p
                  style={{
                    color: "#888",

                    lineHeight: "1.8",

                    margin: 0,
                  }}
                >
                  Heavyweight technical
                  cotton blend with
                  brutalist-inspired
                  construction.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}