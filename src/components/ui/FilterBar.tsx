import React from 'react';
import { motion } from 'framer-motion';
import type { FilterTag } from '../../data/projects';

interface FilterBarProps {
  active: FilterTag;
  onChange: (tag: FilterTag) => void;
}

const filters: { label: string; value: FilterTag }[] = [
  { label: 'All', value: 'all' },
  { label: 'Branding', value: 'brand-design' },
  { label: 'Visual Identity', value: 'visual-identity' },
  { label: 'Social Media', value: 'social-media' },
  { label: 'UI/UX', value: 'ui-ux' },
  { label: 'Graphic', value: 'graphic' },
];

const FilterBar: React.FC<FilterBarProps> = ({ active, onChange }) => {
  return (
    <div
      role="tablist"
      aria-label="Filter projects"
      style={{
        display: 'flex',
        gap: '0.5rem',
        flexWrap: 'wrap',
      }}
    >
      {filters.map(f => {
        const isActive = f.value === active;
        return (
          <button
            key={f.value}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(f.value)}
            data-hover="true"
            style={{
              position: 'relative',
              background: isActive ? 'var(--ink)' : 'none',
              border: `1px solid ${isActive ? 'var(--ink)' : 'var(--border)'}`,
              padding: '7px 18px',
              borderRadius: '100px',
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: isActive ? '#fff' : 'var(--stone)',
              cursor: 'none',
              transition: 'color 0.2s, border-color 0.2s, background 0.2s',
            }}
            onMouseEnter={e => {
              if (!isActive) {
                (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--ink)';
                (e.currentTarget as HTMLButtonElement).style.color = 'var(--ink)';
              }
            }}
            onMouseLeave={e => {
              if (!isActive) {
                (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)';
                (e.currentTarget as HTMLButtonElement).style.color = 'var(--stone)';
              }
            }}
          >
            {isActive && (
              <motion.span
                layoutId="filter-pill"
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '100px',
                  background: 'var(--text)',
                  zIndex: -1,
                }}
                transition={{ type: 'spring', stiffness: 380, damping: 38 }}
              />
            )}
            <span style={{ position: 'relative', zIndex: 1, color: isActive ? 'var(--bg)' : 'inherit' }}>
              {f.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default FilterBar;
