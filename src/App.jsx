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

import videoBg from "./assets/video.mp4";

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
          cursor: "none",
        }}
      >
        {/* VIDEO BACKGROUND */}
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            position: "fixed",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
            filter:
              "grayscale(100%) brightness(0.55) contrast(1.05)",
            transform: "scale(1.03)",
          }}
        >
          <source
            src={videoBg}
            type="video/mp4"
          />
        </video>

        {/* OVERLAY */}
        <div
          style={{
            position: "fixed",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.25), rgba(0,0,0,0.72))",
            zIndex: 1,
          }}
        />

        {/* HUGE BACKGROUND TEXT */}
        <div
          style={{
            position: "fixed",
            bottom: "-40px",
            right: "-10px",
            fontSize:
              "clamp(120px, 22vw, 340px)",
            fontWeight: "900",
            color: "rgba(255,255,255,0.04)",
            zIndex: 2,
            pointerEvents: "none",
            letterSpacing: "-20px",
            userSelect: "none",
            textTransform: "uppercase",
          }}
        >
          бетон
        </div>

        {/* LOADER */}
        <Loader loading={loading} />

        {/* CURSOR */}
        <CustomCursor />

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