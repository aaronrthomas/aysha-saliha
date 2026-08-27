import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '../../data/projects';
import { useTheme } from '../../context/ThemeContext';

interface IndexViewProps {
  projects: Project[];
}

const IndexView: React.FC<IndexViewProps> = ({ projects }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div ref={containerRef} onMouseMove={handleMouseMove}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${isDark ? '#2A2A28' : '#DCDCDC'}` }}>
            {['#', 'Project', 'Discipline', 'Year'].map(h => (
              <th
                key={h}
                style={{
                  textAlign: 'left',
                  padding: '0.75rem 0',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: isDark ? '#555' : '#999',
                  paddingRight: '2rem',
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => {
            const isHovered = hoveredId === project.id;
            return (
              <tr
                key={project.id}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  borderBottom: `1px solid ${isDark ? '#1A1A18' : '#EBEBEB'}`,
                  cursor: 'none',
                  transition: 'background 0.15s ease',
                  background: isHovered ? (isDark ? '#181816' : '#EFEFED') : 'transparent',
                }}
              >
                <td style={{ padding: '1.25rem 2rem 1.25rem 0', width: '4rem' }}>
                  <span style={{ fontSize: '11px', color: isDark ? '#444' : '#BDBDBD', fontWeight: 500, letterSpacing: '0.04em' }}>
                    {project.number}
                  </span>
                </td>
                <td style={{ padding: '1.25rem 2rem 1.25rem 0' }} data-cursor="view">
                  <Link
                    to={`/work/${project.id}`}
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <motion.span
                      animate={{ x: isHovered ? 6 : 0 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        display: 'block',
                        fontSize: 'clamp(1rem, 2vw, 1.125rem)',
                        fontWeight: 500,
                        letterSpacing: '-0.01em',
                        color: isDark ? '#F0F0EE' : '#111111',
                      }}
                    >
                      {project.title}
                    </motion.span>
                  </Link>
                </td>
                <td style={{ padding: '1.25rem 2rem 1.25rem 0' }}>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 500,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: isDark ? '#555' : '#999',
                    }}
                  >
                    {project.category[0]}
                  </span>
                </td>
                <td style={{ padding: '1.25rem 0' }}>
                  <span style={{ fontSize: '11px', color: isDark ? '#444' : '#BDBDBD', letterSpacing: '0.04em' }}>
                    {project.year}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Floating preview image on hover */}
      <AnimatePresence>
        {hoveredId && (() => {
          const project = projects.find(p => p.id === hoveredId);
          if (!project) return null;
          return (
            <motion.div
              key={hoveredId}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'fixed',
                left: mousePos.x + 20,
                top: mousePos.y - 80,
                width: '200px',
                height: '140px',
                background: project.coverBg,
                borderRadius: '4px',
                pointerEvents: 'none',
                zIndex: 50,
                boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                overflow: 'hidden',
              }}
            >
              <div style={{
                position: 'absolute',
                bottom: '10px',
                left: '12px',
                fontSize: '1.5rem',
                fontWeight: 800,
                color: 'rgba(255,255,255,0.15)',
                letterSpacing: '-0.05em',
              }}>
                {project.number}
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
};

export default IndexView;
