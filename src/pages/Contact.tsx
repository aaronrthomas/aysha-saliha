import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, ExternalLink } from 'lucide-react';
import { siteConfig } from '../data/config';
import Footer from '../components/layout/Footer';

const Contact: React.FC = () => {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', project: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New project inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nProject: ${form.project}\n\n${form.message}`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const wiv = (delay = 0) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <main>
      <section style={{ paddingTop: 'calc(var(--nav-h) + 4rem)', paddingBottom: 'clamp(5rem, 10vh, 8rem)', minHeight: '100vh' }}>
        <div className="wrap">
          {/* Heading */}
          <motion.p className="section-label" {...wiv(0.05)} style={{ marginBottom: '0.75rem' }}>Contact</motion.p>
          <motion.h1
            {...wiv(0.12)}
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              fontWeight: 800, lineHeight: 1.02, letterSpacing: '-.03em',
              color: 'var(--ink)', marginBottom: 'clamp(3rem, 6vh, 5rem)',
            }}
          >
            Let's make something{' '}
            <span style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontWeight: 600, color: 'var(--accent)', letterSpacing: '-.01em' }}>
              remarkable.
            </span>
          </motion.h1>

          <div
            style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '6rem', alignItems: 'start' }}
            id="contact-grid"
          >
            {/* Left */}
            <div>
              <motion.div {...wiv(0.2)}>
                <p style={{ fontSize: 16, color: 'var(--stone)', lineHeight: 1.75, maxWidth: '38ch', marginBottom: '3rem', fontWeight: 500 }}>
                  Whether you have a brand to build, a product to design, or just want to explore a collaboration — I'd love to hear from you.
                </p>

                {/* Email link */}
                <div style={{ marginBottom: '2.5rem' }}>
                  <p className="section-label" style={{ marginBottom: '0.6rem' }}>Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    data-hover="true"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      fontFamily: 'var(--font)', fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                      fontWeight: 700, color: 'var(--ink)', textDecoration: 'none',
                      letterSpacing: '-.01em',
                    }}
                    onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent)')}
                    onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--ink)')}
                  >
                    {siteConfig.email}
                    <ArrowUpRight size={18} strokeWidth={2} />
                  </a>
                </div>

                {/* Socials */}
                <div>
                  <p className="section-label" style={{ marginBottom: '1rem' }}>Find me on</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {[
                      { label: 'Instagram', href: siteConfig.socials.instagram, icon: <ExternalLink size={16} strokeWidth={1.8} /> },
                      { label: 'LinkedIn', href: siteConfig.socials.linkedin, icon: <ExternalLink size={16} strokeWidth={1.8} /> },
                      { label: 'Behance', href: siteConfig.socials.behance, icon: <ArrowUpRight size={16} strokeWidth={1.8} /> },
                      { label: 'Dribbble', href: siteConfig.socials.dribbble, icon: <ArrowUpRight size={16} strokeWidth={1.8} /> },
                    ].map(s => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-hover="true"
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: 10,
                          fontSize: 14, fontWeight: 600, color: 'var(--stone)',
                          textDecoration: 'none', transition: 'color .2s',
                        }}
                        onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--ink)')}
                        onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--stone)')}
                      >
                        {s.icon} {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right: form */}
            <motion.div {...wiv(0.22)}>
              {sent ? (
                <div
                  style={{
                    padding: '3rem', borderRadius: 16,
                    border: '1px solid var(--border)',
                    textAlign: 'center', background: 'var(--paper2)',
                  }}
                >
                  <p style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, letterSpacing: '-.02em', color: 'var(--ink)', marginBottom: '0.75rem' }}>
                    Message sent ✦
                  </p>
                  <p style={{ color: 'var(--stone)', fontSize: 15, fontWeight: 500 }}>
                    I'll be in touch soon. Looking forward to it!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} id="form-row">
                    <div className="field">
                      <label htmlFor="c-name">Your name</label>
                      <input id="c-name" type="text" required placeholder="Jane Smith" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                    </div>
                    <div className="field">
                      <label htmlFor="c-email">Email</label>
                      <input id="c-email" type="email" required placeholder="jane@company.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="c-project">Project type</label>
                    <input id="c-project" type="text" placeholder="Brand identity, UI design, Web design…" value={form.project} onChange={e => setForm(f => ({ ...f, project: e.target.value }))} />
                  </div>
                  <div className="field">
                    <label htmlFor="c-message">Message</label>
                    <textarea id="c-message" rows={5} required placeholder="Tell me about what you're building…" value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
                  </div>
                  <button type="submit" className="btn btn-accent" data-hover="true" style={{ alignSelf: 'flex-start' }}>
                    Send message <Mail size={15} strokeWidth={2} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
      <style>{`
        @media (max-width: 768px) {
          #contact-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
          #form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
};

export default Contact;
