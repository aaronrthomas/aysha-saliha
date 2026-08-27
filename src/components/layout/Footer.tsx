import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import { siteConfig } from '../../data/config';

const Footer: React.FC = () => {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--paper2)', padding: 'clamp(2.5rem, 5vh, 4rem) 0' }}>
      <div
        className="wrap"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap' }}
      >
        {/* Left */}
        <div>
          <Link
            to="/"
            style={{
              fontFamily: 'var(--font)', fontSize: 16, fontWeight: 800,
              letterSpacing: '-.02em', textDecoration: 'none', color: 'var(--ink)',
              display: 'block', marginBottom: '0.2rem',
            }}
          >
            {siteConfig.name}
          </Link>
          <p style={{ fontSize: 12, color: 'var(--stone)', fontWeight: 500 }}>
            Graphic & UI/UX Designer
          </p>
        </div>

        {/* Center: links */}
        <nav style={{ display: 'flex', gap: '2rem' }}>
          {[
            { to: '/work', label: 'Work' },
            { to: '/about', label: 'About' },
            { to: '/contact', label: 'Contact' },
          ].map(l => (
            <Link
              key={l.to}
              to={l.to}
              style={{ fontSize: 13, fontWeight: 600, color: 'var(--stone)', textDecoration: 'none', transition: 'color .2s' }}
              onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--ink)')}
              onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--stone)')}
              data-hover="true"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <a
            href={`mailto:${siteConfig.email}`}
            data-hover="true"
            style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--stone)', textDecoration: 'none', transition: 'color .2s' }}
            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--ink)')}
            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--stone)')}
          >
            <Mail size={14} strokeWidth={2} />
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.socials.instagram}
            target="_blank" rel="noopener noreferrer"
            data-hover="true"
            style={{ fontSize: 13, fontWeight: 600, color: 'var(--stone)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 3, transition: 'color .2s' }}
            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--ink)')}
            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--stone)')}
          >
            Instagram <ArrowUpRight size={12} strokeWidth={2} />
          </a>
        </div>
      </div>

      <div className="wrap" style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <p style={{ fontSize: 12, color: 'var(--stone)', fontWeight: 500 }}>
          © {siteConfig.year} {siteConfig.fullName}. All rights reserved.
        </p>
        <p style={{ fontSize: 12, color: 'var(--stone)', fontWeight: 500 }}>
          Designed with intention ✦
        </p>
      </div>
    </footer>
  );
};

export default Footer;
