import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

export default function Cart({ cartOpen, setCartOpen }) {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const subtotal = cart.reduce((total, item) => {
    return (
      total +
      parseInt(item.price.replace("$", "")) *
        item.quantity
    );
  }, 0);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* OVERLAY */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.6)",
              zIndex: 98,
              backdropFilter: "blur(8px)",
            }}
          />

          {/* SIDEBAR */}
          <motion.div
            initial={{ x: 500 }}
            animate={{ x: 0 }}
            exit={{ x: 500 }}
            transition={{ duration: 0.5 }}
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              width: "500px",
              height: "100vh",
              background: "#0a0a0a",
              borderLeft:
                "1px solid rgba(255,255,255,0.08)",
              zIndex: 99,
              padding: "40px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* HEADER */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "50px",
              }}
            >
              <h2
                style={{
                  fontSize: "32px",
                  margin: 0,
                  letterSpacing: "-2px",
                }}
              >
                CART
              </h2>

              <button
                onClick={() => setCartOpen(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#777",
                  fontSize: "28px",
                  cursor: "pointer",
                }}
              >
                ×
              </button>
            </div>

            {/* EMPTY */}
            {cart.length === 0 && (
              <p
                style={{
                  color: "#666",
                  letterSpacing: "2px",
                }}
              >
                YOUR CART IS EMPTY
              </p>
            )}

            {/* ITEMS */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
              }}
            >
              {cart.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    gap: "20px",
                    marginBottom: "30px",
                    paddingBottom: "30px",
                    borderBottom:
                      "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  {/* IMAGE */}
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "100px",
                      height: "130px",
                      objectFit: "cover",
                      filter: "grayscale(100%)",
                    }}
                  />

                  {/* INFO */}
                  <div
                    style={{
                      flex: 1,
                    }}
                  >
                    <h3
                      style={{
                        margin: 0,
                        marginBottom: "10px",
                        fontSize: "18px",
                      }}
                    >
                      {item.name}
                    </h3>

                    <p
                      style={{
                        color: "#777",
                        marginBottom: "8px",
                        fontSize: "12px",
                        letterSpacing: "2px",
                      }}
                    >
                      SIZE {item.size}
                    </p>

                    <p
                      style={{
                        color: "#aaa",
                        marginBottom: "20px",
                      }}
                    >
                      {item.price}
                    </p>

                    {/* QUANTITY */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        marginBottom: "20px",
                      }}
                    >
                      <button
                        onClick={() =>
                          decreaseQuantity(index)
                        }
                        style={{
                          width: "30px",
                          height: "30px",
                          background: "transparent",
                          border:
                            "1px solid rgba(255,255,255,0.1)",
                          color: "white",
                          cursor: "pointer",
                        }}
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          increaseQuantity(index)
                        }
                        style={{
                          width: "30px",
                          height: "30px",
                          background: "transparent",
                          border:
                            "1px solid rgba(255,255,255,0.1)",
                          color: "white",
                          cursor: "pointer",
                        }}
                      >
                        +
                      </button>
                    </div>

                    {/* REMOVE */}
                    <button
                      onClick={() =>
                        removeFromCart(index)
                      }
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "#666",
                        cursor: "pointer",
                        letterSpacing: "2px",
                        fontSize: "11px",
                        padding: 0,
                      }}
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* FOOTER */}
            <div
              style={{
                borderTop:
                  "1px solid rgba(255,255,255,0.08)",
                paddingTop: "30px",
              }}
            >
              {/* SUBTOTAL */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "25px",
                  fontSize: "14px",
                  letterSpacing: "2px",
                }}
              >
                <span style={{ color: "#777" }}>
                  SUBTOTAL
                </span>

                <span>${subtotal}</span>
              </div>

              {/* CHECKOUT */}
              <Link to="/checkout">
                <button
                  onClick={() =>
                    setCartOpen(false)
                  }
                  style={{
                    width: "100%",
                    background: "white",
                    color: "black",
                    border: "none",
                    padding: "20px",
                    fontWeight: "700",
                    letterSpacing: "2px",
                    cursor: "pointer",
                    fontSize: "12px",
                  }}
                >
                  CHECKOUT
                </button>
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}