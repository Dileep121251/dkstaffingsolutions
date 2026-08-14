import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiClock, FiLinkedin, FiTwitter, FiFacebook, FiInstagram, FiSend } from 'react-icons/fi';
import { FORM_SUBMIT_URL, SITE_EMAIL, SITE_PHONE, SITE_ADDRESS, SITE_HOURS, SOCIAL_LINKS } from '../utils/constants';
import { getThankYouUrl, handleFormSubmission } from '../utils/formSubmission';

export default function Contact() {
  return (
    <div className="dk-page-bg">
      {/* Hero */}
      <section className="dk-page-hero">
        <div className="dk-blob dk-blob-blue" style={{ width: 400, height: 400, top: -100, right: -100 }} />
        <div className="dk-container" style={{ position: 'relative' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge-glass" style={{ display: 'inline-flex', marginBottom: 20 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FC6012' }} />
              Get In Touch
            </span>
            <h1 style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900,
              fontFamily: "'Space Grotesk',sans-serif", letterSpacing: '-0.02em',
              color: '#fff', marginBottom: 20, lineHeight: 1.15,
            }}>
              Contact{' '}
              <span style={{ background: 'linear-gradient(90deg, #FF7A2F, #143F75)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Our Team
              </span>
            </h1>
            <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', color: 'rgba(255,255,255,0.6)', maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
              Have questions about our services? Reach out and our team will respond promptly.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="dk-section" style={{ paddingTop: 20 }}>
        <div className="dk-container">
          <div className="row gy-5">
            {/* Contact Info */}
            <div className="col-12 col-lg-5">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff', marginBottom: 12, fontFamily: "'Space Grotesk',sans-serif" }}>
                  Let's Connect
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, marginBottom: 36, fontSize: '0.92rem' }}>
                  Whether you're ready to start your job search or have questions about our process, we're here to help. Reach out through any channel below.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 36 }}>
                  {[
                    { icon: <FiMail />, label: 'Email', value: SITE_EMAIL, href: `mailto:${SITE_EMAIL}` },
                    { icon: <FiPhone />, label: 'Phone', value: SITE_PHONE, href: `tel:${SITE_PHONE}` },
                    { icon: <FiMapPin />, label: 'Address', value: SITE_ADDRESS },
                    { icon: <FiClock />, label: 'Business Hours', value: SITE_HOURS },
                  ].map((item) => (
                    <div key={item.label} style={{ display: 'flex', gap: 14 }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                        background: 'rgba(252,96,18,0.15)', border: '1px solid rgba(252,96,18,0.3)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1rem', color: '#FF7A2F',
                      }}>
                        {item.icon}
                      </div>
                      <div>
                        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>
                          {item.label}
                        </div>
                        {item.href ? (
                          <a href={item.href} style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.88rem', transition: 'color 0.2s' }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = '#FF9B67')}
                            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.8)')}
                          >{item.value}</a>
                        ) : (
                          <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.88rem' }}>{item.value}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social */}
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
                    Follow Us
                  </div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    {[
                      { icon: <FiLinkedin />, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
                      { icon: <FiTwitter />, href: SOCIAL_LINKS.twitter, label: 'Twitter' },
                      { icon: <FiFacebook />, href: SOCIAL_LINKS.facebook, label: 'Facebook' },
                      { icon: <FiInstagram />, href: SOCIAL_LINKS.instagram, label: 'Instagram' },
                    ].map((s) => (
                      <motion.a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        whileHover={{ y: -2, scale: 1.1 }}
                        style={{
                          width: 38, height: 38, borderRadius: 8,
                          background: 'rgba(252,96,18,0.12)', border: '1px solid rgba(252,96,18,0.25)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: '#FF9B67', fontSize: '0.95rem',
                        }}
                      >
                        {s.icon}
                      </motion.a>
                    ))}
                  </div>
                </div>

                <div className="contact-team-image">
                  <img src="/images/recruiting-collaboration.webp" alt="DK IT Staffing team collaborating to support candidates" loading="lazy" />
                  <div>
                    <FiMapPin />
                    <span>address</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="col-12 col-lg-7">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass-card"
                style={{ padding: 'clamp(24px, 4vw, 40px)' }}
              >
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', marginBottom: 6 }}>Send Us a Message</h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginBottom: 28 }}>
                  Fill out the form below and we'll get back to you within one business day.
                </p>

                <form
                  action={FORM_SUBMIT_URL}
                  method="POST"
                  onSubmit={(event) => handleFormSubmission(event, 'contact')}
                >
                  <input type="hidden" name="_subject" value="New Contact Inquiry — DK IT Staffing" />
<<<<<<< HEAD
                  <input type="hidden" name="_replyto" value="" />
=======
>>>>>>> e051d3d13ea73e5082b424ad6eaf28a089795608
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_next" value={getThankYouUrl('contact')} />
                  <input type="text" name="_honey" className="form-honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  <input type="hidden" name="_autoresponse" value="Thank you for contacting DK IT Staffing Solutions. We have received your message and will respond within one business day." />

                  <div className="row gy-3">
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Full Name *</label>
                      <input type="text" name="name" className="form-control" placeholder="John Smith" required />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Email Address *</label>
                      <input type="email" name="email" className="form-control" placeholder="john@example.com" required />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Phone Number</label>
                      <input type="tel" name="phone" className="form-control" placeholder="+1 234 567 8900" />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Subject</label>
                      <select name="subject" className="form-select">
                        <option value="">Select Subject</option>
                        <option>General Inquiry</option>
                        <option>Service Information</option>
                        <option>Pricing Question</option>
                        <option>Application Status</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label">Message *</label>
                      <textarea name="message" className="form-control" rows={5} placeholder="How can we help you?" required style={{ resize: 'vertical' }} />
                    </div>
                    <div className="col-12">
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02, boxShadow: '0 8px 30px rgba(252,96,18,0.5)' }}
                        whileTap={{ scale: 0.98 }}
                        className="dk-btn dk-btn-primary"
                        style={{ width: '100%', padding: '14px' }}
                      >
                        <FiSend /> Send Message
                      </motion.button>
                    </div>
                  </div>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
