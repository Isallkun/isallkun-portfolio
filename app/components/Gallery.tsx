"use client";

const PROJECTS = [
  {
    name: "Predictly Labs",
    desc: "Decentralized social-first prediction market on Movement Network. 1st Place M1 Hackathon — $5,000 grand prize.",
    tags: ["Move Language", "Next.js 16", "Node.js", "Prisma", "IPFS"],
    award: "🥇 1st Place Global",
    url: "https://predictly-movement.vercel.app",
  },
  {
    name: "SALAMAN",
    desc: "AI-powered B2B escrow system. Top 10 Finalist (7th Place) at IMPHNEN Hackathon x Kolosal AI 2025.",
    tags: ["AI Integration", "Escrow", "B2B", "Blockchain"],
    award: "🏅 Top 10 Finalist",
    url: "https://github.com/Isallkun/salaman-apps",
  },
  {
    name: "DeParkAlert",
    desc: "Decentralized parking data sharing platform on the TON Network. Top 6 Finalist DePIN Hackathon.",
    tags: ["TON Network", "DePIN", "Web3", "Smart Contract"],
    award: "🏅 Top 6 Finalist",
    url: "https://github.com/Isallkun/DeParkAlert",
  },
  {
    name: "NFT Thesis",
    desc: "Developed a full-stack Web3 application for managing, minting, and interacting with NFTs on the Solana blockchain as my undergraduate thesis in Informatics Engineering.",
    tags: ["Node.js", "Solana", "NFT", "Metaplex"],
    award: null,
    url: "https://github.com/Isallkun/NFT-Thesis",
  },
  {
    name: "NENGNDI",
    desc: "Village tourism booking platform for Pasuruan. Secured P2MW Dikti national funding 2024.",
    tags: ["Laravel", "MySQL", "Fullstack", "Tourism"],
    award: "💰 P2MW Funded",
    url: "https://github.com/Isallkun/NengndiWeb2.0",
  },
  {
    name: "SaveMoney",
    desc: "Finance consolidation & management app. Bangkit Academy Capstone Project 2023.",
    tags: ["GCP", "React", "Cloud", "FinTech"],
    award: "☁️ Bangkit Capstone",
    url: "https://github.com/SaveMoneyCapstone",
  },
];

export default function Gallery() {
  return (
    <section
      id="portfolio"
      style={{
        display: "block",
        padding: "65px var(--px) 75px",
        backgroundColor: "#fff",
      }}
    >
      <div className="mycontain" style={{ maxWidth: 1240, margin: "0 auto" }}>
        <h2 className="reveal" style={{ color: "#575756", marginBottom: 50, fontWeight: 400 }}>
          Projects
        </h2>

        <div
          className="portfolio-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            columnGap: 20,
            rowGap: 20,
          }}
        >
          {PROJECTS.map((proj, i) => (
            <a
              key={proj.name}
              href={proj.url}
              target={proj.url !== "#" ? "_blank" : undefined}
              rel="noreferrer"
              className={`reveal reveal-delay-${(i % 3) + 1}`}
              style={{
                display: "block",
                padding: "28px 24px",
                borderRadius: 11,
                border: "1px solid #e7e7e7",
                backgroundColor: "#fff",
                textDecoration: "none",
                transition: "border-color 350ms ease, box-shadow 350ms ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "#06d6a0";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 20px rgba(6,214,160,0.15)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "#e7e7e7";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
              }}
            >
              {proj.award && (
                <div
                  style={{
                    display: "inline-block",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#06d6a0",
                    backgroundColor: "rgba(6,214,160,0.08)",
                    border: "1px solid rgba(6,214,160,0.3)",
                    borderRadius: 6,
                    padding: "3px 10px",
                    marginBottom: 14,
                  }}
                >
                  {proj.award}
                </div>
              )}
              <h4 style={{ color: "#000", fontWeight: 500, marginBottom: 10 }}>{proj.name}</h4>
              <p style={{ color: "#575756", fontSize: 14, lineHeight: "21px", marginBottom: 16 }}>{proj.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {proj.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: 12,
                      color: "#575756",
                      backgroundColor: "#e7e7e7",
                      borderRadius: 4,
                      padding: "2px 8px",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
