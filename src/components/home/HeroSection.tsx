import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiPlay, FiCheckCircle } from 'react-icons/fi';
import { staggerContainer, staggerItem } from '../../animations/variants';

const TRUST_BADGES = [
  'Expert Recruiting Team',
  'Personalized Career Support',
  'Resume Marketing',
  'Interview Coordination',
];

export default function HeroSection() {
  return (
    <section
      className="home-hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 30% 50%, rgba(252,96,18,0.12) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(252,96,18,0.1) 0%, transparent 50%), var(--dk-primary)',
        paddingTop: 140,
      }}
    >
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 70%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <motion.div
        className="dk-blob dk-blob-blue dk-blob-morph"
        style={{ width: 500, height: 500, top: '-10%', right: '-5%' }}
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="dk-blob"
        style={{ width: 340, height: 340, bottom: '8%', left: '-6%', borderRadius: '50%', opacity: 0.1, background: '#FC6012' }}
        animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="dk-container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="row align-items-center">
          <div className="col-12 col-xl-7">
            <motion.div variants={staggerContainer} initial="hidden" animate="visible">
              <motion.div variants={staggerItem} style={{ marginBottom: 24 }}>
                <span className="badge-glass">
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FC6012', display: 'inline-block' }} />
                  IT Career Placement in USA, UK & India
                </span>
              </motion.div>

              <motion.h1
                variants={staggerItem}
                className="hero-headline"
                style={{
                  fontWeight: 900,
                  lineHeight: 1.04,
                  letterSpacing: 0,
                  color: '#fff',
                  fontFamily: "'Space Grotesk', sans-serif",
                  marginBottom: 24,
                }}
              >
                <span className="hero-headline-line" style={{ fontSize: 'clamp(2.85rem, 4.6vw, 4.8rem)', lineHeight: 1.02 }}>
                  Helping You Reach <span className="hero-headline-accent">Top</span>
                </span>
                <span className="hero-headline-line" style={{ fontSize: 'clamp(2.45rem, 3.9vw, 4.05rem)', lineHeight: 1.02 }}>
                  <span className="hero-headline-accent">IT Opportunities</span> in the
                </span>
                <span className="hero-headline-line" style={{ fontSize: 'clamp(2.2rem, 3.4vw, 3.5rem)', lineHeight: 1.02 }}>USA, UK & India</span>
              </motion.h1>

              <motion.p
                variants={staggerItem}
                style={{
                  fontSize: '1.08rem',
                  color: 'rgba(255,255,255,0.68)',
                  lineHeight: 1.7,
                  maxWidth: 580,
                  marginBottom: 36,
                }}
              >
                Expert job application support, professional resume marketing, and dedicated recruiters - working on your behalf to maximize every career opportunity.
              </motion.p>

              <motion.div
                variants={staggerItem}
                className="hero-actions"
                style={{ marginBottom: 40 }}
              >
                <div className="hero-action-pair">
                  <Link to="/apply">
                    <motion.button
                      whileHover={{ scale: 1.03, boxShadow: '0 12px 40px rgba(252,96,18,0.6)' }}
                      whileTap={{ scale: 0.97 }}
                      className="dk-btn dk-btn-primary dk-btn-lg dk-btn-ripple"
                    >
                      Apply Now <FiArrowRight />
                    </motion.button>
                  </Link>
                  <Link to="/consultation">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="dk-btn dk-btn-outline dk-btn-lg"
                    >
                      Book Consultation
                    </motion.button>
                  </Link>
                </div>
                <Link to="/how-it-works" className="hero-action-secondary">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="dk-btn dk-btn-glass dk-btn-lg"
                  >
                    <FiPlay size={14} /> Watch Process
                  </motion.button>
                </Link>
              </motion.div>

              <motion.div
                variants={staggerItem}
                style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}
              >
                {TRUST_BADGES.map((b) => (
                  <div key={b} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'rgba(255,255,255,0.62)' }}>
                    <FiCheckCircle size={13} style={{ color: '#FC6012', flexShrink: 0 }} />
                    {b}
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          <div className="col-12 col-xl-5 d-none d-xl-flex justify-content-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hero-visual-panel"
            >
              <div className="hero-image-frame">
                <img
                  src="/images/it-staffing-team.webp"
                  alt="Recruiting team supporting IT candidates"
                />
                <div className="hero-image-overlay" />
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          style={{ marginTop: 80 }}
        >
          <p style={{ textAlign: 'center', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.34)', marginBottom: 24 }}>
            Candidates Placed at Leading Companies
          </p>
          <div style={{ overflow: 'hidden', position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 48 }} className="logos-scroll">
              {['Microsoft', 'Amazon', 'Google', 'IBM', 'Oracle', 'Salesforce', 'SAP', 'Accenture', 'Deloitte', 'Capgemini', 'TCS', 'Infosys', 'Cognizant', 'Wipro', 'HCL'].map((logo) => (
                <div key={logo} style={{
                  color: 'rgba(255,255,255,0.28)', fontSize: '0.95rem', fontWeight: 700,
                  letterSpacing: '0.05em', whiteSpace: 'nowrap', flexShrink: 0,
                  fontFamily: "'Space Grotesk',sans-serif",
                }}>
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, lineHeight: 0 }}>
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width: '100%', height: 60, display: 'block' }}>
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="var(--dk-primary)" />
        </svg>
      </div>

      <style>{`
        @keyframes scrollLogos {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .logos-scroll {
          animation: scrollLogos 25s linear infinite;
          width: max-content;
        }
      `}</style>
    </section>
  );
}
