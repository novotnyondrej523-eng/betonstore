import { Link } from "react-router-dom";

export default function Navbar({
  setCartOpen,
}) {
  const isMobile =
    window.innerWidth < 768;

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",

        display: "flex",
        justifyContent:
          "space-between",

        alignItems: "center",

        padding: isMobile
          ? "18px 20px"
          : "28px 40px",

        zIndex: 999,

        backdropFilter: "blur(12px)",

        background:
          "rgba(0,0,0,0.25)",

        borderBottom:
          "1px solid rgba(255,255,255,0.05)",
      }}
    >
      {/* LOGO */}
      <Link
        to="/"
        style={{
          textDecoration: "none",
        }}
      >
        <h1
          style={{
            margin: 0,

            color: "white",

            fontSize: isMobile
              ? "20px"
              : "28px",

            fontWeight: "900",

            letterSpacing: isMobile
              ? "-1px"
              : "-2px",

            textTransform:
              "uppercase",
          }}
        >
          бетон
        </h1>
      </Link>

      {/* NAV LINKS */}
      <div
        style={{
          display: "flex",

          alignItems: "center",

          gap: isMobile
            ? "18px"
            : "40px",
        }}
      >
        <NavLink
          to="/shop"
          label="SHOP"
          mobile={isMobile}
        />

        <NavLink
          to="/archive"
          label="ARCHIVE"
          mobile={isMobile}
        />

        <NavLink
          to="/contact"
          label="CONTACT"
          mobile={isMobile}
        />

        {/* CART BUTTON */}
        <button
          onClick={() =>
            setCartOpen(true)
          }
          style={{
            background: "transparent",

            border: "none",

            color: "white",

            cursor: "pointer",

            fontSize: isMobile
              ? "11px"
              : "12px",

            letterSpacing: "3px",

            padding: 0,
          }}
        >
          CART
        </button>
      </div>
    </nav>
  );
}

function NavLink({
  to,
  label,
  mobile,
}) {
  return (
    <Link
      to={to}
      style={{
        color: "white",

        textDecoration: "none",

        fontSize: mobile
          ? "11px"
          : "12px",

        letterSpacing: "3px",

        transition: "0.3s",

        opacity: 0.85,
      }}
      onMouseEnter={(e) => {
        e.target.style.opacity = 1;
      }}
      onMouseLeave={(e) => {
        e.target.style.opacity = 0.85;
      }}
    >
      {label}
    </Link>
  );
}