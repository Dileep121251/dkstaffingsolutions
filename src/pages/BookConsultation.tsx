import { motion } from 'framer-motion';
import { FiCalendar, FiSend, FiClock, FiCheckCircle } from 'react-icons/fi';
import { FORM_SUBMIT_URL } from '../utils/constants';
import { getThankYouUrl, handleFormSubmission } from '../utils/formSubmission';

export default function BookConsultation() {
  return (
    <div className="dk-page-bg">
      {/* Hero */}
      <section className="dk-page-hero">
        <div className="dk-blob dk-blob-cyan" style={{ width: 400, height: 400, top: -100, left: -100, opacity: 0.08 }} />
        <div className="dk-container" style={{ position: 'relative' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge-glass" style={{ display: 'inline-flex', marginBottom: 20 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FC6012' }} />
              Free Career Consultation
            </span>
            <h1 style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900,
              fontFamily: "'Space Grotesk',sans-serif", letterSpacing: '-0.02em',
              color: '#fff', marginBottom: 20, lineHeight: 1.15,
            }}>
              Book a{' '}
              <span style={{ background: 'linear-gradient(90deg, #FF7A2F, #143F75)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Consultation
              </span>
            </h1>
            <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', color: 'rgba(255,255,255,0.6)', maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
              Schedule a personalized career consultation with one of our expert recruiters to discuss your goals and how we can help.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="dk-section" style={{ paddingTop: 20 }}>
        <div className="dk-container">
          <div className="row justify-content-center gy-5">
            {/* Benefits */}
            <div className="col-12 col-lg-4">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="form-side-image">
                  <img src="/images/career-consultation.webp" alt="Career consultant reviewing a candidate profile" loading="lazy" />
                  <span>One-on-one career guidance</span>
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', marginBottom: 20 }}>
                  What to Expect
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {[
                    { icon: <FiClock />, title: '30–45 Minute Session', desc: 'A focused conversation about your career goals and how we can support your search.' },
                    { icon: <FiCheckCircle />, title: 'Profile Assessment', desc: 'Expert review of your background, skills, and target opportunities.' },
                    { icon: <FiCalendar />, title: 'Career Strategy', desc: 'Personalized roadmap for your job search including timeline and approach.' },
                    { icon: <FiSend />, title: 'Next Steps Defined', desc: 'Clear understanding of how we\'ll work together and what to expect.' },
                  ].map((item) => (
                    <div key={item.title} style={{ display: 'flex', gap: 14 }}>
                      <div style={{
                        width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                        background: 'rgba(252,96,18,0.15)', border: '1px solid rgba(252,96,18,0.3)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.95rem', color: '#FF7A2F',
                      }}>
                        {item.icon}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.88rem', marginBottom: 4 }}>{item.title}</div>
                        <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{
                  marginTop: 28, padding: '16px 20px',
                  background: 'rgba(252,96,18,0.08)', border: '1px solid rgba(252,96,18,0.2)',
                  borderRadius: 12,
                }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#FF9B67', marginBottom: 4 }}>No commitment required</div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)' }}>This consultation is completely free with no obligation to proceed.</div>
                </div>
              </motion.div>
            </div>

            {/* Form */}
            <div className="col-12 col-lg-7">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass-card"
                style={{ padding: 'clamp(24px, 4vw, 40px)' }}
              >
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', marginBottom: 6 }}>Request Your Consultation</h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginBottom: 28 }}>
                  Fill in your details below and we'll confirm your consultation time within one business day.
                </p>

                <form
                  action={FORM_SUBMIT_URL}
                  method="POST"
                  onSubmit={(event) => handleFormSubmission(event, 'consultation')}
                >
                  <input type="hidden" name="_subject" value="New Consultation Request — DK IT Staffing" />
<<<<<<< HEAD
                  <input type="hidden" name="_replyto" value="" />
=======
>>>>>>> e051d3d13ea73e5082b424ad6eaf28a089795608
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_next" value={getThankYouUrl('consultation')} />
                  <input type="text" name="_honey" className="form-honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  <input type="hidden" name="_autoresponse" value="Thank you for requesting a consultation with DK IT Staffing Solutions! We have received your request and will contact you within one business day to confirm your consultation time." />

                  <div className="row gy-3">
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Full Name *</label>
                      <input type="text" name="name" className="form-control" placeholder="Your full name" required />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Email Address *</label>
                      <input type="email" name="email" className="form-control" placeholder="your@email.com" required />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Phone Number *</label>
                      <input type="tel" name="phone" className="form-control" placeholder="+1 234 567 8900" required />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Preferred Country</label>
                      <select name="preferred_country" className="form-select">
                        <option value="">Select Country</option>
                        <option>USA</option>
                        <option>UK</option>
                        <option>India</option>
                        <option>Multiple Countries</option>
                        <option>Not Sure Yet</option>
                      </select>
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Preferred Day</label>
                      <select name="preferred_day" className="form-select">
                        <option value="">Any Day</option>
                        <option>Monday</option>
                        <option>Tuesday</option>
                        <option>Wednesday</option>
                        <option>Thursday</option>
                        <option>Friday</option>
                      </select>
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Preferred Time</label>
                      <select name="preferred_time" className="form-select">
                        <option value="">Select Preferred Time</option>
                        <option>9:00 AM – 11:00 AM EST</option>
                        <option>11:00 AM – 1:00 PM EST</option>
                        <option>1:00 PM – 3:00 PM EST</option>
                        <option>3:00 PM – 5:00 PM EST</option>
                        <option>Evening (After 5 PM EST)</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label">Discussion Topic *</label>
                      <select name="discussion_topic" className="form-select" required>
                        <option value="">What would you like to discuss?</option>
                        <option>Job Search Strategy</option>
                        <option>Resume Review</option>
                        <option>OPT/CPT Job Search</option>
                        <option>H1B Transfer/Opportunities</option>
                        <option>Career Change into IT</option>
                        <option>UK IT Job Market</option>
                        <option>India IT Job Market</option>
                        <option>Service Pricing & Plans</option>
                        <option>General Career Advice</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label">Additional Message</label>
                      <textarea name="message" className="form-control" rows={4} placeholder="Tell us a bit about your background and what you're looking for..." style={{ resize: 'vertical' }} />
                    </div>
                    <div className="col-12">
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02, boxShadow: '0 8px 30px rgba(252,96,18,0.5)' }}
                        whileTap={{ scale: 0.98 }}
                        className="dk-btn dk-btn-primary"
                        style={{ width: '100%', padding: '14px', fontSize: '1rem' }}
                      >
                        <FiCalendar /> Request Consultation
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
