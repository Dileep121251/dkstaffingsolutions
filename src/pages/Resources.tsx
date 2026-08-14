import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiClock } from 'react-icons/fi';
import { staggerContainer, staggerItem } from '../animations/variants';
import { BLOG_POSTS } from '../utils/constants';

const CATEGORIES = ['All', 'Career Tips', 'Resume Tips', 'Interview Tips', 'Hiring Trends', 'Visa & Immigration'];

export default function Resources() {
  return (
    <div className="dk-page-bg">
      {/* Hero */}
      <section className="dk-page-hero">
        <div className="dk-blob dk-blob-blue" style={{ width: 400, height: 400, top: -100, right: -100, opacity: 0.08 }} />
        <div className="dk-container" style={{ position: 'relative' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge-glass" style={{ display: 'inline-flex', marginBottom: 20 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FC6012' }} />
              Career Knowledge Hub
            </span>
            <h1 style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900,
              fontFamily: "'Space Grotesk',sans-serif", letterSpacing: '-0.02em',
              color: '#fff', marginBottom: 20, lineHeight: 1.15,
            }}>
              Career{' '}
              <span style={{ background: 'linear-gradient(90deg, #FF7A2F, #143F75)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Resources
              </span>
            </h1>
            <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', color: 'rgba(255,255,255,0.6)', maxWidth: 580, margin: '0 auto', lineHeight: 1.7 }}>
              Expert insights, career tips, and industry knowledge to help you navigate your IT job search with confidence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Filter */}
      <div className="dk-container" style={{ paddingBottom: 0, paddingTop: 20 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
          {CATEGORIES.map((cat, i) => (
            <button
              key={cat}
              style={{
                padding: '7px 18px', borderRadius: 20, fontSize: '0.82rem', fontWeight: 600,
                background: i === 0 ? 'linear-gradient(135deg, #FC6012, #143F75)' : 'rgba(255,255,255,0.05)',
                border: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.1)',
                color: '#fff', cursor: 'pointer', fontFamily: "'Inter',sans-serif",
                transition: 'all 0.2s',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Grid */}
      <section className="dk-section">
        <div className="dk-container">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
              gap: 24,
            }}
          >
            {BLOG_POSTS.map((post) => (
              <motion.div key={post.title} variants={staggerItem} whileHover={{ y: -6 }}>
                <div className="glass-card" style={{ overflow: 'hidden', padding: 0, height: '100%', display: 'flex', flexDirection: 'column' }}>
                  {/* Image */}
                  <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                    />
                    <div style={{
                      position: 'absolute', inset: 0,
                      background: 'linear-gradient(to bottom, transparent 50%, rgba(4,20,47,0.8) 100%)',
                    }} />
                    <span style={{
                      position: 'absolute', top: 12, left: 12,
                      background: 'rgba(252,96,18,0.85)',
                      borderRadius: 20, padding: '4px 12px',
                      fontSize: '0.7rem', fontWeight: 700, color: '#fff',
                    }}>
                      {post.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div style={{ padding: '20px 22px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                      <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)' }}>{post.date}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)' }}>
                        <FiClock size={10} /> {post.readTime}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff', lineHeight: 1.4, marginBottom: 10 }}>
                      {post.title}
                    </h3>
                    <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6, flex: 1, marginBottom: 16 }}>
                      {post.excerpt}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#FF9B67', fontSize: '0.82rem', fontWeight: 600 }}>
                      Read More <FiArrowRight size={12} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="dk-section" style={{ paddingTop: 0 }}>
        <div className="dk-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              textAlign: 'center', padding: '56px 40px',
              background: 'rgba(252,96,18,0.08)', border: '1px solid rgba(252,96,18,0.2)',
              borderRadius: 20,
            }}
          >
            <h3 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 800, color: '#fff', marginBottom: 12, fontFamily: "'Space Grotesk',sans-serif" }}>
              Ready to Put This Knowledge Into Action?
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: 28, maxWidth: 480, margin: '0 auto 28px' }}>
              Let our expert team apply these strategies on your behalf with personalized career support.
            </p>
            <Link to="/apply">
              <motion.button whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(252,96,18,0.5)' }} className="dk-btn dk-btn-primary dk-btn-lg">
                Apply Now <FiArrowRight />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
