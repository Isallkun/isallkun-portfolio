'use client';

import ContactForm from './ContactForm';

const EXPERIENCES = [
  { period: 'Feb 2026 – Now', role: 'Fullstack Developer', org: 'Diskominfo Kab. Pasuruan' },
  { period: 'Dec 2025 – Now', role: 'Blockchain Developer', org: 'erl Labs' },
  { period: 'Feb – Jul 2026', role: 'Full Stack Instructor', org: 'Coding Camp powered by DBS Foundation' },
  { period: 'Oct – Dec 2025', role: 'Backend Developer', org: 'Solafid Solutions (SuperKos)' },
  { period: 'Sep – Dec 2024', role: 'Junior Backend Developer', org: 'LLDIKTI Wilayah VII Jawa Timur' },
  { period: 'Dec 2023 – Dec 2024', role: 'Blockchain Developer', org: 'Braincore.id' },
  { period: 'Mar – Oct 2024', role: 'Project Manager', org: 'Nengndi Apps (CV. Kreasiku Techmedia)' },
  { period: 'Aug 2023 – Jan 2024', role: 'Cloud Computing Cohort', org: 'Bangkit Academy (Google, Tokopedia, Gojek, Traveloka)' },
];

export default function Community() {
  return (
    <>
      {/* Vision / Philosophy */}
      <section
        id="vision"
        style={{
          display: 'block',
          padding: '120px var(--px) 100px',
          backgroundColor: '#000',
          backgroundImage: "url('https://assets.website-files.com/618abe97960ba0fd418b7490/618abe97960ba046cd8b74bf_michele-caliani-iLAAT1E-H_8-unsplash%201.png')",
          backgroundPosition: '50% 0%',
          backgroundSize: '100%',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="mycontain" style={{ maxWidth: 1240, margin: '0 auto' }}>
          <h2 className="reveal" style={{ color: '#fff', marginBottom: 60, fontWeight: 400 }}>
            <span style={{ color: '#06d6a0' }}>Philosophy</span><br />&amp; Vision.
          </h2>
          <div className="reveal reveal-delay-1" style={{ fontSize: 24, lineHeight: '36px', color: '#fff', maxWidth: 700, marginBottom: 60 }}>
            We&apos;re at the dawning of a new era in tech. Decentralization isn&apos;t a trend — it&apos;s the infrastructure of the future.
          </div>
          <div
            className="reveal reveal-delay-2 vision-text"
            style={{ color: '#fff', width: '66.67%', columnCount: 2, columnGap: 36, marginBottom: 50 }}
          >
            <p style={{ marginBottom: 10 }}>I believe the future belongs to builders who understand both sides of the stack — the traditional web and the decentralized one. That intersection is where I live.</p>
            <p style={{ marginBottom: 10 }}>From co-engineering a DeFi prediction market that won a global hackathon, to instructing thousands of developers across Indonesia, I&apos;ve learned that impact comes from combining technical depth with a genuine desire to empower others.</p>
            <p style={{ marginBottom: 10 }}>Web3 gives power back to individuals. AI accelerates what humans can build. Cloud makes it scalable. My job is to weave all three together into products that actually work in the real world.</p>
            <p>I&apos;m not just building apps — I&apos;m building the infrastructure for a more equitable digital future. That&apos;s the mission. That&apos;s why I code.</p>
          </div>
          <a
            className="reveal reveal-delay-3"
            href="#contact"
            style={{
              display: 'inline-flex',
              padding: '16px 22px',
              gap: 16,
              border: '1px solid #fff',
              borderRadius: 11,
              backgroundColor: 'transparent',
              color: '#fff',
              letterSpacing: '2.5px',
              textDecoration: 'none',
              textTransform: 'uppercase',
              width: 240,
              transition: 'all 350ms ease',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = '#06d6a0'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = '#fff'; }}
          >
            <div>Get In Touch</div>
            <img src="https://cdn.prod.website-files.com/618abe97960ba0fd418b7490/618abe97960ba07e4f8b749d_arrow_open.svg" alt="" />
          </a>
        </div>
      </section>

      {/* Experience */}
      <section
        id="future"
        style={{
          display: 'block',
          padding: 'calc(var(--px) * 0.8) var(--px)',
          backgroundColor: '#fff',
          backgroundImage: "url('https://assets.website-files.com/618abe97960ba0fd418b7490/618abe97960ba05afa8b74b4_jean-philippe-delberghe-75xPHEQBmvA-unsplash%201.png')",
          backgroundPosition: '0px 0px',
          backgroundSize: 'cover',
        }}
      >
        <div
          className="mycontain exp-row"
          style={{ maxWidth: 1240, margin: '0 auto', display: 'flex', flexDirection: 'row', gap: 40 }}
        >
          <div className="exp-col-left" style={{ width: '33.3%', flexShrink: 0 }}>
            <h2 className="reveal" style={{ marginTop: 0, fontWeight: 400 }}>
              The<br /><span style={{ color: '#06d6a0' }}>Journey.</span>
            </h2>
          </div>
          <div className="exp-col-right" style={{ width: '66.67%' }}>
            <div className="reveal" style={{ fontSize: 24, lineHeight: '36px', maxWidth: 750, marginBottom: 60 }}>
              From Universitas Yudharta Pasuruan to winning a global hackathon — here&apos;s where I&apos;ve been.
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {EXPERIENCES.map((exp, i) => (
                <div
                  key={exp.role + exp.org}
                  className={`reveal reveal-delay-${(i % 3) + 1}`}
                  style={{
                    display: 'flex', gap: 24, alignItems: 'flex-start',
                    paddingBottom: 16, borderBottom: '1px solid rgba(0,0,0,0.08)',
                  }}
                >
                  <div className="exp-period" style={{ minWidth: 180, fontSize: 13, color: '#575756', lineHeight: '21px', flexShrink: 0 }}>
                    {exp.period}
                  </div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 16, color: '#000', marginBottom: 2 }}>{exp.role}</div>
                    <div style={{ fontSize: 14, color: '#575756' }}>{exp.org}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        style={{ padding: '75px var(--px) 100px', backgroundColor: '#000' }}
      >
        <div className="mycontain" style={{ maxWidth: 1240, margin: '0 auto' }}>
          <h2 className="reveal" style={{ color: '#fff', marginBottom: 75, fontWeight: 400 }}>
            Let&apos;s<br /><span style={{ color: '#06d6a0' }}>Connect.</span>
          </h2>
          <div className="reveal reveal-delay-1">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
