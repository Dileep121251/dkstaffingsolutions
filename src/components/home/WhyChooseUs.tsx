import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiBarChart2,
  FiCheckCircle,
  FiHeadphones,
  FiLock,
  FiZap,
} from 'react-icons/fi';
import SectionTitle from '../common/SectionTitle';
import { staggerContainer, staggerItem } from '../../animations/variants';

const FEATURES = [
  {
    icon: <FiHeadphones />,
    title: 'Dedicated Support',
    description: 'A clear point of contact keeps your job search organized from resume positioning to interview follow-ups.',
    color: '#0E356E',
  },
  {
    icon: <FiZap />,
    title: 'Fast Communication',
    description: 'Quick updates, practical guidance, and timely coordination so opportunities keep moving without confusion.',
    color: '#FC6012',
  },
  {
    icon: <FiBarChart2 />,
    title: 'Application Tracking',
    description: 'You can see where your profile is being submitted, what is progressing, and what needs attention next.',
    color: '#0E356E',
  },
  {
    icon: <FiLock />,
    title: 'Transparent Process',
    description: 'Straightforward communication at every step, with no hidden surprises and no vague promises.',
    color: '#D84B08',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="dk-section why-staffing-section">
      <div className="dk-container">
        <div className="why-staffing-grid">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="why-staffing-copy"
          >
            <motion.div variants={staggerItem}>
              <SectionTitle
                label="Why DK IT Staffing"
                title="Personal Support for Your IT Career Move"
                highlight="IT Career"
                subtitle="A more guided way to search, apply, prepare, and move toward the right IT opportunities in the USA, UK, and India."
              />
            </motion.div>

            <div className="why-feature-list">
              {FEATURES.map((feature) => (
                <motion.div key={feature.title} variants={staggerItem} className="why-feature-row">
                  <div
                    className="why-feature-icon"
                    style={{
                      color: feature.color,
                      background: `${feature.color}18`,
                      borderColor: `${feature.color}36`,
                    }}
                  >
                    {feature.icon}
                  </div>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div variants={staggerItem} className="why-actions">
              <Link to="/apply">
                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: '0 8px 30px rgba(252,96,18,0.45)' }}
                  whileTap={{ scale: 0.97 }}
                  className="dk-btn dk-btn-primary"
                >
                  Start Your Journey <FiArrowRight />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="why-image-panel"
          >
            <img
              src="/images/recruiting-collaboration.webp"
              alt="Career support team guiding an IT candidate"
            />
            <div className="why-image-shade" />
            <div className="why-image-content">
              <span className="why-image-label">
                <FiCheckCircle /> Candidate-first process
              </span>
              <h3>Clear guidance from profile review to interview scheduling.</h3>
              <div className="why-image-stats">
                <span>USA, UK & India roles</span>
                <span>Resume marketing</span>
                <span>Interview support</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
