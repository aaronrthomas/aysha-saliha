import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Project } from '../../data/projects';

interface ProjectCardProps {
  project: Project;
  layout?: 'half' | 'full' | 'portrait';
}

const categoryIcons: Record<string, string> = {
  'brand-design':    '✦',
  'visual-identity': '◎',
  'social-media':    '◈',
  'ui-ux':           '⊕',
  'graphic':         '❋',
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project, layout = 'half' }) => {
  const [hovered, setHovered] = useState(false);
  const aspectRatio = layout === 'portrait' ? '3/4' : layout === 'full' ? '16/7' : '3/2';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{ width: '100%' }}
    >
      <Link
        to={`/work/${project.id}`}
        className="project-card-ref"
        aria-label={`View ${project.title} project`}
        data-hover="true"
        style={{ display: 'flex' }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Card header */}
        <div className="project-card-header">
          <span className="project-card-icon">
            {categoryIcons[project.tags[0]] ?? '◆'}
          </span>
          <span className="project-card-name">{project.title}</span>
        </div>

        {/* Cover */}
        <div className="project-card-cover" style={{ aspectRatio }}>
          <motion.div
            className="project-card-cover-inner"
            style={{
              background: project.coverBg,
              aspectRatio: 'inherit',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            animate={{ scale: hovered ? 1.04 : 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span style={{
              fontSize: 'clamp(3rem, 8vw, 5.5rem)',
              fontWeight: 700,
              color: 'rgba(255,255,255,0.08)',
              letterSpacing: '-0.04em',
              userSelect: 'none',
            }}>
              {project.number}
            </span>
          </motion.div>
          <span className="project-hover-tag">↗ View project</span>
        </div>

        {/* Body */}
        <div className="project-card-body">
          <h3 className="project-card-h3">{project.tagline}</h3>
          <p className="project-card-desc">
            {project.description.slice(0, 110)}{project.description.length > 110 ? '…' : ''}
          </p>
        </div>

        {/* Footer */}
        <p className="project-card-footer">
          {project.category}, {project.year}
        </p>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;
