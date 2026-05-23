import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";
import PageTransition from "../components/PageTransition";

export default function Checkout() {
  const navigate = useNavigate();

  const {
    cart,
    totalPrice,
    clearCart,
  } = useCart();

  const isMobile =
    window.innerWidth < 768;

  const completeOrder = () => {
    clearCart();
    navigate("/success");
  };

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
            БЕТОН CHECKOUT
          </p>

          <h1
            style={{
              fontSize: isMobile
                ? "64px"
                : "clamp(70px, 10vw, 140px)",

              margin: 0,

              lineHeight: "0.9",

              letterSpacing: isMobile
                ? "-4px"
                : "-6px",
            }}
          >
            CHECKOUT
          </h1>
        </motion.div>

        {/* LAYOUT */}
        <div
          style={{
            display: "grid",

            gridTemplateColumns:
              isMobile
                ? "1fr"
                : "1fr 420px",

            gap: isMobile
              ? "40px"
              : "40px",

            alignItems: "start",
          }}
        >
          {/* LEFT */}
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
              border:
                "1px solid rgba(255,255,255,0.08)",

              background:
                "rgba(0,0,0,0.35)",

              backdropFilter:
                "blur(10px)",

              padding: isMobile
                ? "24px"
                : "40px",
            }}
          >
            <h2
              style={{
                marginTop: 0,

                marginBottom: "40px",

                fontSize: isMobile
                  ? "24px"
                  : "28px",
              }}
            >
              SHIPPING DETAILS
            </h2>

            <div
              style={{
                display: "flex",

                flexDirection:
                  "column",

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

              <input
                placeholder="ADDRESS"
                style={inputStyle}
              />

              <input
                placeholder="CITY"
                style={inputStyle}
              />

              <input
                placeholder="ZIP CODE"
                style={inputStyle}
              />

              <input
                placeholder="COUNTRY"
                style={inputStyle}
              />

              <div
                style={{
                  height: "1px",

                  background:
                    "rgba(255,255,255,0.08)",

                  margin:
                    "20px 0",
                }}
              />

              <h2
                style={{
                  margin: 0,

                  marginBottom:
                    "20px",

                  fontSize: isMobile
                    ? "24px"
                    : "28px",
                }}
              >
                PAYMENT
              </h2>

              <input
                placeholder="CARD NUMBER"
                style={inputStyle}
              />

              <div
                style={{
                  display: "grid",

                  gridTemplateColumns:
                    "1fr 1fr",

                  gap: "20px",
                }}
              >
                <input
                  placeholder="MM/YY"
                  style={inputStyle}
                />

                <input
                  placeholder="CVV"
                  style={inputStyle}
                />
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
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
              delay: 0.4,
            }}
            style={{
              border:
                "1px solid rgba(255,255,255,0.08)",

              background:
                "rgba(0,0,0,0.35)",

              backdropFilter:
                "blur(10px)",

              padding: isMobile
                ? "24px"
                : "40px",

              position: isMobile
                ? "relative"
                : "sticky",

              top: isMobile
                ? "0"
                : "120px",
            }}
          >
            <h2
              style={{
                marginTop: 0,

                marginBottom: "35px",

                fontSize: isMobile
                  ? "24px"
                  : "28px",
              }}
            >
              ORDER SUMMARY
            </h2>

            {/* PRODUCTS */}
            <div
              style={{
                display: "flex",

                flexDirection:
                  "column",

                gap: "24px",

                marginBottom: "40px",
              }}
            >
              {cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",

                    justifyContent:
                      "space-between",

                    gap: "20px",
                  }}
                >
                  <div>
                    <p
                      style={{
                        margin: 0,

                        marginBottom:
                          "8px",

                        fontSize:
                          "14px",

                        letterSpacing:
                          "2px",
                      }}
                    >
                      {item.name}
                    </p>

                    <p
                      style={{
                        margin: 0,

                        color:
                          "#777",

                        fontSize:
                          "12px",
                      }}
                    >
                      QTY{" "}
                      {
                        item.quantity
                      }
                    </p>
                  </div>

                  <p
                    style={{
                      margin: 0,

                      color:
                        "#aaa",
                    }}
                  >
                    $
                    {item.price}
                  </p>
                </div>
              ))}
            </div>

            {/* TOTAL */}
            <div
              style={{
                borderTop:
                  "1px solid rgba(255,255,255,0.08)",

                paddingTop: "30px",

                marginBottom: "40px",
              }}
            >
              <div
                style={{
                  display: "flex",

                  justifyContent:
                    "space-between",

                  alignItems:
                    "center",
                }}
              >
                <p
                  style={{
                    margin: 0,

                    color: "#888",

                    letterSpacing:
                      "3px",

                    fontSize:
                      "12px",
                  }}
                >
                  TOTAL
                </p>

                <h2
                  style={{
                    margin: 0,

                    fontSize:
                      isMobile
                        ? "30px"
                        : "38px",
                  }}
                >
                  ${totalPrice}
                </h2>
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
              onClick={completeOrder}
              style={{
                width: "100%",

                background:
                  "white",

                color: "black",

                border: "none",

                padding:
                  "22px",

                fontWeight: "700",

                letterSpacing:
                  "3px",

                cursor: "pointer",

                fontSize: "12px",
              }}
            >
              COMPLETE ORDER
            </motion.button>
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

  padding: "18px",

  color: "white",

  fontSize: "14px",

  outline: "none",

  width: "100%",

  boxSizing: "border-box",
};