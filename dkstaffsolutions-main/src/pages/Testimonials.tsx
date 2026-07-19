import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiMessageSquare, FiStar } from 'react-icons/fi';
import { TESTIMONIALS } from '../utils/constants';
import { staggerContainer, staggerItem } from '../animations/variants';

export default function Testimonials() {
  return (
    <div className="dk-page-bg testimonials-page-refresh">
      <section className="dk-page-hero testimonials-page-hero">
        <div className="dk-blob dk-blob-blue" style={{ width: 400, height: 400, top: -120, left: -120 }} />
        <div className="dk-blob dk-blob-cyan" style={{ width: 300, height: 300, bottom: -140, right: -80 }} />
        <div className="dk-container" style={{ position: 'relative' }}>
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <span className="badge-glass" style={{ display: 'inline-flex', marginBottom: 20 }}>
              <FiMessageSquare /> Candidate Testimonials
            </span>
            <h1>
              Clear guidance. Better focus.{' '}
              <span>More confidence.</span>
            </h1>
            <p>
              A few short reflections from technology professionals who used DK IT Staffing for profile positioning, job-search organization, and interview preparation.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="dk-section testimonials-page-section">
        <div className="dk-container">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="testimonials-card-grid"
          >
            {TESTIMONIALS.map((testimonial) => (
              <motion.article key={testimonial.name} variants={staggerItem} whileHover={{ y: -6 }} className="testimonial-simple-card">
                <div className="testimonial-simple-rating">
                  {Array.from({ length: testimonial.rating }).map((_, index) => <FiStar key={index} />)}
                </div>
                <p>“{testimonial.text}”</p>
                <div className="testimonial-simple-person">
                  <img src={testimonial.image} alt={`${testimonial.name} profile illustration`} loading="lazy" />
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.role}</span>
                    <small>{testimonial.country} · {testimonial.company}</small>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="testimonials-page-cta"
          >
            <div>
              <span>Ready for a more focused search?</span>
              <h2>Start with a conversation about your goals.</h2>
            </div>
            <Link to="/consultation" className="dk-btn dk-btn-primary">
              Book Consultation <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
