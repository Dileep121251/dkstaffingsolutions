import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { FAQ_ITEMS } from '../utils/constants';

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      style={{ marginBottom: 12 }}
    >
      <div
        onClick={() => setOpen(!open)}
        style={{
          cursor: 'pointer',
          background: open ? 'rgba(252,96,18,0.1)' : 'rgba(255,255,255,0.04)',
          border: `1px solid ${open ? 'rgba(252,96,18,0.35)' : 'rgba(255,255,255,0.08)'}`,
          borderRadius: 14,
          overflow: 'hidden',
          transition: 'all 0.25s',
        }}
      >
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '18px 22px', gap: 16,
        }}>
          <h3 style={{ fontWeight: 600, color: open ? '#FF9B67' : '#fff', fontSize: '0.95rem', margin: 0, lineHeight: 1.4 }}>
            {question}
          </h3>
          <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }} style={{ flexShrink: 0 }}>
            <FiChevronDown size={18} style={{ color: open ? '#FF9B67' : 'rgba(255,255,255,0.4)' }} />
          </motion.div>
        </div>

        <motion.div
          initial={false}
          animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          style={{ overflow: 'hidden' }}
        >
          <div style={{
            padding: '0 22px 18px',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: 14,
          }}>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.88rem', lineHeight: 1.7, margin: 0 }}>
              {answer}
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <div className="dk-page-bg">
      {/* Hero */}
      <section className="dk-page-hero">
        <div className="dk-blob dk-blob-cyan" style={{ width: 400, height: 400, top: -100, right: -100 }} />
        <div className="dk-container" style={{ position: 'relative' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge-glass" style={{ display: 'inline-flex', marginBottom: 20 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FC6012' }} />
              Got Questions?
            </span>
            <h1 style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900,
              fontFamily: "'Space Grotesk',sans-serif", letterSpacing: '-0.02em',
              color: '#fff', marginBottom: 20, lineHeight: 1.15,
            }}>
              Frequently Asked{' '}
              <span style={{ background: 'linear-gradient(90deg, #FF7A2F, #143F75)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Questions
              </span>
            </h1>
            <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', color: 'rgba(255,255,255,0.6)', maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
              Everything you need to know about our IT career support services.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="dk-section" style={{ paddingTop: 20 }}>
        <div className="dk-container">
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            {FAQ_ITEMS.map((item, i) => (
              <FAQItem key={i} question={item.question} answer={item.answer} index={i} />
            ))}
          </div>

          {/* Still have questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              textAlign: 'center', marginTop: 60,
              padding: '48px',
              background: 'rgba(252,96,18,0.08)',
              border: '1px solid rgba(252,96,18,0.2)',
              borderRadius: 20, maxWidth: 560, margin: '60px auto 0',
            }}
          >
            <div style={{ fontSize: '2rem', marginBottom: 16 }}>💬</div>
            <h3 style={{ fontWeight: 800, color: '#fff', marginBottom: 12, fontFamily: "'Space Grotesk',sans-serif" }}>
              Still Have Questions?
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: 24, fontSize: '0.9rem' }}>
              Our team is happy to answer any questions about our services or process.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact">
                <motion.button whileHover={{ scale: 1.04 }} className="dk-btn dk-btn-primary">
                  Contact Us
                </motion.button>
              </Link>
              <Link to="/consultation">
                <motion.button whileHover={{ scale: 1.04 }} className="dk-btn dk-btn-outline">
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
