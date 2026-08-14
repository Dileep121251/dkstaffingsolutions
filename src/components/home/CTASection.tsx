import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

export default function CTASection() {
  return (
    <section className="dk-section home-cta-section" style={{ background: 'linear-gradient(180deg, #121827 0%, var(--dk-primary) 100%)', overflow: 'hidden' }}>
      <div className="dk-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            background: 'linear-gradient(135deg, rgba(252,96,18,0.12) 0%, rgba(20,63,117,0.08) 100%)',
            border: '1px solid rgba(252,96,18,0.25)',
            borderRadius: 'var(--dk-radius-xl)',
            padding: 'clamp(40px, 6vw, 80px) clamp(24px, 6vw, 80px)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Background glow */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400, height: 400, borderRadius: '50%',
            background: 'rgba(252,96,18,0.08)', filter: 'blur(60px)',
            pointerEvents: 'none',
          }} />

          {/* Top gradient border */}
          <div style={{
            position: 'absolute', top: 0, left: '10%', right: '10%', height: 2,
            background: 'linear-gradient(90deg, transparent, rgba(252,96,18,0.7), rgba(20,63,117,0.7), transparent)',
          }} />

          <div style={{ position: 'relative' }}>
            <div className="badge-glass" style={{ marginBottom: 20, display: 'inline-flex' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FC6012' }} />
              Ready to Start?
            </div>

            <h2 style={{
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              fontWeight: 900, color: '#fff',
              fontFamily: "'Space Grotesk',sans-serif",
              letterSpacing: 0,
              marginBottom: 20,
              lineHeight: 1.2,
            }}>
              Let Us Help You Connect With{' '}
              <span style={{
                background: 'linear-gradient(90deg, #FF7A2F, #143F75)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>
                <br />Your Next IT Role
              </span>
            </h2>

            <p style={{
              fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
              color: 'rgba(255,255,255,0.6)', lineHeight: 1.7,
              maxWidth: 560, margin: '0 auto 36px',
            }}>
              Join thousands of IT professionals who have trusted DK IT Staffing Solutions for expert job application support, resume marketing, and personalized career guidance.
            </p>

            <div className="home-cta-actions">
              <Link to="/apply">
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: '0 12px 40px rgba(252,96,18,0.6)' }}
                  whileTap={{ scale: 0.97 }}
                  className="dk-btn dk-btn-primary dk-btn-lg"
                >
                  Apply Now <FiArrowRight />
                </motion.button>
              </Link>
              <Link to="/consultation">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="dk-btn dk-btn-outline dk-btn-lg"
                >
                  Book Free Consultation
                </motion.button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
