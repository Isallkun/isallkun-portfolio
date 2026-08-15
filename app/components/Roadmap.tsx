'use client';

const SKILLS = [
  {
    icon: 'https://cdn.prod.website-files.com/618abe97960ba0fd418b7490/618abe97960ba01b388b74a9_icon-shape1.svg',
    title: 'Fullstack Web Development',
    items: ['React.js, Next.js 16 (App Router)', 'Node.js / Express REST APIs', 'Laravel & PHP', 'TypeScript, JavaScript', 'MySQL, PostgreSQL (Prisma ORM)'],
    grey: false,
  },
  {
    icon: 'https://cdn.prod.website-files.com/618abe97960ba0fd418b7490/618abe97960ba0375c8b74a3_icon_shape2.svg',
    title: 'Web3 & Blockchain',
    items: ['Smart Contracts — Move Language & Solidity', 'DApp development (Movement, TON, Ethereum)', 'DeFi protocol integration', 'IPFS / Pinata for decentralized storage', 'Multi-wallet auth (Nightly, Petra, Martian)'],
    grey: true,
  },
  {
    icon: 'https://cdn.prod.website-files.com/618abe97960ba0fd418b7490/618abe97960ba098ac8b74a4_icon_shape3.svg',
    title: 'Cloud & DevOps',
    items: ['Google Cloud Platform (GCP)', 'AWS deployment', 'Associate Cloud Engineer certified', 'CI/CD & containerization basics', 'Database optimization & scaling'],
    grey: false,
  },
  {
    icon: 'https://cdn.prod.website-files.com/618abe97960ba0fd418b7490/618abe97960ba05e038b74a5_icon_shape4.svg',
    title: 'AI Integration',
    items: ['AI-assisted development workflows', 'LLM API integration into web apps', 'Prompt engineering for feature acceleration', 'AI-powered B2B & escrow systems'],
    grey: true,
  },
  {
    icon: 'https://cdn.prod.website-files.com/618abe97960ba0fd418b7490/618abe97960ba05e6e8b74a7_icon_shape5.svg',
    title: 'Leadership & Teaching',
    items: ['Full Stack Instructor — DBS Foundation Coding Camp 2026', 'Google Arcade Facilitator 2024 (147 participants, top 4)', 'Technical lead & project manager (NENGNDI, LLDIKTI)', 'Bangkit Academy Cloud Computing cohort'],
    grey: false,
  },
  {
    icon: 'https://cdn.prod.website-files.com/618abe97960ba0fd418b7490/618abe97960ba05a4f8b74a8_icon_shape6.svg',
    title: 'Backend Engineering',
    items: ['RESTful API design & optimization', 'Database schema architecture', 'On-chain event indexers', 'Government & enterprise platform delivery', 'Agile team collaboration & code review'],
    grey: true,
  },
];

export default function Roadmap() {
  return (
    <section
      id="what-we-do"
      style={{ position: 'relative', padding: '80px var(--px) 135px', backgroundColor: '#e7e7e7' }}
    >
      <div style={{ position: 'absolute', top: 0, right: 0, maxWidth: '15%', display: 'flex' }}>
        <img src="https://cdn.prod.website-files.com/618abe97960ba0fd418b7490/618abe97960ba03e118b74be_arrow-large.svg" alt="" />
      </div>

      <div className="mycontain" style={{ maxWidth: 1240, margin: '0 auto' }}>
        <h2 className="reveal" style={{ marginBottom: 40, fontWeight: 400, color: '#000' }}>
          What I<br /><span style={{ color: '#06d6a0' }}>Bring to the Table.</span>
        </h2>
        <p className="reveal reveal-delay-1" style={{ fontSize: 18, lineHeight: '27px', maxWidth: 720, marginBottom: 75, color: '#575756' }}>
          From decentralized prediction markets to government platforms — I build end-to-end digital systems
          that are scalable, secure, and production-grade. Here&apos;s the full stack of what I do.
        </p>

        <div
          className="roadmap-grid"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', columnGap: 19, rowGap: 21 }}
        >
          {SKILLS.map((svc, i) => (
            <div
              key={svc.title}
              className={`reveal reveal-delay-${(i % 3) + 1}`}
              style={{
                padding: '30px 20px',
                borderRadius: 11,
                backgroundColor: svc.grey ? 'rgba(255,255,255,0.6)' : '#fff',
              }}
            >
              <img src={svc.icon} alt="" style={{ marginBottom: 12 }} />
              <h4 style={{ color: '#575756', marginBottom: 12, fontWeight: 500 }}>{svc.title}</h4>
              <div>
                {svc.items.map((item) => (
                  <div key={item} style={{ display: 'flex', alignItems: 'flex-start', paddingBottom: 3, color: '#575756' }}>
                    <div style={{ width: 5, height: 5, marginTop: 8, marginRight: 10, flexShrink: 0, borderRadius: 20, backgroundColor: '#575756' }} />
                    <div style={{ fontSize: 14, lineHeight: '21px' }}>{item}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
