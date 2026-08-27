import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../../data/config';

interface LoadingScreenProps {
  onComplete: () => void;
}

const DURATION_MS = 2600; // total loading time before exit begins

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'exit'>('loading');
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);

  /* ── Animated counter 0 → 100 over DURATION_MS ── */
  useEffect(() => {
    startRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      const progress = Math.min(elapsed / DURATION_MS, 1);
      // Ease-out quad so it slows near 100
      const eased = 1 - Math.pow(1 - progress, 2.4);
      setCount(Math.floor(eased * 100));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setCount(100);
        // Short pause at 100 before exit
        setTimeout(() => setPhase('exit'), 320);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {phase === 'loading' && (
        <motion.div
          key="loader"
          className="ls-root"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* ── Animated noise / grain texture overlay ── */}
          <div className="ls-grain" />

          {/* ── Top bar: site label + tagline ── */}
          <motion.div
            className="ls-topbar"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="ls-site-name">{siteConfig.brandName}</span>
            <span className="ls-tagline">Portfolio {siteConfig.year}</span>
          </motion.div>

          {/* ── Centre: big animated name ── */}
          <div className="ls-centre">
            {/* Line 1 — "I'm" fades right */}
            <div className="ls-name-line" style={{ overflow: 'hidden' }}>
              <motion.span
                className="ls-name-word ls-name-word--light"
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                I'm
              </motion.span>
            </div>

            {/* Line 2 — "Aysha" in serif italic */}
            <div className="ls-name-line" style={{ overflow: 'hidden' }}>
              <motion.span
                className="ls-name-word ls-name-word--serif"
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                Aysha
              </motion.span>
            </div>

            {/* Line 3 — "Saliha." */}
            <div className="ls-name-line" style={{ overflow: 'hidden' }}>
              <motion.span
                className="ls-name-word ls-name-word--bold"
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              >
                Saliha<span className="ls-dot">.</span>
              </motion.span>
            </div>

            {/* Subtitle */}
            <motion.p
              className="ls-subtitle"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
            >
              Graphic Designer &amp; UI/UX Designer
            </motion.p>
          </div>

          {/* ── Bottom bar: progress + counter ── */}
          <motion.div
            className="ls-bottom"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Progress track */}
            <div className="ls-track">
              <motion.div
                className="ls-bar"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: count / 100 }}
                style={{ transformOrigin: 'left' }}
                transition={{ duration: 0.12, ease: 'linear' }}
              />
            </div>

            <div className="ls-bottom-row">
              <span className="ls-location">{siteConfig.location}</span>
              <span className="ls-counter">{String(count).padStart(3, '0')}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
