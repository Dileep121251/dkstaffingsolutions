import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiAward,
  FiBarChart2,
  FiCheckCircle,
  FiFileText,
  FiHeart,
  FiMessageSquare,
  FiSend,
  FiStar,
  FiTarget,
} from 'react-icons/fi';
import SectionTitle from '../components/common/SectionTitle';
import { staggerContainer, staggerItem } from '../animations/variants';
import { VALUES } from '../utils/constants';

const SUPPORT_AREAS = [
  {
    icon: <FiFileText />,
    title: 'Profile Positioning',
    description: 'We refine resumes, project summaries, LinkedIn details, and role focus so recruiters can quickly understand each candidate.',
  },
  {
    icon: <FiSend />,
    title: 'Targeted Applications',
    description: 'Our team focuses applications around candidate skills, location goals, work authorization needs, and hiring demand in the USA, UK, and India.',
  },
  {
    icon: <FiMessageSquare />,
    title: 'Interview Readiness',
    description: 'Candidates receive practical preparation for technical, behavioral, recruiter, and hiring-manager conversations.',
  },
  {
    icon: <FiBarChart2 />,
    title: 'Transparent Tracking',
    description: 'Clear updates help candidates know what has been submitted, what is moving, and what needs attention next.',
  },
];

export default function About() {
  return (
    <div className="dk-page-bg">
      {/* Hero */}
      <section className="dk-page-hero">
        <div className="dk-blob dk-blob-blue" style={{ width: 400, height: 400, top: -100, right: -100 }} />
        <div className="dk-blob dk-blob-cyan" style={{ width: 300, height: 300, bottom: -100, left: -50 }} />
        <div className="dk-container" style={{ position: 'relative' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge-glass" style={{ display: 'inline-flex', marginBottom: 20 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FC6012' }} />
              About DK IT Staffing
            </span>
            <h1 style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900,
              fontFamily: "'Space Grotesk',sans-serif", letterSpacing: 0,
              color: '#fff', marginBottom: 20, lineHeight: 1.15
            }}>
              Connecting Talent With{' '}
              <span style={{ background: 'linear-gradient(90deg, #FF7A2F, #143F75)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Opportunity
              </span>
            </h1>
            <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', color: 'rgba(255,255,255,0.6)', maxWidth: 600, margin: '0 auto', lineHeight: 1.7 }}>
              We are a specialized IT staffing and career consulting firm dedicated to helping talented technology professionals land their ideal roles in the USA, UK, and India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="dk-section">
        <div className="dk-container">
          <div className="row gy-4">
            <div className="col-12 col-md-6">
              <motion.div
                initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6 }}
                className="glass-card" style={{ padding: '36px', height: '100%' }}
              >
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(252,96,18,0.18)', border: '1px solid rgba(252,96,18,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', color: '#FF7A2F', marginBottom: 20 }}>
                  <FiAward />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', marginBottom: 12 }}>Our Mission</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, margin: 0, fontSize: '0.95rem' }}>
                  To empower IT professionals by providing expert career support, strategic resume marketing, and personalized recruiting services that maximize their opportunities in competitive job markets across the USA, UK, and India.
                </p>
              </motion.div>
            </div>
            <div className="col-12 col-md-6">
              <motion.div
                initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6 }}
                className="glass-card" style={{ padding: '36px', height: '100%' }}
              >
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(20,63,117,0.15)', border: '1px solid rgba(20,63,117,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', color: '#FC6012', marginBottom: 20 }}>
                  <FiStar />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', marginBottom: 12 }}>Our Vision</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, margin: 0, fontSize: '0.95rem' }}>
                  To become the most trusted IT career partner for professionals across global markets — known for integrity, results, and the genuine care we bring to every candidate relationship.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Image */}
      <section className="dk-section" style={{ paddingTop: 0 }}>
        <div className="dk-container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ borderRadius: 'var(--dk-radius-xl)', overflow: 'hidden', position: 'relative' }}
          >
            <img
              src="/images/it-staffing-team.webp"
              alt="DK IT Staffing team"
              style={{ width: '100%', height: 400, objectFit: 'cover', display: 'block' }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to right, rgba(4,20,47,0.7) 0%, rgba(4,20,47,0.2) 60%, transparent 100%)',
              display: 'flex', alignItems: 'center', padding: '40px 48px'
            }}>
              <div>
                <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 800, color: '#fff', marginBottom: 12, fontFamily: "'Space Grotesk',sans-serif" }}>
                  A Team Dedicated to Your Success
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: 400, lineHeight: 1.6 }}>
                  Our expert recruiting team combines industry knowledge with a genuine commitment to every candidate's career journey.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="dk-section" style={{ paddingTop: 0 }}>
        <div className="dk-container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <SectionTitle label="What We Stand For" title="Our Core Values" highlight="Core Values" centered />
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}
          >
            {VALUES.map((v) => (
              <motion.div key={v.title} variants={staggerItem} className="glass-card" style={{ padding: '28px 24px', textAlign: 'center' }}>
                <div style={{
                  width: 52, height: 52, borderRadius: '50%',
                  background: 'rgba(252,96,18,0.15)', border: '1px solid rgba(252,96,18,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.3rem', color: '#FF7A2F', margin: '0 auto 16px',
                }}>
                  <FiHeart />
                </div>
                <h4 style={{ fontWeight: 700, color: '#fff', marginBottom: 8 }}>{v.title}</h4>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', margin: 0, lineHeight: 1.6 }}>{v.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Candidate Support */}
      <section className="dk-section about-support-section">
        <div className="dk-container">
          <div className="about-support-grid">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="about-support-copy"
            >
              <SectionTitle
                label="How We Help"
                title="Useful Support for Every Stage of the Search"
                highlight="Every Stage"
                subtitle="Instead of showing a company timeline, this section explains what candidates can actually expect when they work with DK IT Staffing."
              />
              <div className="about-support-proof">
                <span><FiTarget /> Role-focused strategy</span>
                <span><FiCheckCircle /> Clear candidate updates</span>
                <span><FiMessageSquare /> Interview preparation</span>
              </div>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="about-support-cards"
            >
              {SUPPORT_AREAS.map((item) => (
                <motion.div key={item.title} variants={staggerItem} className="about-support-card">
                  <span>{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="dk-section">
        <div className="dk-container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 900, color: '#fff', marginBottom: 20, fontFamily: "'Space Grotesk',sans-serif" }}>
            Ready to Work With Us?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 32, maxWidth: 500, margin: '0 auto 32px' }}>
            Let our expert team help you navigate the IT job market and connect with your next career opportunity.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/apply">
              <motion.button whileHover={{ scale: 1.04 }} className="dk-btn dk-btn-primary dk-btn-lg">
                Apply Now <FiArrowRight />
              </motion.button>
            </Link>
            <Link to="/contact">
              <motion.button whileHover={{ scale: 1.04 }} className="dk-btn dk-btn-outline dk-btn-lg">
                Contact Us
              </motion.button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
