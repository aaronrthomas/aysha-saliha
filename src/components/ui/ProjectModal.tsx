import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Eye, Bookmark, ExternalLink, ChevronRight } from 'lucide-react';
import type { Project } from '../../data/projects';
import { siteConfig } from '../../data/config';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

/* ── Staggered content animation ───────────────────────────── */
const stagger: any = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const item: any = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  /* Escape key */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  /* Body scroll lock */
  useEffect(() => {
    document.body.style.overflow = project ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [project]);

  /* Scroll to top when a new project opens */
  useEffect(() => {
    if (project && scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* ── Backdrop ── */}
          <motion.div
            key="backdrop"
            className="bh-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* ── Full-screen panel slides in from right ── */}
          <motion.div
            key="panel"
            className="bh-panel"
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            ref={scrollRef}
          >
            {/* ════════════════════════════════════════════════ */}
            {/*  STICKY HEADER BAR (like Behance top bar)       */}
            {/* ════════════════════════════════════════════════ */}
            <div className="bh-topbar">
              <div className="bh-topbar-left">
                <span className="bh-topbar-owner">
                  <span className="bh-owner-avatar" style={{ background: project.coverBg }}>
                    {siteConfig.name[0]}
                  </span>
                  <span className="bh-owner-name">{siteConfig.fullName}</span>
                  <span className="bh-owner-dot">·</span>
                  <span className="bh-owner-role">Graphic Designer</span>
                </span>
              </div>

              <div className="bh-topbar-right">
                {/* Stats */}
                <span className="bh-stat">
                  <Eye size={13} /> {project.views ?? '1.2k'}
                </span>
                <span className="bh-stat">
                  <Heart size={13} /> {project.appreciations ?? '88'}
                </span>
                <button className="bh-btn-appreciate" data-hover="true">
                  <Heart size={14} strokeWidth={2} /> Appreciate
                </button>
                <button className="bh-btn-save" data-hover="true">
                  <Bookmark size={14} strokeWidth={2} />
                </button>
                <button
                  className="bh-close"
                  onClick={onClose}
                  aria-label="Close"
                  data-hover="true"
                >
                  <X size={16} strokeWidth={2} />
                </button>
              </div>
            </div>

            {/* ════════════════════════════════════════════════ */}
            {/*  SCROLLABLE CONTENT                             */}
            {/* ════════════════════════════════════════════════ */}
            <div className="bh-scroll">

              {/* ── Hero cover ── */}
              <div className="bh-hero" style={{ background: project.coverBg }}>
                <div className="bh-hero-num">{project.number}</div>
                <div className="bh-hero-overlay" />
              </div>

              {/* ── Project header ── */}
              <motion.div
                className="bh-project-header"
                variants={stagger}
                initial="hidden"
                animate="show"
              >
                <motion.div className="bh-header-left" variants={stagger}>
                  <motion.div variants={item} className="bh-cat-row">
                    <span className="bh-cat-pill" style={{ background: project.accentColor }}>
                      {project.categoryTag}
                    </span>
                    <span className="bh-cat-slash">/</span>
                    <span className="bh-cat-year">{project.year}</span>
                  </motion.div>

                  <motion.h1 variants={item} className="bh-project-title">
                    {project.title}
                  </motion.h1>

                  <motion.p variants={item} className="bh-project-tagline">
                    {project.tagline}
                  </motion.p>

                  <motion.p variants={item} className="bh-project-desc">
                    {project.description}
                  </motion.p>
                </motion.div>

                {/* ── Sidebar meta ── */}
                <motion.aside className="bh-sidebar" variants={stagger}>
                  <motion.div variants={item} className="bh-sidebar-section">
                    <h3 className="bh-sidebar-label">Designer</h3>
                    <div className="bh-sidebar-owner-row">
                      <span className="bh-sidebar-avatar" style={{ background: project.coverBg }} />
                      <div>
                        <p className="bh-sidebar-owner-name">{siteConfig.fullName}</p>
                        <p className="bh-sidebar-owner-role">Graphic & UI/UX Designer</p>
                      </div>
                    </div>
                  </motion.div>

                  {project.client && (
                    <motion.div variants={item} className="bh-sidebar-section">
                      <h3 className="bh-sidebar-label">Client</h3>
                      <p className="bh-sidebar-value">{project.client}</p>
                    </motion.div>
                  )}

                  <motion.div variants={item} className="bh-sidebar-section">
                    <h3 className="bh-sidebar-label">Year</h3>
                    <p className="bh-sidebar-value">{project.year}</p>
                  </motion.div>

                  <motion.div variants={item} className="bh-sidebar-section">
                    <h3 className="bh-sidebar-label">Category</h3>
                    <p className="bh-sidebar-value">{project.category}</p>
                  </motion.div>

                  {project.tools && project.tools.length > 0 && (
                    <motion.div variants={item} className="bh-sidebar-section">
                      <h3 className="bh-sidebar-label">Tools</h3>
                      <div className="bh-tags">
                        {project.tools.map(t => (
                          <span key={t} className="bh-tag">{t}</span>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {project.deliverables && project.deliverables.length > 0 && (
                    <motion.div variants={item} className="bh-sidebar-section">
                      <h3 className="bh-sidebar-label">Deliverables</h3>
                      <ul className="bh-deliverables">
                        {project.deliverables.map(d => (
                          <li key={d}>
                            <ChevronRight size={11} strokeWidth={2.5} />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}

                  <motion.div variants={item} className="bh-sidebar-section">
                    <a
                      href={`mailto:${siteConfig.email}?subject=Project Inquiry — ${project.title}`}
                      className="bh-contact-cta"
                      data-hover="true"
                    >
                      <ExternalLink size={13} /> Get in touch
                    </a>
                  </motion.div>
                </motion.aside>
              </motion.div>

              {/* ════════════════════════════════════════════════ */}
              {/*  PROJECT SECTIONS — Behance-style image panels  */}
              {/* ════════════════════════════════════════════════ */}
              {project.sections && project.sections.length > 0 && (
                <div className="bh-sections">
                  {project.sections.map((sec, i) => (
                    <motion.div
                      key={i}
                      className={`bh-section bh-section--${sec.type}`}
                      initial={{ opacity: 0, y: 32 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {sec.type === 'full' && (
                        <div
                          className="bh-mock-full"
                          style={{ background: sec.bg ?? project.coverBg }}
                        >
                          <span className="bh-mock-label">{sec.label}</span>
                          <div className="bh-mock-shimmer" />
                        </div>
                      )}

                      {sec.type === 'split' && (
                        <div className="bh-mock-split">
                          <div
                            className="bh-mock-split-left"
                            style={{ background: sec.bg ?? project.coverBg }}
                          >
                            <span className="bh-mock-label" style={{ color: sec.accent ?? '#fff' }}>
                              {sec.label}
                            </span>
                          </div>
                          <div
                            className="bh-mock-split-right"
                            style={{ background: project.coverBg, opacity: 0.6 }}
                          />
                        </div>
                      )}

                      {sec.type === 'text' && (
                        <div className="bh-mock-text-block">
                          <h3 className="bh-mock-text-label">{sec.label}</h3>
                          <p className="bh-mock-text-body">{sec.body}</p>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}

              {/* ════════════════════════════════════════════════ */}
              {/*  BOTTOM APPRECIATION BAR                        */}
              {/* ════════════════════════════════════════════════ */}
              <div className="bh-bottom-bar">
                <div className="bh-bottom-stats">
                  <span><Eye size={15} /> {project.views ?? '1.2k'} views</span>
                  <span><Heart size={15} /> {project.appreciations ?? '88'} appreciations</span>
                </div>
                <div className="bh-bottom-actions">
                  <button className="bh-btn-appreciate bh-btn-lg" data-hover="true">
                    <Heart size={15} strokeWidth={2} /> Appreciate
                  </button>
                  <button className="bh-btn-save bh-btn-lg" data-hover="true">
                    <Bookmark size={15} strokeWidth={2} /> Save
                  </button>
                </div>
              </div>

              {/* Footer */}
              <div className="bh-footer">
                <span>© {siteConfig.year} {siteConfig.fullName} · All rights reserved</span>
                <button className="bh-footer-close" onClick={onClose} data-hover="true">
                  Close project ↑
                </button>
              </div>

            </div>{/* end bh-scroll */}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
