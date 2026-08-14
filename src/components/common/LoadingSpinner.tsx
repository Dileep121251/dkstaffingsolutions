import { motion } from 'framer-motion';

export default function LoadingSpinner() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--dk-primary)',
      }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
        style={{
          width: 44,
          height: 44,
          borderRadius: '50%',
          border: '3px solid rgba(252,96,18,0.2)',
          borderTopColor: 'var(--dk-blue)',
        }}
      />
    </div>
  );
}
