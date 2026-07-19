import { motion } from 'framer-motion';

interface SectionTitleProps {
  label?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionTitle({ label, title, highlight, subtitle, centered = false, light = false }: SectionTitleProps) {
  const titleParts = highlight ? title.split(highlight) : [title];

  return (
    <div style={{ textAlign: centered ? 'center' : 'left', marginBottom: 16 }}>
      {label && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="badge-glass"
          style={{ marginBottom: 16, display: 'inline-flex' }}
        >
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--dk-cyan-light)', display: 'inline-block' }} />
          {label}
        </motion.div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="dk-section-title"
        style={{ color: light ? '#fff' : 'var(--dk-text-primary)' }}
      >
        {highlight ? (
          <>
            {titleParts[0]}
            <span className="dk-gradient-text">{highlight}</span>
            {titleParts[1]}
          </>
        ) : title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="dk-section-subtitle"
          style={{ margin: centered ? '0 auto' : 0 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
