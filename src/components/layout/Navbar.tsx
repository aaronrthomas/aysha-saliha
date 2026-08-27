import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../../data/config';
import { Sun, Moon, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work',  href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Contact',  href: '#contact' },
];

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'work', 'services', 'contact'];
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) current = id;
        }
      }
      setActive(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Site frame borders — thin edge lines */}
      <div className="site-frame site-frame--top"  aria-hidden="true" />
      <div className="site-frame site-frame--left"  aria-hidden="true" />
      <div className="site-frame site-frame--right" aria-hidden="true" />

      {/* SVG rounded corners — top */}
      <svg
        className="site-corner site-corner--top-left"
        width="40" height="40" viewBox="0 0 50 50" fill="none"
        xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
      >
        <path d="M5.50871e-06 0C-0.00788227 37.3001 8.99616 50.0116 50 50H5.50871e-06V0Z" fill="currentColor" />
      </svg>
      <svg
        className="site-corner site-corner--top-right"
        width="40" height="40" viewBox="0 0 50 50" fill="none"
        xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
      >
        <path d="M5.50871e-06 0C-0.00788227 37.3001 8.99616 50.0116 50 50H5.50871e-06V0Z" fill="currentColor" />
      </svg>

      {/* ── Floating pill nav ───────────────────────────────── */}
      <nav className="nav-pill" aria-label="Primary navigation">
        <ul className="nav-pill-links" role="list">
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`nav-pill-link${active === link.href.replace('#', '') ? ' active' : ''}`}
                onClick={e => handleNavClick(e, link.href)}
                data-hover="true"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Theme toggle — animated icon swap */}
        <button
          type="button"
          className="nav-theme-toggle"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={toggleTheme}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.span
                key="sun"
                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'flex' }}
              >
                <Sun size={15} strokeWidth={2} aria-hidden="true" />
              </motion.span>
            ) : (
              <motion.span
                key="moon"
                initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'flex' }}
              >
                <Moon size={15} strokeWidth={2} aria-hidden="true" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </nav>

      {/* ── Mobile full-screen menu ─────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Top bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
              <span style={{ color: 'var(--background)', fontWeight: 600, fontSize: 15, letterSpacing: '-0.01em' }}>
                {siteConfig.brandName}
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: 'none', borderRadius: '50%',
                  width: 44, height: 44,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--background)', cursor: 'none',
                }}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {/* Nav links */}
            <nav className="mobile-menu-nav">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 + 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onClick={e => handleNavClick(e, link.href)}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <p style={{
              fontSize: 11, fontWeight: 500, letterSpacing: '0.06em',
              color: 'rgba(255,255,255,0.25)', paddingBottom: '1rem',
              textTransform: 'uppercase',
            }}>
              © {siteConfig.year} {siteConfig.fullName}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
