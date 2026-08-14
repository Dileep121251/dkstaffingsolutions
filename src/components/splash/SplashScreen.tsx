import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  onComplete: () => void;
}

const ORBITS = [0, 1, 2];

export default function SplashScreen({ onComplete }: Props) {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(onComplete, reducedMotion ? 450 : 3000);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        key="brand-intro"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="brand-splash"
        aria-label="DK IT Staffing Solutions"
      >
        <motion.div
          className="brand-splash-panel brand-splash-panel-left"
          initial={{ x: 0 }}
          animate={{ x: '-102%' }}
          transition={{ delay: 2.25, duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        />
        <motion.div
          className="brand-splash-panel brand-splash-panel-right"
          initial={{ x: 0 }}
          animate={{ x: '102%' }}
          transition={{ delay: 2.25, duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        />

        <div className="brand-splash-grid" />
        <motion.div
          className="brand-splash-glow"
          animate={{ scale: [0.8, 1.12, 0.95], opacity: [0.35, 0.7, 0.35] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          className="brand-splash-content"
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="brand-splash-logo-wrap">
            {ORBITS.map((orbit) => (
              <motion.span
                key={orbit}
                className={`brand-splash-orbit orbit-${orbit + 1}`}
                initial={{ scale: 0.55, opacity: 0 }}
                animate={{ scale: [0.72, 1.14, 1.35], opacity: [0, 0.42, 0] }}
                transition={{ delay: 0.28 + orbit * 0.18, duration: 1.65, repeat: Infinity, repeatDelay: 0.35 }}
              />
            ))}
            <motion.div
              className="brand-splash-logo-card"
              initial={{ rotateY: -80, y: 20 }}
              animate={{ rotateY: 0, y: 0 }}
              transition={{ delay: 0.12, duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src="/brand/dk-logo.png" alt="DK IT Staffing Solutions logo" />
            </motion.div>
          </div>

          <motion.div
            className="brand-splash-copy"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72, duration: 0.62 }}
          >
            <span>DK IT STAFFING SOLUTIONS</span>
            <h1>Connecting talent with opportunity</h1>
          </motion.div>

          <div className="brand-splash-progress" aria-hidden="true">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.85, duration: 1.4, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
