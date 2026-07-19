import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiFileText, FiSend, FiTrendingUp, FiLinkedin, FiMessageSquare,
  FiUsers, FiUser, FiBarChart2, FiCalendar, FiArrowRight, FiCheckCircle
} from 'react-icons/fi';
import { staggerContainer, staggerItem } from '../animations/variants';

const SERVICES_FULL = [
  {
    icon: <FiFileText />, color: '#D84B08',
    title: 'Resume Review & Enhancement',
    description: 'Our expert team thoroughly reviews your current resume and transforms it into a powerful marketing document. We optimize for both ATS systems and human recruiters, ensuring your profile stands out from the competition.',
    benefits: ['ATS-optimized formatting', 'Keyword optimization', 'Quantified achievements', 'Professional presentation'],
  },
  {
    icon: <FiTrendingUp />, color: '#0E356E',
    title: 'Professional Resume Marketing',
    description: 'Beyond just applying, we actively market your profile to our extensive network of employers, staffing agencies, and direct clients. Your resume reaches decision-makers who aren\'t always visible on public job boards.',
    benefits: ['Broad employer network', 'Direct client relationships', 'Proactive outreach', 'Market targeting'],
  },
  {
    icon: <FiSend />, color: '#143F75',
    title: 'Job Application Management',
    description: 'Our team identifies and applies to hundreds of relevant job openings matching your profile. We handle the entire application process, saving you valuable time while dramatically expanding your job search reach.',
    benefits: ['100s of applications monthly', 'Role-specific targeting', 'Location preferences', 'Salary range matching'],
  },
  {
    icon: <FiLinkedin />, color: '#0E356E',
    title: 'LinkedIn Profile Optimization',
    description: 'A powerful LinkedIn presence is essential in today\'s job market. We revamp your entire profile — headline, summary, experience, skills — to maximize recruiter visibility and inbound opportunities.',
    benefits: ['Profile rewrite', 'Keyword optimization', 'Skills endorsement strategy', 'Connection growth tips'],
  },
  {
    icon: <FiMessageSquare />, color: '#0E356E',
    title: 'Interview Preparation',
    description: 'Comprehensive interview coaching tailored to your target roles and companies. Mock interview sessions, technical preparation, behavioral question coaching, and company-specific research to maximize your performance.',
    benefits: ['Mock interview sessions', 'Technical question prep', 'STAR method coaching', 'Company research'],
  },
  {
    icon: <FiUsers />, color: '#FC6012',
    title: 'Recruiter Coordination',
    description: 'We act as your professional representative, communicating directly with hiring managers and company recruiters. This ensures your candidacy is presented with expertise and followed up professionally.',
    benefits: ['Direct recruiter contact', 'Professional representation', 'Follow-up management', 'Offer communication'],
  },
  {
    icon: <FiCalendar />, color: '#D84B08',
    title: 'Interview Scheduling',
    description: 'All interview logistics are handled for you. We coordinate with companies to schedule interviews at times that fit your schedule, manage confirmations, and ensure you\'re always prepared and punctual.',
    benefits: ['Schedule coordination', 'Calendar management', 'Reminders & prep', 'Rescheduling support'],
  },
  {
    icon: <FiUser />, color: '#0E356E',
    title: 'Dedicated Personal Recruiter',
    description: 'You\'ll have a dedicated recruiter who knows your background, career goals, and preferences intimately. This recruiter is your single point of contact, advocate, and career advisor throughout the process.',
    benefits: ['Assigned recruiter', 'Personal advocate', 'Career advisor', 'Ongoing support'],
  },
  {
    icon: <FiBarChart2 />, color: '#D84B08',
    title: 'Application Tracking & Reporting',
    description: 'Full transparency is our standard. You receive regular updates on applications submitted, companies contacted, interview invitations received, and overall progress in your job search campaign.',
    benefits: ['Application log', 'Status updates', 'Company details', 'Weekly progress reports'],
  },
];

export default function Services() {
  return (
    <div className="dk-page-bg">
      {/* Hero */}
      <section className="dk-page-hero">
        <div className="dk-blob dk-blob-blue" style={{ width: 500, height: 500, top: -150, right: -150, opacity: 0.08 }} />
        <div className="dk-container" style={{ position: 'relative' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge-glass" style={{ display: 'inline-flex', marginBottom: 20 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FC6012' }} />
              Complete Career Services
            </span>
            <h1 style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900,
              fontFamily: "'Space Grotesk',sans-serif", letterSpacing: '-0.02em',
              color: '#fff', marginBottom: 20, lineHeight: 1.15
            }}>
              Expert Support at{' '}
              <span style={{ background: 'linear-gradient(90deg, #FF7A2F, #143F75)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Every Step
              </span>
            </h1>
            <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', color: 'rgba(255,255,255,0.6)', maxWidth: 580, margin: '0 auto', lineHeight: 1.7 }}>
              A comprehensive suite of career services designed to maximize your IT job opportunities in the USA, UK, and India — from first resume review to final placement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="dk-section" style={{ paddingTop: 40 }}>
        <div className="dk-container">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
          >
            {SERVICES_FULL.map((s) => (
              <motion.div
                key={s.title}
                variants={staggerItem}
                whileHover={{ x: 4 }}
              >
                <div className="glass-card" style={{ padding: '32px 36px' }}>
                  <div className="row align-items-start">
                    <div className="col-12 col-md-auto" style={{ marginBottom: 16 }}>
                      <div style={{
                        width: 56, height: 56, borderRadius: 14,
                        background: `${s.color}18`,
                        border: `1px solid ${s.color}35`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1.4rem', color: s.color, flexShrink: 0,
                      }}>
                        {s.icon}
                      </div>
                    </div>
                    <div className="col-12 col-md">
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#fff', marginBottom: 8 }}>{s.title}</h3>
                      <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: 16, fontSize: '0.9rem' }}>{s.description}</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {s.benefits.map((b) => (
                          <span key={b} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '3px 10px' }}>
                            <FiCheckCircle size={10} style={{ color: '#FC6012', flexShrink: 0 }} />
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div style={{ textAlign: 'center', marginTop: 56 }}>
            <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 24, fontSize: '1rem' }}>
              Ready to take advantage of our full service suite?
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/apply">
                <motion.button whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(252,96,18,0.5)' }} className="dk-btn dk-btn-primary dk-btn-lg">
                  Apply Now <FiArrowRight />
                </motion.button>
              </Link>
              <Link to="/pricing">
                <motion.button whileHover={{ scale: 1.04 }} className="dk-btn dk-btn-outline dk-btn-lg">
                  View Pricing
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
