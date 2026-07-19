import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiFileText, FiSend, FiLinkedin, FiBarChart2, FiCalendar, FiTrendingUp
} from 'react-icons/fi';
import SectionTitle from '../common/SectionTitle';
import { staggerContainer, staggerItem } from '../../animations/variants';

const SERVICES = [
  { icon: <FiFileText />, title: 'Resume Review & Enhancement', description: 'Expert optimization of your resume to stand out to recruiters and pass ATS systems with ease.', color: '#D84B08' },
  { icon: <FiSend />, title: 'Job Application Management', description: 'Our team applies to hundreds of relevant positions on your behalf, maximizing your reach across the market.', color: '#0E356E' },
  { icon: <FiTrendingUp />, title: 'Resume Marketing', description: 'Strategic distribution of your optimized resume to our extensive network of employers and recruiters.', color: '#143F75' },
  { icon: <FiLinkedin />, title: 'LinkedIn Optimization', description: 'Complete overhaul of your LinkedIn profile to attract recruiters and improve visibility in talent searches.', color: '#0E356E' },
  { icon: <FiBarChart2 />, title: 'Application Tracking', description: 'Full transparency into every application with status updates, company details, and progress reports.', color: '#143F75' },
  { icon: <FiCalendar />, title: 'Career Consultation', description: 'One-on-one strategic sessions to define your career path and target the most relevant opportunities.', color: '#D84B08' },
];

export default function ServicesPreview() {
  return (
    <section className="dk-section home-services-section">
      <div className="dk-container">
        <div className="home-services-heading" style={{ textAlign: 'center', marginBottom: 60 }}>
          <SectionTitle
            label="What We Offer"
            title="Comprehensive Career Support"
            highlight="Career Support"
            subtitle="From resume optimization to interview coordination — we provide end-to-end support to maximize your IT career opportunities."
            centered
          />
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
            gap: 20,
          }}
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.title}
              variants={staggerItem}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              <div className="glass-card dk-shimmer-card" style={{ padding: '28px 24px', height: '100%', position: 'relative' }}>
                {/* Top accent line */}
                <div style={{
                  position: 'absolute', top: 0, left: 24, right: 24, height: 2,
                  background: `linear-gradient(90deg, ${service.color}60, transparent)`,
                  borderRadius: '0 0 2px 2px',
                }} />
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                    background: `${service.color}18`,
                    border: `1px solid ${service.color}35`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.2rem', color: service.color,
                  }}>
                    {service.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff', marginBottom: 8, lineHeight: 1.3 }}>
                      {service.title}
                    </h3>
                    <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, margin: 0 }}>
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <Link to="/services">
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 8px 30px rgba(252,96,18,0.45)' }}
              whileTap={{ scale: 0.97 }}
              className="dk-btn dk-btn-primary"
            >
              View All Services
            </motion.button>
          </Link>
        </div>
      </div>
    </section>
  );
}
