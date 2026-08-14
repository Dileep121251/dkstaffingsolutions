import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiLinkedin, FiTwitter, FiFacebook, FiInstagram, FiYoutube,
  FiMail, FiPhone, FiMapPin, FiArrowUp
} from 'react-icons/fi';
import { FORM_SUBMIT_URL, SITE_EMAIL, SITE_PHONE, SITE_ADDRESS, SOCIAL_LINKS } from '../../utils/constants';
import { getThankYouUrl, handleFormSubmission } from '../../utils/formSubmission';

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Resources', path: '/resources' },
];

const serviceLinks = [
  { label: 'Resume Enhancement', path: '/services' },
  { label: 'Job Application Support', path: '/services' },
  { label: 'LinkedIn Optimization', path: '/services' },
  { label: 'Interview Preparation', path: '/services' },
  { label: 'Career Consultation', path: '/services' },
  { label: 'Dedicated Recruiter', path: '/services' },
];

const socials = [
  { icon: <FiLinkedin />, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
  { icon: <FiTwitter />, href: SOCIAL_LINKS.twitter, label: 'Twitter' },
  { icon: <FiFacebook />, href: SOCIAL_LINKS.facebook, label: 'Facebook' },
  { icon: <FiInstagram />, href: SOCIAL_LINKS.instagram, label: 'Instagram' },
  { icon: <FiYoutube />, href: SOCIAL_LINKS.youtube, label: 'YouTube' },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer style={{
      background: 'linear-gradient(180deg, var(--dk-primary) 0%, #020C1D 100%)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 600, height: 200, borderRadius: '50%',
        background: 'rgba(252,96,18,0.06)', filter: 'blur(80px)',
        pointerEvents: 'none',
      }} />

      <div className="dk-container" style={{ position: 'relative' }}>
        {/* Main Footer Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 48,
          padding: '72px 0 48px',
        }}>
          {/* Brand Column */}
          <div style={{ maxWidth: 300 }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div className="footer-brand-mark">
                <img src="/brand/dk-logo.png" alt="DK IT Staffing Solutions" />
              </div>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', fontFamily: "'Space Grotesk',sans-serif" }}>
                  DK IT Staffing
                </div>
                <div style={{ fontSize: '0.65rem', color: 'rgba(252,96,18,0.92)', fontWeight: 500, letterSpacing: '0.08em' }}>
                  SOLUTIONS
                </div>
              </div>
            </Link>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.5)', marginBottom: 24 }}>
              Helping talented IT professionals connect with the right opportunities in the USA, UK, and India. Expert career support, resume marketing, and personalized recruiting services.
            </p>
            {/* Social Icons */}
            <div style={{ display: 'flex', gap: 10 }}>
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ y: -2, scale: 1.1 }}
                  style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.6)', fontSize: '0.95rem',
                    transition: 'all 0.2s',
                  }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(252,96,18,0.92)', marginBottom: 20 }}>
              Quick Links
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {quickLinks.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} style={{
                    fontSize: '0.88rem', color: 'rgba(255,255,255,0.55)',
                    transition: 'color 0.2s',
                  }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#FF9B67')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(252,96,18,0.92)', marginBottom: 20 }}>
              Our Services
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.path} style={{
                    fontSize: '0.88rem', color: 'rgba(255,255,255,0.55)',
                    transition: 'color 0.2s',
                  }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#FF9B67')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h3 style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(252,96,18,0.92)', marginBottom: 20 }}>
              Contact Us
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 32 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <FiMail size={14} style={{ color: '#FC6012', marginTop: 2, flexShrink: 0 }} />
                <a href={`mailto:${SITE_EMAIL}`} style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#FF9B67')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                >{SITE_EMAIL}</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <FiPhone size={14} style={{ color: '#FC6012', marginTop: 2, flexShrink: 0 }} />
                <a href={`tel:${SITE_PHONE}`} style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#FF9B67')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                >{SITE_PHONE}</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <FiMapPin size={14} style={{ color: '#FC6012', marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>{SITE_ADDRESS}</span>
              </div>
            </div>

            {/* Newsletter */}
            <h4 style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 12 }}>
              Newsletter
            </h4>
            <NewsletterForm />
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.07)',
          padding: '24px 0',
          display: 'flex', flexWrap: 'wrap',
          alignItems: 'center', justifyContent: 'space-between',
          gap: 12,
        }}>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', margin: 0 }}>
            &copy; {new Date().getFullYear()} DK IT Staffing Solutions. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 20 }}>
            <Link to="/contact" style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', transition: 'color 0.2s' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#FF9B67')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
            >Privacy Policy</Link>
            <Link to="/contact" style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', transition: 'color 0.2s' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#FF9B67')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
            >Terms of Service</Link>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Back to top"
        style={{
          position: 'absolute', bottom: 32, right: 32,
          width: 44, height: 44, borderRadius: '50%',
          background: 'linear-gradient(135deg, #FC6012, #143F75)',
          border: 'none', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 4px 15px rgba(252,96,18,0.4)',
        }}
      >
        <FiArrowUp size={18} />
      </motion.button>
    </footer>
  );
}

function NewsletterForm() {
  return (
    <form
      action={FORM_SUBMIT_URL}
      method="POST"
      onSubmit={(event) => handleFormSubmission(event, 'newsletter')}
      style={{ display: 'flex', gap: 8 }}
    >
      <input type="hidden" name="_subject" value="New Newsletter Subscription" />
<<<<<<< HEAD
      <input type="hidden" name="_replyto" value="" />
=======
>>>>>>> e051d3d13ea73e5082b424ad6eaf28a089795608
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_next" value={getThankYouUrl('newsletter')} />
      <input type="hidden" name="_autoresponse" value="Thank you for subscribing to DK IT Staffing Solutions updates. We will share practical career guidance, hiring insights, and relevant job-search information." />
      <input type="text" name="_honey" className="form-honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <input
        type="email"
        name="email"
        required
        placeholder="Your email"
        style={{
          flex: 1, padding: '9px 14px',
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 8, color: '#fff',
          fontSize: '0.82rem', outline: 'none',
          fontFamily: "'Inter',sans-serif",
          minWidth: 0,
        }}
      />
      <motion.button
        type="submit"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{
          padding: '9px 16px', borderRadius: 8,
          background: 'linear-gradient(135deg, #FC6012, #143F75)',
          border: 'none', color: '#fff',
          fontSize: '0.82rem', fontWeight: 600,
          cursor: 'pointer', whiteSpace: 'nowrap',
          fontFamily: "'Inter',sans-serif",
        }}
      >
        Subscribe
      </motion.button>
    </form>
  );
}
