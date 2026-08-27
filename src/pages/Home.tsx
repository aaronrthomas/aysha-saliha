import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/config';
import projects from '../data/projects';
import Footer from '../components/layout/Footer';

const services = [
  'Brand Identity · ',
  'UI/UX Design · ',
  'Web Design · ',
  'Print & Editorial · ',
  'Design Systems · ',
  'Art Direction · ',
];

const clients = [
  'Studio Norte', 'Bloom Co.', 'Forma Mag', 'Cove Studio',
  'Sage Beauty', 'Atlas App', 'Luma Health', 'Orbit Brand',
];

const Home: React.FC = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [loaded, setLoaded] = useState(false);

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], ['0%', '18%']);
  const overlayOpacity = useTransform(scrollY, [0, 500], [0, 0.7]);

  useEffect(() => {
    const img = new Image();
    img.src = '/hero-bg.jpg';
    img.onload = () => setLoaded(true);
  }, []);

  const featured = projects.filter(p => p.featured);

  return (
    <main>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          height: '100svh',
          minHeight: 600,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
        }}
      >
        {/* Background image with parallax */}
        <motion.div
          style={{
            position: 'absolute', inset: '-10% 0',
            y: bgY,
            backgroundImage: loaded ? 'url(/hero-bg.jpg)' : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundColor: '#050a1a',
          }}
        />

        {/* Gradient overlays for depth */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,4,20,0.25) 45%, rgba(0,0,0,0.65) 100%)',
          zIndex: 1,
        }} />

        {/* Scroll-triggered fade overlay */}
        <motion.div style={{
          position: 'absolute', inset: 0,
          background: '#000',
          opacity: overlayOpacity,
          zIndex: 2,
          pointerEvents: 'none',
        }} />

        {/* ── Main content ── */}
        <div style={{
          position: 'relative', zIndex: 3,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', textAlign: 'center',
          padding: '0 clamp(1.5rem, 6vw, 4rem)',
          maxWidth: 900,
          width: '100%',
        }}>
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.55)',
              marginBottom: '1.5rem',
            }}
          >
            {siteConfig.location}&nbsp;—&nbsp;Est. 2006
          </motion.p>

          {/* Big headline */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: 'var(--font)',
              fontSize: 'clamp(3.2rem, 9vw, 7.5rem)',
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: '-0.04em',
              color: '#fff',
              marginBottom: '0.15em',
            }}
          >
            Design that{' '}
            <span style={{
              fontFamily: 'var(--serif)',
              fontStyle: 'italic',
              fontWeight: 500,
              letterSpacing: '-0.02em',
              color: 'rgba(255,255,255,0.92)',
            }}>
              moves
            </span>
            {' '}you.
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: 'clamp(0.95rem, 1.8vw, 1.1rem)',
              lineHeight: 1.65,
              color: 'rgba(255,255,255,0.55)',
              maxWidth: '50ch',
              marginTop: '1.5rem',
            }}
          >
            {siteConfig.bioShort}
          </motion.p>
        </div>

        {/* ── Bottom pill widget ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            bottom: 'clamp(1.5rem, 4vh, 2.5rem)',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 3,
            display: 'flex',
            alignItems: 'stretch',
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.14)',
            borderRadius: '100px',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
          }}
        >
          {/* Field: Role */}
          <div style={{
            padding: '0.85rem 1.6rem',
            borderRight: '1px solid rgba(255,255,255,0.12)',
            display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center',
          }}>
            <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>Role</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>Graphic Designer</span>
          </div>
          {/* Field: Location */}
          <div style={{
            padding: '0.85rem 1.6rem',
            borderRight: '1px solid rgba(255,255,255,0.12)',
            display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center',
          }}>
            <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>Based in</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>India</span>
          </div>
          {/* Field: Focus */}
          <div style={{
            padding: '0.85rem 1.6rem',
            borderRight: '1px solid rgba(255,255,255,0.12)',
            display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center',
          }}>
            <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>Focus</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>UI/UX & Brand</span>
          </div>
          {/* CTA */}
          <Link
            to="/work"
            data-hover="true"
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '0.85rem 1.8rem',
              background: '#fff',
              color: '#050a1a',
              fontSize: 13, fontWeight: 700,
              letterSpacing: '0.02em',
              textDecoration: 'none',
              borderRadius: '0 100px 100px 0',
              transition: 'background 0.2s',
            }}
          >
            View work <ArrowUpRight size={14} strokeWidth={2.5} />
          </Link>
        </motion.div>

        {/* ── Corner captions ── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          style={{
            position: 'absolute', bottom: 'clamp(1.5rem, 4vh, 2.5rem)', left: 'clamp(1.5rem, 3vw, 2.5rem)',
            zIndex: 3, fontSize: 10, fontWeight: 500, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)',
          }}
        >
          "{siteConfig.tagline}"
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          style={{
            position: 'absolute', bottom: 'clamp(1.5rem, 4vh, 2.5rem)', right: 'clamp(1.5rem, 3vw, 2.5rem)',
            zIndex: 3, fontSize: 10, fontWeight: 500, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)',
          }}
        >
          {siteConfig.location} · {siteConfig.year}
        </motion.p>

        {/* Available badge top-right */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          style={{
            position: 'absolute', top: 'calc(var(--nav-h) + 1.5rem)', right: 'clamp(1.5rem, 3vw, 2.5rem)',
            zIndex: 3,
            display: 'flex', alignItems: 'center', gap: 7,
            background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '100px', padding: '8px 16px',
            fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.85)',
            letterSpacing: '0.06em',
          }}
        >
          <span style={{ position: 'relative', display: 'flex', width: 8, height: 8 }}>
            <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#74C365', animation: 'ping 2s cubic-bezier(0,0,.2,1) infinite' }} />
            <span style={{ position: 'relative', width: 8, height: 8, borderRadius: '50%', background: '#74C365' }} />
          </span>
          Available for projects
        </motion.div>
      </section>

      {/* ── Stats strip ───────────────────────────────────────── */}
      <div className="stat-strip">
        {[
          { num: '6+', label: 'Years of experience' },
          { num: '40+', label: 'Projects delivered' },
          { num: '100%', label: 'Client satisfaction' },
        ].map(s => (
          <div key={s.num} className="stat-item">
            <span className="stat-num">{s.num}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* ── Services marquee ─────────────────────────────────── */}
      <div
        style={{
          background: 'var(--ink)', color: 'rgba(255,255,255,.55)',
          padding: '1.1rem 0', overflow: 'hidden',
        }}
      >
        <div className="marquee">
          <div className="marquee-track" style={{ display: 'flex' }}>
            {[...services, ...services].map((s, i) => (
              <span
                key={i}
                style={{
                  fontSize: 13, fontWeight: 600, letterSpacing: '.12em',
                  textTransform: 'uppercase', whiteSpace: 'nowrap',
                  padding: '0 1rem',
                  color: i % 7 === 0 ? 'rgba(255,255,255,.85)' : undefined,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Selected Work ─────────────────────────────────────── */}
      <section style={{ padding: 'clamp(4rem, 8vh, 7rem) 0' }}>
        <div className="wrap">
          {/* Header */}
          <div
            style={{
              display: 'flex', alignItems: 'flex-end',
              justifyContent: 'space-between', gap: '1rem',
              marginBottom: '3rem', paddingBottom: '1.5rem',
              borderBottom: '1px solid var(--border)',
            }}
          >
            <div>
              <p className="section-label" style={{ marginBottom: '0.5rem' }}>Selected Work</p>
              <h2
                style={{
                  fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                  fontWeight: 800, letterSpacing: '-.03em', color: 'var(--ink)',
                }}
              >
                Recent{' '}
                <span style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontWeight: 600, color: 'var(--accent)', letterSpacing: '-.01em' }}>
                  projects
                </span>
              </h2>
            </div>
            <Link to="/work" className="btn btn-ghost" data-hover="true" style={{ whiteSpace: 'nowrap', fontSize: 13 }}>
              View all <ArrowUpRight size={14} strokeWidth={2} />
            </Link>
          </div>

          {/* Project grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1.5rem',
            }}
            id="home-grid"
          >
            {featured.map((p, i) => {
              const isFull = p.layout === 'full';
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const }}
                  style={{ gridColumn: isFull ? 'span 2' : 'span 1' }}
                >
                  <Link
                    to={`/work/${p.id}`}
                    className="project-card"
                    data-hover="true"
                    onMouseEnter={() => {}}
                  >
                    <div
                      className="project-cover"
                      style={{ aspectRatio: isFull ? '21/8' : '4/3', borderRadius: 12 }}
                    >
                      <div
                        className="project-cover-inner"
                        style={{
                          width: '100%', height: '100%',
                          background: p.coverBg,
                          display: 'flex', alignItems: 'flex-end',
                          padding: '1.5rem 2rem',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font)',
                            fontSize: 'clamp(4rem, 12vw, 9rem)',
                            fontWeight: 800, lineHeight: 1,
                            color: 'rgba(255,255,255,0.12)',
                            letterSpacing: '-.04em',
                            userSelect: 'none',
                          }}
                        >
                          {p.number}
                        </span>
                      </div>
                      <div className="project-hover-tag">
                        View project <ArrowUpRight size={12} strokeWidth={2.5} />
                      </div>
                    </div>

                    <div style={{ marginTop: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                        <h3 style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.35rem)', fontWeight: 700, letterSpacing: '-.02em', color: 'var(--ink)' }}>
                          {p.title}
                        </h3>
                        <span style={{ fontSize: 12, color: 'var(--stone)', fontWeight: 500, flexShrink: 0 }}>{p.year}</span>
                      </div>
                      <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--stone)' }}>
                        {p.category}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Clients strip ─────────────────────────────────────── */}
      <section
        style={{
          padding: 'clamp(3rem, 6vh, 5rem) 0',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="wrap" style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <p className="section-label">Brands worked with</p>
        </div>
        <div className="marquee" ref={marqueeRef}>
          <div className="marquee-track" style={{ display: 'flex', alignItems: 'center', gap: '4rem' }}>
            {[...clients, ...clients].map((c, i) => (
              <span
                key={i}
                style={{
                  fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                  fontWeight: 800, color: 'var(--ink)',
                  opacity: 0.2, whiteSpace: 'nowrap',
                  letterSpacing: '-.02em',
                  flexShrink: 0,
                  padding: '0 1rem',
                }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── About teaser (dark) ───────────────────────────────── */}
      <section className="dark-bg" style={{ padding: 'clamp(5rem, 10vh, 9rem) 0' }}>
        <div
          className="wrap"
          style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: '5rem', alignItems: 'center',
          }}
          id="about-dark"
        >
          <div>
            <p className="section-label" style={{ marginBottom: '1.5rem' }}>About</p>
            <h2
              style={{
                fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
                fontWeight: 800, lineHeight: 1.05,
                letterSpacing: '-.03em', color: '#F5F2ED',
                marginBottom: '1.75rem',
              }}
            >
              Making things{' '}
              <span style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontWeight: 600, color: 'var(--accent)' }}>
                beautiful
              </span>{' '}
              is only the start.
            </h2>
            <p style={{ fontSize: 16, color: 'rgba(245,242,237,.55)', lineHeight: 1.75, maxWidth: '46ch', marginBottom: '2.5rem' }}>
              {siteConfig.bio}
            </p>
            <Link to="/about" className="btn btn-dark" data-hover="true">
              More about me
            </Link>
          </div>

          {/* Right: decorative card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <div
              style={{
                aspectRatio: '4/5', borderRadius: 16,
                background: 'linear-gradient(135deg, #2A2520 0%, #1A1714 50%, rgba(124,92,191,.15) 100%)',
                border: '1px solid rgba(255,255,255,.06)',
                display: 'flex', alignItems: 'flex-end',
                padding: '2rem', position: 'relative', overflow: 'hidden',
              }}
            >
              <span
                style={{
                  position: 'absolute', top: '50%', left: '50%',
                  transform: 'translate(-50%,-50%)',
                  fontSize: 'clamp(7rem, 18vw, 13rem)', fontWeight: 800,
                  color: 'rgba(255,255,255,.03)', letterSpacing: '-.05em',
                  lineHeight: 1, userSelect: 'none',
                }}
              >
                A
              </span>
              <div>
                <p
                  style={{
                    fontFamily: 'var(--serif)', fontStyle: 'italic',
                    fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
                    color: 'rgba(245,242,237,.7)', lineHeight: 1.3, fontWeight: 600,
                    letterSpacing: '-.01em',
                  }}
                >
                  "Good design reduces friction and creates delight."
                </p>
                <p style={{ marginTop: '0.75rem', fontSize: 11, color: 'rgba(245,242,237,.3)', letterSpacing: '.1em', textTransform: 'uppercase', fontWeight: 700 }}>
                  — Aysha
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            #about-dark { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
            #about-dark > div:last-child { display: none; }
          }
        `}</style>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section style={{ padding: 'clamp(5rem, 10vh, 9rem) 0', textAlign: 'center' }}>
        <div className="wrap">
          <motion.p
            className="section-label"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={{ marginBottom: '1.25rem' }}
          >
            Start a project
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
            style={{
              fontSize: 'clamp(2rem, 5vw, 4rem)',
              fontWeight: 800, letterSpacing: '-.03em',
              color: 'var(--ink)', marginBottom: '2.5rem',
              lineHeight: 1.05,
            }}
          >
            Have something{' '}
            <span style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontWeight: 600, color: 'var(--accent)' }}>
              in mind?
            </span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
            style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <Link to="/contact" className="btn btn-accent" data-hover="true">
              Let's talk
            </Link>
            <a href={`mailto:${siteConfig.email}`} className="btn btn-ghost" data-hover="true">
              {siteConfig.email}
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          #home-grid { grid-template-columns: 1fr !important; }
          #home-grid > div { grid-column: span 1 !important; }
        }
      `}</style>
    </main>
  );
};

export default Home;
