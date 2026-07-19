import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';

const VISUALS = [
  {
    image: '/images/candidate-guidance.webp',
    label: 'Career Consultation',
    alt: 'Recruiter guiding a candidate through career planning',
  },
  {
    image: '/images/it-staffing-team.webp',
    label: 'Application Coordination',
    alt: 'Professional staffing team coordinating candidate opportunities',
  },
  {
    image: '/images/recruiting-collaboration.webp',
    label: 'Resume Marketing',
    alt: 'Recruiting specialists collaborating on candidate profiles',
  },
];

export default function CareerVisualStrip() {
  return (
    <section className="career-visual-section" aria-label="DK IT Staffing career support">
      <div className="dk-container">
        <div className="career-visual-grid">
          {VISUALS.map((visual, index) => (
            <motion.figure
              key={visual.label}
              className={`career-visual-card career-visual-card-${index + 1}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.58, delay: index * 0.1 }}
              whileHover={{ y: -7 }}
            >
              <img src={visual.image} alt={visual.alt} loading="lazy" />
              <span className="career-visual-shade" />
              <figcaption>
                <span>{visual.label}</span>
                <FiArrowUpRight />
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
