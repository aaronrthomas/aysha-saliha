import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, ArrowRight, Globe, Link2, ArrowUpRight, ExternalLink } from 'lucide-react';
import projects from '../data/projects';
import type { Project } from '../data/projects';
import { siteConfig } from '../data/config';
import ProjectModal from '../components/ui/ProjectModal';

/* ── Fade-up helper ────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/* ── Category icon map ─────────────────────────────────────── */
const categoryIcons: Record<string, string> = {
  'brand-design':    '✦',
  'visual-identity': '◎',
  'social-media':    '◈',
  'ui-ux':           '⊕',
  'graphic':         '❋',
};

/* ── Stats ─────────────────────────────────────────────────── */
const stats = [
  { num: '6+',  label: 'Years crafting' },
  { num: '40+', label: 'Projects shipped' },
  { num: '10+', label: 'Clients served' },
  { num: '100%', label: 'With intention' },
];

const SinglePage: React.FC = () => {
  const [activeModal, setActiveModal] = useState<Project | null>(null);
  const [heroBgLoaded, setHeroBgLoaded] = useState(false);
  const all = projects;

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], ['0%', '20%']);
  const overlayOpacity = useTransform(scrollY, [0, 500], [0, 0.75]);

  useEffect(() => {
    const img = new Image();
    img.src = '/hero-bg.jpg';
    img.onload = () => setHeroBgLoaded(true);
  }, []);

  return (
    <>
      {/* ════════════════════════════════════════════════════ */}
      {/*  01 — HERO  (cinematic full-viewport)               */}
      {/* ════════════════════════════════════════════════════ */}
      <section
        id="top"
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
        {/* Parallax background */}
        <motion.div
          style={{
            position: 'absolute',
            inset: '-12% 0',
            y: bgY,
            backgroundImage: heroBgLoaded ? 'url(/hero-bg.jpg)' : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundColor: '#030816',
          }}
        />

        {/* Depth gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 1,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.42) 0%, rgba(2,6,24,0.18) 40%, rgba(0,0,0,0.72) 100%)',
        }} />

        {/* Scroll-fade overlay */}
        <motion.div style={{
          position: 'absolute', inset: 0, zIndex: 2,
          background: '#000', opacity: overlayOpacity, pointerEvents: 'none',
        }} />

        {/* ── Available badge — top right ── */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            top: 'calc(var(--nav-h) + 1.25rem)',
            right: 'clamp(1.25rem, 3vw, 2.5rem)',
            zIndex: 10,
            display: 'flex', alignItems: 'center', gap: 7,
            background: 'rgba(255,255,255,0.07)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid rgba(255,255,255,0.13)',
            borderRadius: '100px',
            padding: '7px 15px',
            fontSize: 11, fontWeight: 600,
            color: 'rgba(255,255,255,0.82)',
            letterSpacing: '0.06em',
          }}
        >
          <span style={{ position: 'relative', display: 'flex', width: 8, height: 8, flexShrink: 0 }}>
            <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#74C365', animation: 'ping 2s cubic-bezier(0,0,.2,1) infinite' }} />
            <span style={{ position: 'relative', width: 8, height: 8, borderRadius: '50%', background: '#74C365' }} />
          </span>
          Available for projects
        </motion.div>

        {/* ── Centre content ── */}
        <div style={{
          position: 'relative', zIndex: 3,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', textAlign: 'center',
          padding: '0 clamp(1.5rem, 6vw, 5rem)',
          maxWidth: 960,
          width: '100%',
        }}>
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.5)',
              marginBottom: '1.5rem',
            }}
          >
            {siteConfig.location}&nbsp;—&nbsp;Est.&nbsp;2006
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: 'var(--font)',
              fontSize: 'clamp(3rem, 9.5vw, 8rem)',
              fontWeight: 800,
              lineHeight: 0.97,
              letterSpacing: '-0.045em',
              color: '#ffffff',
              marginBottom: 0,
            }}
          >
            Design that{' '}
            <span style={{
              fontFamily: 'var(--serif)',
              fontStyle: 'italic',
              fontWeight: 500,
              letterSpacing: '-0.02em',
              color: 'rgba(255,255,255,0.9)',
            }}>
              moves
            </span>
            {' '}you.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: 'clamp(0.9rem, 1.7vw, 1.1rem)',
              lineHeight: 1.7,
              color: 'rgba(255,255,255,0.5)',
              maxWidth: '50ch',
              marginTop: '1.75rem',
            }}
          >
            {siteConfig.bioShort}
          </motion.p>
        </div>

        {/* ── Bottom pill widget ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            bottom: 'clamp(1.5rem, 4vh, 2.75rem)',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 4,
            display: 'flex',
            alignItems: 'stretch',
            background: 'rgba(255,255,255,0.07)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.13)',
            borderRadius: '100px',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
          }}
        >
          {[
            { label: 'Role', value: 'Graphic Designer' },
            { label: 'Based in', value: 'India' },
            { label: 'Focus', value: 'UI/UX & Brand' },
          ].map((field, i, arr) => (
            <div key={field.label} className="hero-pill-field" style={{
              padding: '0.9rem 1.75rem',
              borderRight: '1px solid rgba(255,255,255,0.1)',
              display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'center',
            }}>
              <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.17em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.38)' }}>{field.label}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>{field.value}</span>
            </div>
          ))}
          <a
            href="#work"
            data-hover="true"
            onClick={e => { e.preventDefault(); document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }); }}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '0.9rem 2rem',
              background: '#fff',
              color: '#030816',
              fontSize: 13, fontWeight: 700,
              letterSpacing: '0.02em',
              textDecoration: 'none',
              borderRadius: '0 100px 100px 0',
            }}
          >
            View work <ArrowUpRight size={14} strokeWidth={2.5} />
          </a>
        </motion.div>

        {/* ── Corner captions ── */}
        <motion.p
          className="hero-corner-caption"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.1 }}
          style={{
            position: 'absolute',
            bottom: 'clamp(1.5rem, 4vh, 2.75rem)',
            left: 'clamp(1.25rem, 3vw, 2.5rem)',
            zIndex: 4,
            fontSize: 9.5, fontWeight: 500,
            letterSpacing: '0.1em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.28)',
          }}
        >
          "{siteConfig.tagline}"
        </motion.p>
        <motion.p
          className="hero-corner-caption"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.1 }}
          style={{
            position: 'absolute',
            bottom: 'clamp(1.5rem, 4vh, 2.75rem)',
            right: 'clamp(1.25rem, 3vw, 2.5rem)',
            zIndex: 4,
            fontSize: 9.5, fontWeight: 500,
            letterSpacing: '0.1em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.28)',
          }}
        >
          {siteConfig.location} · {siteConfig.year}
        </motion.p>
      </section>

      {/* ════════════════════════════════════════════════════ */}
      {/*  STATS STRIP                                        */}
      {/* ════════════════════════════════════════════════════ */}
      <div className="pf-stats-strip">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className="pf-stat"
            {...fadeUp(i * 0.07)}
          >
            <span className="pf-stat-num">{s.num}</span>
            <span className="pf-stat-label">{s.label}</span>
          </motion.div>
        ))}
      </div>

      {/* ════════════════════════════════════════════════════ */}
      {/*  02 — ABOUT                                         */}
      {/* ════════════════════════════════════════════════════ */}
      <section id="about" className="pf-about">
        <div className="wrap">
          <div className="pf-about-grid" id="about-grid">

            {/* LEFT — identity */}
            <motion.div {...fadeUp(0)} className="pf-about-left">
              <span className="sec-num">02 — About me</span>

              <div className="pf-about-name">
                <span>I'm </span>
                <span className="pf-about-name-accent">Aysha</span>
                <br />
                <span>Saliha</span>
              </div>

              <div className="pf-about-id-card">
                <div className="pf-id-row">
                  <span className="pf-id-label">Role</span>
                  <span className="pf-id-value">Graphic Designer & UI/UX</span>
                </div>
                <div className="pf-id-row">
                  <span className="pf-id-label">Location</span>
                  <span className="pf-id-value">{siteConfig.location}</span>
                </div>
                <div className="pf-id-row">
                  <span className="pf-id-label">DOB</span>
                  <span className="pf-id-value">{siteConfig.dob}</span>
                </div>
                <div className="pf-id-row">
                  <span className="pf-id-label">Status</span>
                  <span className="pf-id-value pf-id-available">
                    <span className="pf-dot" />
                    Open to work
                  </span>
                </div>
              </div>

              <p className="pf-about-bio">{siteConfig.bio}</p>

              <a
                href={`mailto:${siteConfig.email}`}
                className="btn btn-primary"
                data-hover="true"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, alignSelf: 'flex-start' }}
              >
                <Mail size={14} /> Say hello
              </a>
            </motion.div>

            {/* RIGHT — experience */}
            <motion.div {...fadeUp(0.1)} className="pf-about-right">
              <div className="pf-exp-header">
                <span className="sec-num" style={{ margin: 0 }}>Experience</span>
                <span className="pf-exp-count">[ 0{siteConfig.experience.length} ]</span>
              </div>

              <div className="pf-exp-list">
                {siteConfig.experience.map((exp, i) => (
                  <motion.div key={i} className="pf-exp-row" {...fadeUp(0.08 * i)}>
                    <div className="pf-exp-marker" style={{ background: exp.tagColor }} />
                    <div className="pf-exp-content">
                      <p className="pf-exp-company">{exp.company}</p>
                      <p className="pf-exp-role">{exp.role}</p>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <span
                        className="pf-exp-tag"
                        style={{ background: exp.tagColor }}
                      >{exp.tag}</span>
                      <p className="pf-exp-period">{exp.period}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Skills pills */}
              <div className="pf-skills">
                {['Figma', 'Adobe Illustrator', 'Photoshop', 'Canva', 'After Effects', 'Framer', 'Notion', 'Webflow'].map(skill => (
                  <span key={skill} className="pf-skill-pill">{skill}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
        <style>{`
          @media (max-width: 900px) {
            #about-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ════════════════════════════════════════════════════ */}
      {/*  SERVICES MARQUEE (dark ticker band)                */}
      {/* ════════════════════════════════════════════════════ */}
      <div style={{ background: 'var(--foreground)', padding: '1rem 0', overflow: 'hidden' }}>
        <div className="marquee">
          <div className="marquee-track">
            {[...siteConfig.services, ...siteConfig.services].map((s, i) => (
              <span key={i} style={{
                fontWeight: 500,
                fontSize: 'clamp(11px, 1.2vw, 13px)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: i % 2 === 0 ? 'rgba(255,255,255,0.35)' : '#74C365',
                whiteSpace: 'nowrap',
                padding: '0 2rem',
              }}>
                {s.label} ·
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════ */}
      {/*  03 — WORK  (featured grid + full masonry)          */}
      {/* ════════════════════════════════════════════════════ */}
      <section id="work" className="pf-work">
        <div className="wrap">

          {/* Section header */}
          <motion.div className="pf-work-header" {...fadeUp(0)}>
            <div>
              <span className="sec-num">03 — Selected work</span>
              <h2 className="pf-work-h2">
                Projects I'm{' '}
                <span style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontWeight: 500 }}>proud of.</span>
              </h2>
            </div>
            <p className="pf-work-desc">
              From brand identities to digital experiences — a curated look at the work I've delivered.
            </p>
          </motion.div>

          {/* Featured 2-up row */}
          <div className="pf-featured-row" id="pf-feat-row">
            {all.filter(p => p.featured).slice(0, 2).map((p, i) => (
              <motion.button
                key={p.id}
                className="pf-card-featured"
                onClick={() => setActiveModal(p)}
                aria-label={`Open ${p.title}`}
                data-hover="true"
                {...fadeUp(i * 0.08)}
              >
                <div className="pf-card-cover" style={{ background: p.coverBg }}>
                  <span className="pf-card-cover-num">{p.number}</span>
                  <span className="pf-card-view-tag">↗ View</span>
                </div>
                <div className="pf-card-meta">
                  <div className="pf-card-meta-top">
                    <span className="pf-card-icon">{categoryIcons[p.tags[0]] ?? '◆'}</span>
                    <span className="pf-card-cat">{p.category}</span>
                    <span className="pf-card-year">{p.year}</span>
                  </div>
                  <h3 className="pf-card-title">{p.title}</h3>
                  <p className="pf-card-tagline">{p.tagline}</p>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Full masonry grid — all projects */}
          <div className="pf-masonry" id="pf-masonry">
            {all.map((p, i) => (
              <motion.div key={p.id} className="pf-masonry-item" {...fadeUp(i * 0.05)}>
                <button
                  className="pf-card"
                  onClick={() => setActiveModal(p)}
                  aria-label={`Open ${p.title}`}
                  data-hover="true"
                >
                  {/* Cover */}
                  <div
                    className="pf-card-cover"
                    style={{
                      background: p.coverBg,
                      aspectRatio: i % 3 === 0 ? '4/3' : '3/2',
                    }}
                  >
                    <span className="pf-card-cover-num">{p.number}</span>
                    <span className="pf-card-view-tag">↗ View</span>
                  </div>

                  {/* Body */}
                  <div className="pf-card-body">
                    <div className="pf-card-meta-top">
                      <span className="pf-card-icon">{categoryIcons[p.tags[0]] ?? '◆'}</span>
                      <span className="pf-card-cat">{p.category}</span>
                      <span className="pf-card-year">{p.year}</span>
                    </div>
                    <h3 className="pf-card-title">{p.title}</h3>
                    <p className="pf-card-tagline">{p.tagline}</p>
                    <p className="pf-card-desc">{p.description.slice(0, 110)}{p.description.length > 110 ? '…' : ''}</p>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            #pf-feat-row { grid-template-columns: 1fr !important; }
            #pf-masonry  { columns: 1 !important; }
          }
        `}</style>
      </section>

      {/* ════════════════════════════════════════════════════ */}
      {/*  04 — SERVICES                                      */}
      {/* ════════════════════════════════════════════════════ */}
      <section id="services" className="services-section">
        <div className="wrap">
          <span className="sec-num">04 — What I do</span>

          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3rem', flexWrap: 'wrap', marginBottom: '3rem' }} id="services-header">
            <motion.h2 className="services-headline" {...fadeUp(0)} style={{ margin: 0, flex: '1 1 auto' }}>
              Let's make{' '}
              <br />
              <span className="accent">something.</span>
            </motion.h2>
            <motion.p className="services-desc" {...fadeUp(0.1)}>
              From first sketch to final delivery, I help ideas find a clear visual language and a little more personality.
            </motion.p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0' }} id="services-grid">
            {siteConfig.services.map((s, i) => (
              <motion.div key={s.num} className="service-row" {...fadeUp(i * 0.06)} data-hover="true">
                <span className="service-num">{s.num}</span>
                <span className="service-name">{s.label.charAt(0) + s.label.slice(1).toLowerCase()}</span>
                <span className="service-arrow">↗</span>
              </motion.div>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            #services-grid { grid-template-columns: 1fr !important; }
            #services-header { flex-direction: column; align-items: flex-start; gap: 1.5rem; }
          }
        `}</style>
      </section>

      {/* ════════════════════════════════════════════════════ */}
      {/*  TESTIMONIAL / QUOTE STRIP                          */}
      {/* ════════════════════════════════════════════════════ */}
      <div className="pf-quote-strip">
        <div className="wrap">
          <motion.blockquote className="pf-quote" {...fadeUp(0)}>
            <span className="pf-quote-mark">"</span>
            <p>Good design reduces friction and creates delight — it doesn't shout, it <em>resonates.</em></p>
            <footer>— Aysha Saliha, Designer</footer>
          </motion.blockquote>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════ */}
      {/*  05 — CONTACT                                       */}
      {/* ════════════════════════════════════════════════════ */}
      <section id="contact" className="contact-section">
        <div className="wrap">
          <motion.div className="contact-card-outer" {...fadeUp(0)}>
            <div className="contact-card-inner">
              <div className="contact-card-grid">

                {/* Left */}
                <div className="contact-left">
                  <span className="sec-num" style={{ color: 'var(--fg-40)' }}>05 — Get in touch</span>
                  <h2 className="contact-h2">Let's connect</h2>
                  <p className="contact-desc-p">
                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Just reach out!
                  </p>
                  <div className="contact-ctas">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="btn btn-primary"
                      data-hover="true"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                    >
                      <Mail size={15} aria-hidden="true" />
                      Contact
                    </a>
                    <a
                      href="#work"
                      className="btn btn-ghost"
                      data-hover="true"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                      onClick={e => {
                        e.preventDefault();
                        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      See projects
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Right */}
                <div className="contact-right">
                  <div className="contact-social-row">
                    <a href={`mailto:${siteConfig.email}`} className="contact-social-btn" aria-label="Email" data-hover="true">
                      <Mail size={15} aria-hidden="true" />
                    </a>
                    <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="contact-social-btn" aria-label="LinkedIn" data-hover="true">
                      <Link2 size={15} aria-hidden="true" />
                    </a>
                    <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="contact-social-btn" aria-label="Instagram" data-hover="true">
                      <Globe size={15} aria-hidden="true" />
                    </a>
                    <a href={siteConfig.socials.behance} target="_blank" rel="noopener noreferrer" className="contact-social-btn" aria-label="Behance" data-hover="true">
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  </div>
                  <div className="contact-footer-text">
                    <p>© {siteConfig.year} {siteConfig.fullName}</p>
                    <p>Designed with intention</p>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Spacer */}
      <div style={{ height: '3rem' }} />

      {/* ════════════════════════════════════════════════════ */}
      {/*  FOOTER                                             */}
      {/* ════════════════════════════════════════════════════ */}
      <footer className="site-footer">
        <span className="footer-copy">© {siteConfig.year} {siteConfig.fullName.toUpperCase()}®</span>
        <span className="footer-copy">Designed with intention</span>
        <span className="footer-copy">{siteConfig.udyam}</span>
      </footer>

      {/* ════════════════════════════════════════════════════ */}
      {/*  PROJECT MODAL                                      */}
      {/* ════════════════════════════════════════════════════ */}
      <ProjectModal project={activeModal} onClose={() => setActiveModal(null)} />
    </>
  );
};

export default SinglePage;
