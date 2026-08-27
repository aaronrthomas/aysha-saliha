import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import projects from '../data/projects';
import type { FilterTag } from '../data/projects';
import FilterBar from '../components/ui/FilterBar';
import Footer from '../components/layout/Footer';

const Work: React.FC = () => {
  const [filter, setFilter] = useState<FilterTag>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return projects;
    return projects.filter(p => p.tags.includes(filter));
  }, [filter]);

  return (
    <main>
      {/* Header */}
      <section
        style={{
          paddingTop: 'calc(var(--nav-h) + 4rem)',
          paddingBottom: '3rem',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="wrap">
          <motion.p
            className="section-label"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            style={{ marginBottom: '0.75rem' }}
          >
            Portfolio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] as const }}
            style={{
              fontSize: 'clamp(2.2rem, 5.5vw, 4rem)',
              fontWeight: 800, letterSpacing: '-.03em', color: 'var(--ink)',
              lineHeight: 1.05, marginBottom: '2rem',
            }}
          >
            Selected{' '}
            <span style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontWeight: 600, color: 'var(--accent)', letterSpacing: '-.01em' }}>
              Work
            </span>
          </motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.18 }}>
            <FilterBar active={filter} onChange={setFilter} />
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section style={{ padding: 'clamp(3rem, 6vh, 5rem) 0', minHeight: '60vh' }}>
        <div className="wrap">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filtered.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '6rem 0', color: 'var(--stone)' }}>
                  <p style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--ink)' }}>No projects here yet.</p>
                  <p className="section-label">Try a different filter</p>
                </div>
              ) : (
                <div
                  className="work-grid"
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}
                >
                  {filtered.map((p, i) => {
                    const isFull = p.layout === 'full';
                    return (
                      <motion.div
                        key={p.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] as const }}
                        style={{ gridColumn: isFull ? 'span 2' : 'span 1' }}
                      >
                        <Link
                          to={`/work/${p.id}`}
                          className="project-card"
                          data-hover="true"
                          onMouseEnter={() => {}}
                          onMouseLeave={() => {}}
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
                                  fontFamily: 'var(--font)', fontSize: 'clamp(4rem, 12vw, 9rem)',
                                  fontWeight: 800, lineHeight: 1,
                                  color: 'rgba(255,255,255,0.12)', letterSpacing: '-.04em',
                                  userSelect: 'none',
                                }}
                              >
                                {p.number}
                              </span>
                            </div>
                            <div className="project-hover-tag">
                              View <ArrowUpRight size={12} strokeWidth={2.5} />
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
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <Footer />
      <style>{`
        @media (max-width: 768px) {
          .work-grid { grid-template-columns: 1fr !important; }
          .work-grid > div { grid-column: span 1 !important; }
        }
      `}</style>
    </main>
  );
};

export default Work;
