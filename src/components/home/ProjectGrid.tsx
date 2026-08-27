import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Project } from '../../data/projects';
import ProjectCard from './ProjectCard';

interface ProjectGridProps {
  projects: Project[];
}

const ProjectGrid: React.FC<ProjectGridProps> = ({ projects }) => {
  // Build rows: pair up half-layout projects, give full-width to 'full' layout
  const rows: Array<{ type: 'full'; project: Project } | { type: 'pair'; left: Project; right: Project } | { type: 'single'; project: Project }> = [];

  let i = 0;
  while (i < projects.length) {
    const p = projects[i];
    if (p.layout === 'full') {
      rows.push({ type: 'full', project: p });
      i++;
    } else {
      // 'half' layout — pair with next
      const next = projects[i + 1];
      if (next && next.layout !== 'full') {
        rows.push({ type: 'pair', left: p, right: next });
        i += 2;
      } else {
        rows.push({ type: 'single', project: p });
        i++;
      }
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
      <AnimatePresence mode="wait">
        {rows.map((row) => {
          if (row.type === 'full') {
            return (
              <motion.div
                key={row.project.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <ProjectCard project={row.project} layout="full" />
              </motion.div>
            );
          }
          if (row.type === 'pair') {
            const leftIsPortrait = false;
            return (
              <motion.div
                key={`${row.left.id}-${row.right.id}`}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: leftIsPortrait ? '0.6fr 1fr' : '1fr 1fr',
                  gap: '2rem',
                  alignItems: 'start',
                }}
                className="project-grid-pair"
              >
                <ProjectCard project={row.left} layout={row.left.layout} />
                <div style={{ paddingTop: leftIsPortrait ? '4rem' : 0 }}>
                  <ProjectCard project={row.right} layout={row.right.layout} />
                </div>
              </motion.div>
            );
          }
          // single (usually last item)
          return (
            <motion.div
              key={row.project.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{ maxWidth: '50%' }}
              className="project-grid-single"
            >
              <ProjectCard project={row.project} layout="half" />
            </motion.div>
          );
        })}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .project-grid-pair {
            grid-template-columns: 1fr !important;
          }
          .project-grid-pair > div {
            padding-top: 0 !important;
          }
          .project-grid-single {
            max-width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ProjectGrid;
