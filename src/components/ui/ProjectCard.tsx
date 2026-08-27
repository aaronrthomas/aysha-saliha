import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/projects';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index = 0 }) => {
  const [hovered, setHovered] = useState(false);

  const aspectMap = {
    full: '21 / 9',
    half: '4 / 3',
    portrait: '3 / 4',
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] as const }}
    >
      <Link
        to={`/work/${project.id}`}
        style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
        data-hover="true"
        aria-label={`View ${project.title}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Cover */}
        <div
          style={{
            position: 'relative',
            aspectRatio: aspectMap[project.layout],
            overflow: 'hidden',
            borderRadius: '3px',
            background: project.coverBg,
          }}
        >
          {/* Gradient bg with scale */}
          <motion.div
            style={{
              position: 'absolute', inset: 0,
              background: project.coverBg,
              display: 'flex',
              alignItems: 'flex-end',
              padding: '1.5rem 2rem',
            }}
            animate={{ scale: hovered ? 1.035 : 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
          >
            {/* Project number watermark */}
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(4rem, 14vw, 9rem)',
                lineHeight: 1,
                color: 'rgba(255,255,255,0.1)',
                letterSpacing: '-0.04em',
                userSelect: 'none',
              }}
            >
              {project.number}
            </span>
          </motion.div>

          {/* Hover overlay */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.28 }}
            style={{
              position: 'absolute', inset: 0,
              background: 'rgba(0,0,0,0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(255,255,255,0.93)',
                color: '#111',
                padding: '9px 22px',
                borderRadius: '100px',
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              View <ArrowUpRight size={11} strokeWidth={2.5} />
            </span>
          </motion.div>
        </div>

        {/* Meta */}
        <div style={{ marginTop: '1rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              gap: '0.75rem',
              marginBottom: '0.2rem',
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.1rem, 2.5vw, 1.35rem)',
                fontWeight: 400,
                letterSpacing: '-0.01em',
                color: 'var(--text)',
                transition: 'color 0.2s',
              }}
            >
              {project.title}
            </h3>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', flexShrink: 0 }}>
              {project.year}
            </span>
          </div>
          <p style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            {project.category}
          </p>
        </div>
      </Link>
    </motion.article>
  );
};

export default ProjectCard;
