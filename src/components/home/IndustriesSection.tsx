import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import {
  FiBriefcase,
  FiCheckCircle,
  FiCompass,
  FiFileText,
  FiGlobe,
  FiMapPin,
  FiMessageCircle,
  FiShield,
  FiTarget,
  FiTrendingUp,
  FiUserCheck,
  FiUsers,
} from 'react-icons/fi';
import { staggerContainer, staggerItem } from '../../animations/variants';

const CANDIDATE_PATHS = [
  {
    icon: <FiCompass />,
    number: '01',
    title: 'Early-Career Launch',
    description: 'Structured support for graduates and professionals preparing for their first focused technology job search.',
    color: '#FF8A45',
    details: ['Role direction', 'Project positioning', 'Recruiter-ready profile'],
  },
  {
    icon: <FiTrendingUp />,
    number: '02',
    title: 'Next-Level Career Move',
    description: 'Sharper positioning for experienced professionals targeting stronger titles, teams, and responsibilities.',
    color: '#FC6012',
    details: ['Experience framing', 'Target-role clarity', 'Market-fit messaging'],
  },
  {
    icon: <FiShield />,
    number: '03',
    title: 'Work-Authorization Aware Search',
    description: 'A practical search plan that clearly reflects eligibility, sponsorship needs, timing, and preferred work arrangements.',
    color: '#6B86A9',
    details: ['Eligibility clarity', 'Sponsorship preference', 'Search timing'],
  },
  {
    icon: <FiGlobe />,
    number: '04',
    title: 'USA, UK & India Market Transition',
    description: 'Resume, CV, and recruiter communication adjusted to the expectations of the candidate’s target market.',
    color: '#FF7A2F',
    details: ['Local format', 'Location targeting', 'Recruiter communication'],
  },
];

const SEARCH_SIGNALS = [
  { icon: <FiFileText />, label: 'Resume or CV format' },
  { icon: <FiMapPin />, label: 'Target locations' },
  { icon: <FiBriefcase />, label: 'Role and work type' },
  { icon: <FiUserCheck />, label: 'Eligibility details' },
  { icon: <FiMessageCircle />, label: 'Interview communication' },
  { icon: <FiTarget />, label: 'Search priorities' },
];

export default function IndustriesSection() {
  return (
    <section className="dk-section candidate-focus-section">
      <div className="dk-container">
        <div className="candidate-focus-heading">
          <span className="candidate-focus-label">Candidate Focus</span>
          <h2>Support shaped around where each candidate is starting.</h2>
          <p>
            DK IT Staffing builds a more relevant search plan by considering career stage, target market, work authorization, location, and the kind of opportunity the candidate wants next.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="candidate-focus-layout"
        >
          <motion.div variants={staggerItem} className="candidate-focus-summary">
            <div className="candidate-focus-summary-icon"><FiUsers /></div>
            <span>One process, personalized direction</span>
            <h3>A job search should reflect the person behind the profile.</h3>
            <p>
              We use the same disciplined process for every candidate, but the direction changes based on experience, goals, market, and practical constraints.
            </p>
            <div className="candidate-focus-proof">
              <span><FiCheckCircle /> Clear starting point</span>
              <span><FiCheckCircle /> Focused search criteria</span>
              <span><FiCheckCircle /> Consistent progress updates</span>
            </div>
          </motion.div>

          <div className="candidate-focus-paths">
            {CANDIDATE_PATHS.map((path) => (
              <motion.article
                key={path.title}
                variants={staggerItem}
                whileHover={{ y: -5 }}
                className="candidate-focus-card"
                style={{ '--focus-color': path.color } as CSSProperties}
              >
                <div className="candidate-focus-card-top">
                  <span>{path.number}</span>
                  <div>{path.icon}</div>
                </div>
                <h3>{path.title}</h3>
                <p>{path.description}</p>
                <div className="candidate-focus-details">
                  {path.details.map((detail) => <span key={detail}>{detail}</span>)}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="candidate-focus-signals"
        >
          {SEARCH_SIGNALS.map((item) => (
            <span key={item.label}>{item.icon}{item.label}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
