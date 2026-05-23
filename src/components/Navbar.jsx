import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

export default function Navbar({
  setCartOpen,
}) {
  const { cart } = useCart();

  const cartCount = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 1,
      }}
      style={{
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        zIndex: 1000,
        padding: "32px 50px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* LOGO */}
        <Link
          to="/"
          style={{
            textDecoration: "none",
            color: "white",
          }}
        >
          <motion.div
            whileHover={{
              opacity: 0.7,
            }}
            style={{
              fontSize: "34px",
              fontWeight: "900",
              letterSpacing: "-2px",
              textTransform: "uppercase",
            }}
          >
            бетон
          </motion.div>
        </Link>

        {/* NAV */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "42px",
          }}
        >
          {[
            {
              name: "SHOP",
              path: "/shop",
            },
            {
              name: "ARCHIVE",
              path: "/archive",
            },
            {
              name: "CONTACT",
              path: "/contact",
            },
          ].map((item) => (
            <Link
              key={item.name}
              to={item.path}
              style={{
                textDecoration: "none",
              }}
            >
              <motion.p
                whileHover={{
                  opacity: 0.5,
                }}
                style={{
                  color: "#d0d0d0",
                  fontSize: "12px",
                  letterSpacing: "4px",
                  margin: 0,
                  cursor: "pointer",
                }}
              >
                {item.name}
              </motion.p>
            </Link>
          ))}

          {/* CART */}
          <motion.button
            whileHover={{
              opacity: 0.7,
            }}
            whileTap={{
              scale: 0.96,
            }}
            onClick={() =>
              setCartOpen(true)
            }
            style={{
              background: "transparent",
              border: "none",
              color: "white",
              fontSize: "12px",
              letterSpacing: "4px",
              cursor: "pointer",
              padding: 0,
            }}
          >
            CART ({cartCount})
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}