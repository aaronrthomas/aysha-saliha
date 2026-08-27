import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/config';
import Footer from '../components/layout/Footer';

const skills = [
  { area: 'UI/UX Design', items: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'Design Systems', 'Interaction Design'] },
  { area: 'Graphic Design', items: ['Brand Identity', 'Typography', 'Print Design', 'Art Direction', 'Editorial Layout', 'Packaging'] },
  { area: 'Tools & Tech', items: ['Figma', 'Adobe Illustrator', 'Photoshop', 'InDesign', 'Webflow', 'Framer'] },
];

const timeline = [
  { year: '2022–Now', role: 'Senior Designer', place: 'Freelance / Studio Work' },
  { year: '2020–2022', role: 'UI/UX Designer', place: 'Digital Agency' },
  { year: '2018–2020', role: 'Graphic Designer', place: 'Creative Studio' },
];

const wiv = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const About: React.FC = () => {
  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section
        style={{
          paddingTop: 'calc(var(--nav-h) + 4rem)',
          paddingBottom: 'clamp(4rem, 8vh, 7rem)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div
          className="wrap"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}
          id="about-hero"
        >
          <div>
            <motion.p className="section-label" {...wiv(0.05)} style={{ marginBottom: '0.75rem' }}>
              About
            </motion.p>
            <motion.h1
              {...wiv(0.12)}
              style={{
                fontSize: 'clamp(2.2rem, 5.5vw, 4rem)',
                fontWeight: 800, lineHeight: 1.05, letterSpacing: '-.03em',
                color: 'var(--ink)', marginBottom: '1.75rem',
              }}
            >
              Turning ideas into{' '}
              <span style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontWeight: 600, color: 'var(--accent)', letterSpacing: '-.01em' }}>
                visual reality.
              </span>
            </motion.h1>
            <motion.div {...wiv(0.2)}>
              <p style={{ fontSize: 16, color: 'var(--stone)', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                {siteConfig.bio}
              </p>
              <p style={{ fontSize: 16, color: 'var(--stone)', lineHeight: 1.8, marginBottom: '2.5rem' }}>
                My process starts with listening — understanding what a brand or product truly needs — then translating that into visual language that's both distinctive and purposeful. Every pixel is intentional.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn-accent" data-hover="true">Work with me</Link>
                <a href={`mailto:${siteConfig.email}`} className="btn btn-ghost" data-hover="true">
                  {siteConfig.email} <ArrowUpRight size={13} strokeWidth={2} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div {...wiv(0.15)}>
            <div className="about-photo">
              <span
                style={{
                  position: 'absolute', top: '50%', left: '50%',
                  transform: 'translate(-50%, -50%)',
                  fontSize: 'clamp(8rem, 20vw, 14rem)',
                  fontWeight: 800, color: 'rgba(26,23,20,.05)',
                  letterSpacing: '-.05em', lineHeight: 1, userSelect: 'none',
                }}
              >
                A
              </span>
              <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem' }}>
                <p style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontWeight: 600, fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)', color: 'var(--ink)', lineHeight: 1.3 }}>
                  Aysha
                </p>
                <p className="section-label" style={{ marginTop: '0.25rem' }}>Graphic & UI/UX Designer</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Skills ────────────────────────────────────────────── */}
      <section style={{ padding: 'clamp(4rem, 8vh, 6rem) 0', borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <motion.p className="section-label" {...wiv()} style={{ marginBottom: '3rem' }}>Skills & Expertise</motion.p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem' }} id="skills-grid">
            {skills.map((group, i) => (
              <motion.div key={group.area} {...wiv(i * 0.07)}>
                <h3 style={{ fontSize: 'clamp(1.1rem, 2vw, 1.3rem)', fontWeight: 800, letterSpacing: '-.02em', color: 'var(--ink)', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                  {group.area}
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {group.items.map(item => (
                    <li key={item} style={{ fontSize: 14, color: 'var(--stone)', fontWeight: 500 }}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline (dark) ───────────────────────────────────── */}
      <section className="dark-bg" style={{ padding: 'clamp(4rem, 8vh, 6rem) 0' }}>
        <div className="wrap">
          <motion.p className="section-label" {...wiv()} style={{ marginBottom: '3rem' }}>Experience</motion.p>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                {...wiv(i * 0.07)}
                style={{
                  display: 'grid', gridTemplateColumns: '160px 1fr',
                  gap: '2rem', padding: '1.75rem 0',
                  borderBottom: i < timeline.length - 1 ? '1px solid rgba(255,255,255,.08)' : 'none',
                  alignItems: 'baseline',
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(245,242,237,.35)' }}>
                  {t.year}
                </span>
                <div>
                  <p style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)', fontWeight: 800, color: '#F5F2ED', letterSpacing: '-.02em' }}>{t.role}</p>
                  <p style={{ fontSize: 14, color: 'rgba(245,242,237,.45)', marginTop: '0.25rem', fontWeight: 500 }}>{t.place}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ───────────────────────────────────────────── */}
      <section style={{ padding: 'clamp(4rem, 8vh, 6rem) 0', borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <motion.p className="section-label" {...wiv()} style={{ marginBottom: '3rem' }}>My Process</motion.p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }} id="process-grid">
            {[
              { step: '01', label: 'Discover', desc: 'Research, interviews, and competitive analysis to understand the full picture.' },
              { step: '02', label: 'Define', desc: 'Synthesise insights into clear goals, user needs, and design principles.' },
              { step: '03', label: 'Design', desc: 'Ideate, iterate, and craft visual solutions through prototypes and testing.' },
              { step: '04', label: 'Deliver', desc: 'Polished, production-ready assets with thorough documentation and handoff.' },
            ].map((p, i) => (
              <motion.div key={p.step} {...wiv(i * 0.07)}>
                <p style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 'clamp(3rem, 6vw, 5rem)', color: 'var(--accent)', letterSpacing: '-.03em', lineHeight: 1, marginBottom: '1rem', fontWeight: 600, opacity: .8 }}>
                  {p.step}
                </p>
                <h3 style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', fontWeight: 800, letterSpacing: '-.02em', color: 'var(--ink)', marginBottom: '0.6rem' }}>{p.label}</h3>
                <p style={{ fontSize: 13, color: 'var(--stone)', lineHeight: 1.7, fontWeight: 500 }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section style={{ padding: 'clamp(4rem, 8vh, 7rem) 0', textAlign: 'center' }}>
        <div className="wrap">
          <motion.h2
            {...wiv()}
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, letterSpacing: '-.03em', color: 'var(--ink)', marginBottom: '1.75rem', lineHeight: 1.05 }}
          >
            Ready to build something{' '}
            <span style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontWeight: 600, color: 'var(--accent)' }}>great?</span>
          </motion.h2>
          <motion.div {...wiv(0.12)}>
            <Link to="/contact" className="btn btn-accent" data-hover="true">Get in touch</Link>
          </motion.div>
        </div>
      </section>

      <Footer />
      <style>{`
        @media (max-width: 900px) {
          #about-hero { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          #about-hero > div:last-child { display: none; }
          #skills-grid { grid-template-columns: 1fr 1fr !important; }
          #process-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          #skills-grid { grid-template-columns: 1fr !important; }
          #process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
};

export default About;
