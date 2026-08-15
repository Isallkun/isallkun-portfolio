"use client";

import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#what-we-do" },
  { label: "Projects", href: "#portfolio" },
  { label: "Experience", href: "#vision" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const logoEl = (size: number) => (
    <a href="/" style={{ textDecoration: "none" }}>
      <span style={{ color: "#06d6a0", fontSize: size, fontWeight: 700, fontFamily: "'Inconsolata', monospace" }}>
        Isallkun<span style={{ color: "#fff" }}>.dev</span>
      </span>
    </a>
  );

  const navLinks = (fontSize: number, lineHeight: string) => (
    <div style={{ display: "flex", gap: 0 }}>
      {NAV_LINKS.map((link) => (
        <a
          key={link.label}
          href={link.href}
          onClick={() => setMenuOpen(false)}
          style={{
            paddingRight: 10,
            paddingLeft: 10,
            fontFamily: "'Inconsolata', sans-serif",
            color: "#fff",
            fontSize,
            lineHeight,
            textDecoration: "none",
            transition: "color 350ms ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#06d6a0")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
        >
          {link.label}
        </a>
      ))}
    </div>
  );

  return (
    <>
      <style>{`
        .nav-desktop-links { display: flex; }
        .nav-hamburger { display: none; }
        @media (max-width: 768px) {
          .nav-desktop-links { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
      `}</style>

      {/* Absolute transparent nav (hero only) */}
      <nav
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          right: 0,
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px var(--px)",
          backgroundColor: "transparent",
        }}
      >
        {logoEl(22)}
        <div className="nav-desktop-links">{navLinks(18, "28px")}</div>

        {/* Hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen((o) => !o)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            gap: 5,
            padding: 4,
          }}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: 24,
                height: 2,
                backgroundColor: "#fff",
                borderRadius: 2,
                transition: "all 0.3s ease",
                transform: menuOpen ? (i === 0 ? "translateY(7px) rotate(45deg)" : i === 2 ? "translateY(-7px) rotate(-45deg)" : "scaleX(0)") : "none",
              }}
            />
          ))}
        </button>
      </nav>

      {/* Fixed scrolled nav */}
      <nav
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          right: 0,
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 var(--px)",
          backgroundColor: "#000",
          transform: scrolled ? "translate3d(0,0,0)" : "translate3d(0,-80px,0)",
          transition: "transform 0.4s ease",
          minHeight: 60,
        }}
      >
        {logoEl(18)}
        <div className="nav-desktop-links">{navLinks(15, "20px")}</div>

        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen((o) => !o)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            gap: 5,
            padding: 4,
          }}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: 24,
                height: 2,
                backgroundColor: "#fff",
                borderRadius: 2,
                transition: "all 0.3s ease",
                transform: menuOpen ? (i === 0 ? "translateY(7px) rotate(45deg)" : i === 2 ? "translateY(-7px) rotate(-45deg)" : "scaleX(0)") : "none",
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile dropdown menu */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "#000",
          zIndex: 999,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          transform: menuOpen ? "translate3d(0,0,0)" : "translate3d(0,-100%,0)",
          transition: "transform 0.4s ease",
        }}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            style={{
              color: "#fff",
              fontSize: 32,
              fontFamily: "'Inconsolata', sans-serif",
              textDecoration: "none",
              letterSpacing: "0.04em",
              transition: "color 350ms ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#06d6a0")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
