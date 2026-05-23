import { useState, useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import Loader from "./components/Loader";
import CustomCursor from "./components/CustomCursor";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Archive from "./pages/Archive";
import Contact from "./pages/Contact";
import Product from "./pages/Product";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes
        location={location}
        key={location.pathname}
      >
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/shop"
          element={<Shop />}
        />

        <Route
          path="/archive"
          element={<Archive />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/product/:id"
          element={<Product />}
        />

        <Route
          path="/checkout"
          element={<Checkout />}
        />

        <Route
          path="/success"
          element={<Success />}
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [cartOpen, setCartOpen] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  const isMobile =
    window.innerWidth < 768;

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2600);

    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <div
        style={{
          backgroundColor: "#050505",
          color: "white",
          minHeight: "100vh",
          fontFamily: "Arial, sans-serif",
          overflowX: "hidden",
          position: "relative",

          cursor: !isMobile
            ? "none"
            : "default",
        }}
      >
        {/* BACKGROUND */}
        <div
          style={{
            position: "fixed",
            inset: 0,
            background:
              "linear-gradient(to bottom, #0a0a0a, #050505)",
            zIndex: 0,
          }}
        />

        {/* HUGE BACKGROUND TEXT */}
        <div
          style={{
            position: "fixed",

            bottom: isMobile
              ? "-10px"
              : "-40px",

            right: isMobile
              ? "-5px"
              : "-10px",

            fontSize: isMobile
              ? "120px"
              : "clamp(120px, 22vw, 340px)",

            fontWeight: "900",

            color:
              "rgba(255,255,255,0.04)",

            zIndex: 1,

            pointerEvents: "none",

            letterSpacing: isMobile
              ? "-8px"
              : "-20px",

            userSelect: "none",

            textTransform:
              "uppercase",
          }}
        >
          бетон
        </div>

        {/* LOADER */}
        <Loader loading={loading} />

        {/* CURSOR */}
        {!isMobile && (
          <CustomCursor />
        )}

        {/* CART */}
        <Cart
          cartOpen={cartOpen}
          setCartOpen={setCartOpen}
        />

        {/* CONTENT */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
          }}
        >
          <Navbar
            setCartOpen={setCartOpen}
          />

          <AnimatedRoutes />
        </div>
      </div>
    </BrowserRouter>
  );
}