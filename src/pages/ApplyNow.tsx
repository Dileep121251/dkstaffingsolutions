import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUpload, FiSend, FiCheckCircle } from 'react-icons/fi';
import { FORM_SUBMIT_URL } from '../utils/constants';
import { getThankYouUrl, handleFormSubmission } from '../utils/formSubmission';

export default function ApplyNow() {
  const [resumeName, setResumeName] = useState('');
  const [resumeError, setResumeError] = useState('');

  const validateResume = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setResumeName('');
    setResumeError('');

    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      event.target.value = '';
      setResumeError('Please select a resume smaller than 10 MB.');
      return;
    }

    setResumeName(file.name);
  };

  return (
    <div className="dk-page-bg">
      {/* Hero */}
      <section className="dk-page-hero">
        <div className="dk-blob dk-blob-blue" style={{ width: 500, height: 500, top: -150, right: -150, opacity: 0.08 }} />
        <div className="dk-container" style={{ position: 'relative' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge-glass" style={{ display: 'inline-flex', marginBottom: 20 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FC6012' }} />
              Start Your Journey
            </span>
            <h1 style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900,
              fontFamily: "'Space Grotesk',sans-serif", letterSpacing: '-0.02em',
              color: '#fff', marginBottom: 20, lineHeight: 1.15,
            }}>
              Apply{' '}
              <span style={{ background: 'linear-gradient(90deg, #FF7A2F, #143F75)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Now
              </span>
            </h1>
            <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', color: 'rgba(255,255,255,0.6)', maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
              Submit your profile and let our expert recruiting team start working on your behalf to maximize your IT career opportunities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process Quick Badges */}
      <div className="dk-container" style={{ paddingBottom: 0, paddingTop: 20 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
          {['Profile Review', 'Resume Enhancement', 'Job Applications', 'Interview Prep', 'Offer Support'].map((step) => (
            <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '5px 12px' }}>
              <FiCheckCircle size={11} style={{ color: '#FC6012' }} />
              {step}
            </div>
          ))}
        </div>
      </div>

      <div className="dk-container">
        <motion.div
          className="application-visual-banner"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <img src="/images/candidate-guidance.webp" alt="Candidate receiving professional guidance during an application review" />
          <div>
            <span>Profile Review</span>
            <span>Resume Enhancement</span>
            <span>Interview Preparation</span>
          </div>
        </motion.div>
      </div>

      <section className="dk-section">
        <div className="dk-container">
          <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="glass-card"
              style={{ padding: 'clamp(24px, 5vw, 48px)' }}
            >
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff', marginBottom: 6 }}>
                Candidate Application Form
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginBottom: 36 }}>
                All fields marked with * are required. Your information is kept strictly confidential.
              </p>

              <form
                action={FORM_SUBMIT_URL}
                method="POST"
                encType="multipart/form-data"
                onSubmit={(event) => handleFormSubmission(event, 'application')}
              >
                <input type="hidden" name="_subject" value="New Apply Now Submission — DK IT Staffing" />
<<<<<<< HEAD
                <input type="hidden" name="_replyto" value="" />
=======
>>>>>>> e051d3d13ea73e5082b424ad6eaf28a089795608
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_next" value={getThankYouUrl('application')} />
                  <input type="text" name="_honey" className="form-honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <input type="hidden" name="_autoresponse" value="Thank you for applying to DK IT Staffing Solutions! We have received your application and our team will review your profile within 1-2 business days. We will reach out to schedule your initial consultation." />

                {/* Personal Information */}
                <div style={{ marginBottom: 32 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(252,96,18,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 800, color: '#FF9B67', flexShrink: 0 }}>1</div>
                    <h4 style={{ color: '#fff', fontWeight: 700, margin: 0, fontSize: '0.95rem' }}>Personal Information</h4>
                  </div>

                  <div className="row gy-3">
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Full Name *</label>
                      <input type="text" name="full_name" className="form-control" placeholder="Your full name" required />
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
                      <label className="form-label">WhatsApp Number</label>
                      <input type="tel" name="whatsapp" className="form-control" placeholder="+1 234 567 8900" />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Country of Origin *</label>
                      <input type="text" name="country_of_origin" className="form-control" placeholder="e.g. India, UK, USA" required />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Current Location *</label>
                      <input type="text" name="current_location" className="form-control" placeholder="City, State, Country" required />
                    </div>
                  </div>
                </div>

                {/* Job Preferences */}
                <div style={{ marginBottom: 32 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(20,63,117,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 800, color: '#FC6012', flexShrink: 0 }}>2</div>
                    <h4 style={{ color: '#fff', fontWeight: 700, margin: 0, fontSize: '0.95rem' }}>Job Preferences</h4>
                  </div>

                  <div className="row gy-3">
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Preferred Country *</label>
                      <select name="preferred_country" className="form-select" required>
                        <option value="">Select Country</option>
                        <option>USA</option>
                        <option>UK</option>
                        <option>India</option>
                        <option>Multiple Countries</option>
                      </select>
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Visa / Immigration Status *</label>
                      <select name="visa_status" className="form-select" required>
                        <option value="">Select Status</option>
                        <option>US Citizen</option>
                        <option>Green Card Holder</option>
                        <option>H1B Visa</option>
                        <option>OPT Student</option>
                        <option>CPT Student</option>
                        <option>L1 Visa</option>
                        <option>TN Visa</option>
                        <option>EAD/Other Work Authorization</option>
                        <option>UK Citizen / British National</option>
                        <option>UK Skilled Worker Visa</option>
                        <option>UK Graduate Visa</option>
                        <option>India Work Authorization</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Primary Technology / Stack *</label>
                      <input type="text" name="technology" className="form-control" placeholder="e.g. Java, AWS, Python, SAP" required />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Years of Experience *</label>
                      <select name="experience" className="form-select" required>
                        <option value="">Select</option>
                        <option>0 – 1 year (Fresh Graduate)</option>
                        <option>1 – 2 years</option>
                        <option>2 – 4 years</option>
                        <option>4 – 6 years</option>
                        <option>6 – 10 years</option>
                        <option>10+ years</option>
                      </select>
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Expected Salary</label>
                      <input type="text" name="expected_salary" className="form-control" placeholder="e.g. $80,000–$100,000/year" />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Availability to Start</label>
                      <select name="availability" className="form-select">
                        <option value="">Select</option>
                        <option>Immediately</option>
                        <option>Within 2 weeks</option>
                        <option>Within 1 month</option>
                        <option>1–3 months</option>
                        <option>3+ months</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Professional Details */}
                <div style={{ marginBottom: 32 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(252,96,18,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 800, color: '#FF9B67', flexShrink: 0 }}>3</div>
                    <h4 style={{ color: '#fff', fontWeight: 700, margin: 0, fontSize: '0.95rem' }}>Professional Details</h4>
                  </div>

                  <div className="row gy-3">
                    <div className="col-12 col-sm-6">
                      <label className="form-label">Current / Most Recent Employer</label>
                      <input type="text" name="current_employer" className="form-control" placeholder="Company name or 'Fresher/Student'" />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label">LinkedIn Profile URL</label>
                      <input type="url" name="linkedin" className="form-control" placeholder="https://linkedin.com/in/yourprofile" />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Additional Notes</label>
                      <textarea name="additional_notes" className="form-control" rows={4} placeholder="Tell us anything additional about your background, preferences, or specific requirements..." style={{ resize: 'vertical' }} />
                    </div>
                  </div>
                </div>

                {/* Resume Upload */}
                <div style={{ marginBottom: 28 }}>
                  <label className="form-label" htmlFor="resume-upload">Resume / CV Upload</label>
                  <div style={{
                    border: `2px dashed ${resumeError ? 'rgba(255,120,120,0.65)' : 'rgba(252,96,18,0.3)'}`, borderRadius: 12,
                    padding: '28px', textAlign: 'center',
                    background: resumeError ? 'rgba(255,90,90,0.05)' : 'rgba(252,96,18,0.04)',
                    cursor: 'pointer', transition: 'all 0.25s',
                    position: 'relative',
                  }}>
                    <input
                      id="resume-upload"
                      type="file"
                      name="resume"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={validateResume}
                      aria-describedby="resume-help resume-status"
                      style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }}
                    />
                    <FiUpload size={28} style={{ color: '#FF7A2F', marginBottom: 10 }} />
                    <div style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.6)', marginBottom: 4 }}>
                      {resumeName || 'Click to upload or drag and drop'}
                    </div>
                    <div id="resume-help" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)' }}>
                      PDF, DOC, DOCX up to 10 MB
                    </div>
                  </div>
                  <div id="resume-status" role="status" aria-live="polite" style={{ minHeight: 20, marginTop: 7, fontSize: '0.78rem', color: resumeError ? '#FF9B9B' : '#FFB087' }}>
                    {resumeError || (resumeName ? 'Resume ready to submit.' : '')}
                  </div>
                </div>

                {/* Agreement */}
                <div style={{ marginBottom: 28 }}>
                  <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer' }}>
                    <input type="checkbox" name="agreement" required style={{ marginTop: 3, accentColor: '#FC6012', width: 16, height: 16, flexShrink: 0 }} />
                    <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>
                      I confirm that the information provided is accurate. I understand that DK IT Staffing Solutions will review my profile and contact me to discuss career opportunities. I agree to the terms and service fee structure upon successful placement. *
                    </span>
                  </label>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, boxShadow: '0 10px 40px rgba(252,96,18,0.55)' }}
                  whileTap={{ scale: 0.98 }}
                  className="dk-btn dk-btn-primary"
                  style={{ width: '100%', padding: '16px', fontSize: '1rem' }}
                >
                  <FiSend /> Submit Application
                </motion.button>

                <p style={{ textAlign: 'center', marginTop: 16, fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>
                  Your information is kept confidential. We will contact you within 1-2 business days.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
