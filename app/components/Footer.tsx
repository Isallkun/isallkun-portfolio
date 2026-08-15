"use client";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#what-we-do" },
  { label: "Projects", href: "#portfolio" },
  { label: "Experience", href: "#vision" },
  { label: "Contact", href: "#contact" },
];

const LINKS = [
  { label: "isallkun.my.id", href: "https://isallkun.my.id" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/isallkun" },
  { label: "GitHub", href: "https://github.com/isallkun" },
];

export default function Footer() {
  return (
    <footer style={{ padding: "calc(var(--px) * 0.8) var(--px)", backgroundColor: "#fff" }}>
      <div className="mycontain" style={{ maxWidth: 1240, margin: "0 auto" }}>
        <div className="footer-top reveal" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 32 }}>
          <div>
            <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "'Inconsolata', monospace", color: "#000" }}>
              Isallkun<span style={{ color: "#06d6a0" }}>.dev</span>
            </div>
            <div style={{ marginTop: 8, fontSize: 14, color: "#575756" }}>Faishal AR</div>
            <div style={{ marginTop: 4, fontSize: 14, color: "#575756" }}>isallkuntestnet@gmail.com</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{ color: "#000", textDecoration: "none", fontSize: 16, lineHeight: "24px", marginBottom: 4, transition: "color 350ms ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#06d6a0")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#000")}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div style={{ height: 1, marginTop: 60, marginBottom: 32, backgroundColor: "#000" }} />

        <div className="footer-bottom reveal reveal-delay-1" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                style={{ color: "#000", textDecoration: "none", fontSize: 13, lineHeight: "20px", transition: "color 350ms ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#06d6a0")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#000")}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div style={{ fontSize: 12, color: "#575756", textAlign: "right" }}>
            © 2025 Faishal AR. All Rights Reserved.
            <br />
            Pasuruan, East Java, Indonesia
          </div>
        </div>
      </div>
    </footer>
  );
}
