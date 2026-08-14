import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCheck, FiMessageCircle } from 'react-icons/fi';
import { staggerContainer, staggerItem } from '../animations/variants';
import { PRICING_PLANS } from '../utils/constants';

const ICONS: Record<string, string> = { FaRocket: '🚀', FaStar: '⭐', FaCrown: '👑', FaBuilding: '🏢' };

export default function Pricing() {
  return (
    <div className="dk-page-bg">
      {/* Hero */}
      <section className="dk-page-hero">
        <div className="dk-blob dk-blob-blue" style={{ width: 400, height: 400, top: -100, right: -50, opacity: 0.08 }} />
        <div className="dk-container" style={{ position: 'relative' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge-glass" style={{ display: 'inline-flex', marginBottom: 20 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FC6012' }} />
              Flexible Plans
            </span>
            <h1 style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900,
              fontFamily: "'Space Grotesk',sans-serif", letterSpacing: '-0.02em',
              color: '#fff', marginBottom: 20, lineHeight: 1.15,
            }}>
              Service{' '}
              <span style={{ background: 'linear-gradient(90deg, #FF7A2F, #143F75)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Plans
              </span>
            </h1>
            <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', color: 'rgba(255,255,255,0.6)', maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
              Transparent service packages tailored to different stages of your IT career journey. Contact us for personalized pricing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="dk-section" style={{ paddingTop: 40 }}>
        <div className="dk-container">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 20,
              alignItems: 'stretch',
            }}
          >
            {PRICING_PLANS.map((plan) => (
              <motion.div
                key={plan.name}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                style={{ position: 'relative' }}
              >
                {plan.badge && (
                  <div style={{
                    position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)',
                    background: 'linear-gradient(90deg, #FC6012, #143F75)',
                    borderRadius: 20, padding: '4px 16px',
                    fontSize: '0.72rem', fontWeight: 700, color: '#fff',
                    whiteSpace: 'nowrap', zIndex: 1,
                  }}>
                    {plan.badge}
                  </div>
                )}

                <div style={{
                  height: '100%', padding: '32px 28px',
                  background: plan.highlighted
                    ? 'linear-gradient(135deg, rgba(252,96,18,0.18), rgba(20,63,117,0.1))'
                    : 'rgba(255,255,255,0.04)',
                  border: plan.highlighted
                    ? '1px solid rgba(252,96,18,0.45)'
                    : '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 20,
                  display: 'flex', flexDirection: 'column',
                  boxShadow: plan.highlighted ? '0 16px 48px rgba(252,96,18,0.25)' : 'none',
                }}>
                  <div style={{ fontSize: '2rem', marginBottom: 16 }}>{ICONS[plan.icon]}</div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', marginBottom: 6 }}>{plan.name}</h3>
                  <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', marginBottom: 24, lineHeight: 1.5 }}>{plan.description}</p>

                  {/* Price placeholder */}
                  <div style={{
                    padding: '16px', marginBottom: 24,
                    background: plan.highlighted ? 'rgba(252,96,18,0.2)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${plan.highlighted ? 'rgba(252,96,18,0.3)' : 'rgba(255,255,255,0.08)'}`,
                    borderRadius: 10, textAlign: 'center',
                  }}>
                    <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>Pricing</div>
                    <div style={{
                      fontSize: '1.1rem', fontWeight: 800,
                      background: 'linear-gradient(90deg, #FF7A2F, #FC6012)',
                      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                    }}>
                      Contact for Quote
                    </div>
                  </div>

                  {/* Features */}
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, flex: 1, marginBottom: 24 }}>
                    {plan.features.map((f) => (
                      <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 10, fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)' }}>
                        <FiCheck size={13} style={{ color: '#FC6012', marginTop: 2, flexShrink: 0 }} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link to={plan.cta === 'Contact Us' ? '/contact' : '/consultation'} style={{ display: 'block' }}>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      style={{
                        width: '100%', padding: '12px', borderRadius: 40,
                        background: plan.highlighted ? 'linear-gradient(135deg, #FC6012, #143F75)' : 'transparent',
                        border: plan.highlighted ? 'none' : '1px solid rgba(255,255,255,0.2)',
                        color: '#fff', fontWeight: 600, cursor: 'pointer',
                        fontSize: '0.88rem', fontFamily: "'Inter',sans-serif",
                        boxShadow: plan.highlighted ? '0 4px 20px rgba(252,96,18,0.4)' : 'none',
                      }}
                    >
                      {plan.cta}
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* FAQ Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginTop: 56 }}
          >
            <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 16 }}>
              Have questions about our plans? We're here to help.
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact">
                <motion.button whileHover={{ scale: 1.04 }} className="dk-btn dk-btn-primary">
                  <FiMessageCircle /> Contact Us
                </motion.button>
              </Link>
              <Link to="/faq">
                <motion.button whileHover={{ scale: 1.04 }} className="dk-btn dk-btn-outline">
                  View FAQ
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
