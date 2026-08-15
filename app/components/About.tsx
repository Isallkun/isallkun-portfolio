'use client';

const INFO_BOXES = [
  {
    num: '01 /',
    title: 'Background',
    content: [
      'Best graduate of the Faculty of Engineering, Universitas Yudharta Pasuruan. Dedicated Full-stack & Web3 Developer with deep roots in Backend Development, Cloud Computing, and Blockchain.',
      'Experienced building scalable web applications using Node.js, React.js, Next.js, Laravel, and MySQL — and battle-tested in decentralized applications (DApps) with real hackathon wins to prove it.',
    ],
  },
  {
    num: '02 /',
    title: 'Wins',
    content: [
      '🥇 1st Place Global — M1 Hackathon (Encode Club & Movement Network) with Predictly-Labs, a decentralized social-first prediction market. $5,000 grand prize.',
      '🏅 Top 10 Finalist (7th Place) — IMPHNEN Hackathon x Kolosal AI 2025 with SALAMAN, an AI-powered B2B escrow system.',
      '🏅 Top 6 Finalist — PinGo x BGA Indonesia DePIN Hackathon 2025 with DeParkAlert on the TON Network.',
    ],
  },
  {
    num: '03 /',
    title: 'Mission',
    content: [
      'Passionate about creating efficient, reliable, secure, and user-focused digital solutions. Bridging Web2 and Web3 — from REST APIs and cloud infra to smart contracts and on-chain systems.',
      'Certified in Google Cloud, experienced in blockchain ecosystems (Movement, TON, Ethereum), and always looking to build solutions that actually matter.',
    ],
  },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        position: 'relative',
        display: 'flex',
        padding: '75px var(--px) 100px',
        justifyContent: 'center',
        backgroundColor: '#000',
      }}
    >
      <img
        src="https://cdn.prod.website-files.com/618abe97960ba0fd418b7490/618abe97960ba01bd58b74a2_down%20arrow.svg"
        alt=""
        style={{ position: 'absolute', marginTop: -100 }}
      />

      <div className="mycontain" style={{ maxWidth: 1240, margin: '0 auto', width: '100%' }}>
        <h2 className="reveal" style={{ color: '#fff', marginBottom: 80, fontWeight: 400 }}>
          Hello.<br />
          I&apos;m what you&apos;ve<br />
          been looking for.<br />
          Who am I?<br />
          <span style={{ color: '#06d6a0' }}>I am Faishal AR.</span>
        </h2>

        <div
          className="about-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            columnGap: 20,
            rowGap: 40,
          }}
        >
          {INFO_BOXES.map((box, i) => (
            <div key={box.title} className={`reveal reveal-delay-${i + 1}`} style={{ paddingRight: 15 }}>
              <div style={{ color: '#fff', marginBottom: 9, fontSize: 16 }}>{box.num}</div>
              <h3 style={{ color: '#06d6a0', marginBottom: 25, fontWeight: 400 }}>
                {box.title}
              </h3>
              <div style={{ color: '#fff', fontSize: 18, lineHeight: '27px' }}>
                {box.content.map((para, j) => (
                  <p key={j} style={{ marginBottom: j < box.content.length - 1 ? 10 : 0 }}>{para}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
