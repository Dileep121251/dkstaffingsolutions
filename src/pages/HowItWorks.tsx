import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { PROCESS_STEPS } from '../utils/constants';

export default function HowItWorks() {
  return (
    <div className="dk-page-bg">
      {/* Hero */}
      <section className="dk-page-hero">
        <div className="dk-blob dk-blob-blue" style={{ width: 400, height: 400, top: -100, left: -100 }} />
        <div className="dk-container" style={{ position: 'relative' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge-glass" style={{ display: 'inline-flex', marginBottom: 20 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FC6012' }} />
              Simple, Transparent Process
            </span>
            <h1 style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900,
              fontFamily: "'Space Grotesk',sans-serif", letterSpacing: '-0.02em',
              color: '#fff', marginBottom: 20, lineHeight: 1.15,
            }}>
              How It{' '}
              <span style={{ background: 'linear-gradient(90deg, #FF7A2F, #143F75)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Works
              </span>
            </h1>
            <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', color: 'rgba(255,255,255,0.6)', maxWidth: 580, margin: '0 auto', lineHeight: 1.7 }}>
              A proven, structured process designed to maximize your IT job opportunities from day one.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="dk-section" style={{ paddingTop: 40 }}>
        <div className="dk-container">
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            {PROCESS_STEPS.map((step, i) => (
              <div key={step.step}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}
                >
                  {/* Step Number */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      style={{
                        width: 56, height: 56, borderRadius: '50%',
                        background: 'linear-gradient(135deg, #FC6012, #143F75)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1rem', fontWeight: 800, color: '#fff',
                        fontFamily: "'Space Grotesk',sans-serif",
                        boxShadow: '0 4px 20px rgba(252,96,18,0.4)',
                        flexShrink: 0,
                      }}
                    >
                      {step.step}
                    </motion.div>
                    {i < PROCESS_STEPS.length - 1 && (
                      <div style={{
                        width: 2, height: 60, marginTop: 8,
                        background: 'linear-gradient(180deg, rgba(252,96,18,0.5), rgba(20,63,117,0.3))',
                      }} />
                    )}
                  </div>

                  {/* Content */}
                  <div style={{ paddingBottom: i < PROCESS_STEPS.length - 1 ? 0 : 0, paddingTop: 12 }}>
                    <span style={{
                      fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      background: 'linear-gradient(90deg, #FF7A2F, #FC6012)',
                      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                      display: 'block', marginBottom: 4,
                    }}>
                      Step {step.step}
                    </span>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff', marginBottom: 8 }}>
                      {step.title}
                    </h3>
                    <p style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, fontSize: '0.9rem', marginBottom: i < PROCESS_STEPS.length - 1 ? 32 : 0 }}>
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              textAlign: 'center', marginTop: 64,
              padding: '48px',
              background: 'linear-gradient(135deg, rgba(252,96,18,0.1), rgba(20,63,117,0.06))',
              border: '1px solid rgba(252,96,18,0.2)',
              borderRadius: 'var(--dk-radius-xl)',
            }}
          >
            <h3 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 800, color: '#fff', marginBottom: 16, fontFamily: "'Space Grotesk',sans-serif" }}>
              Ready to Begin Your Journey?
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: 28, maxWidth: 480, margin: '0 auto 28px' }}>
              Submit your resume today and let our expert team start working on your behalf.
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/apply">
                <motion.button whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(252,96,18,0.5)' }} className="dk-btn dk-btn-primary dk-btn-lg">
                  Apply Now <FiArrowRight />
                </motion.button>
              </Link>
              <Link to="/consultation">
                <motion.button whileHover={{ scale: 1.04 }} className="dk-btn dk-btn-outline dk-btn-lg">
                  Book Consultation
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
