import { motion } from "framer-motion";
import { useParams } from "react-router-dom";
import { useState } from "react";

import PageTransition from "../components/PageTransition";

import { useCart } from "../context/CartContext";
import products from "../data/products";

export default function Product() {
  const { id } = useParams();

  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] =
    useState("M");

  const product = products.find(
    (item) => item.id === id
  );

  if (!product) {
    return (
      <PageTransition>
        <div
          style={{
            minHeight: "100vh",
            padding: "120px 60px",
            color: "white",
            position: "relative",
            zIndex: 10,
          }}
        >
          PRODUCT NOT FOUND
        </div>
      </PageTransition>
    );
  }

  const addProductToCart = () => {
    addToCart({
      ...product,
      size: selectedSize,
    });
  };

  return (
    <PageTransition>
      <div
        style={{
          position: "relative",
          zIndex: 10,
          minHeight: "100vh",
          padding: "120px 60px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 1fr",
            gap: "70px",
            alignItems: "center",
          }}
        >
          {/* IMAGE */}
          <motion.div
            initial={{
              opacity: 0,
              x: -80,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 1,
            }}
            style={{
              height: "850px",
              overflow: "hidden",
              background: "#111",
              position: "relative",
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
                  "linear-gradient(to top, rgba(0,0,0,0.4), transparent)",
              }}
            />
          </motion.div>

          {/* INFO */}
          <motion.div
            initial={{
              opacity: 0,
              x: 80,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 1,
            }}
          >
            {/* COLLECTION */}
            <p
              style={{
                color: "#666",
                letterSpacing: "4px",
                fontSize: "12px",
                marginBottom: "20px",
              }}
            >
              FW26 COLLECTION
            </p>

            {/* TITLE */}
            <h1
              style={{
                fontSize: "100px",
                lineHeight: "0.9",
                margin: 0,
                marginBottom: "25px",
                letterSpacing: "-6px",
                textTransform: "uppercase",
              }}
            >
              {product.name}
            </h1>

            {/* PRICE */}
            <p
              style={{
                fontSize: "32px",
                color: "#d0d0d0",
                marginBottom: "40px",
              }}
            >
              {product.price}
            </p>

            {/* DESCRIPTION */}
            <p
              style={{
                color: "#888",
                lineHeight: "2",
                maxWidth: "520px",
                marginBottom: "50px",
                fontSize: "15px",
              }}
            >
              {product.description}
            </p>

            {/* SIZE LABEL */}
            <p
              style={{
                marginBottom: "20px",
                color: "#666",
                letterSpacing: "3px",
                fontSize: "12px",
              }}
            >
              SELECT SIZE
            </p>

            {/* SIZES */}
            <div
              style={{
                display: "flex",
                gap: "14px",
                marginBottom: "60px",
              }}
            >
              {["S", "M", "L", "XL"].map(
                (size) => (
                  <motion.button
                    whileHover={{
                      borderColor: "white",
                    }}
                    key={size}
                    onClick={() =>
                      setSelectedSize(size)
                    }
                    style={{
                      width: "62px",
                      height: "62px",
                      background:
                        selectedSize === size
                          ? "white"
                          : "transparent",
                      border:
                        selectedSize === size
                          ? "1px solid white"
                          : "1px solid rgba(255,255,255,0.15)",
                      color:
                        selectedSize === size
                          ? "black"
                          : "white",
                      cursor: "pointer",
                      fontSize: "14px",
                      transition: "0.3s",
                    }}
                  >
                    {size}
                  </motion.button>
                )
              )}
            </div>

            {/* BUTTON */}
            <motion.button
              whileHover={{
                scale: 1.03,
                backgroundColor: "#dcdcdc",
              }}
              whileTap={{
                scale: 0.98,
              }}
              onClick={addProductToCart}
              style={{
                background: "white",
                color: "black",
                border: "none",
                padding: "22px 55px",
                fontWeight: "700",
                letterSpacing: "3px",
                cursor: "pointer",
                fontSize: "12px",
              }}
            >
              ADD TO CART
            </motion.button>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}