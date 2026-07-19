import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiHome } from 'react-icons/fi';

export default function NotFound() {
  return (
    <section className="not-found-page" aria-labelledby="not-found-title">
      <div className="dk-blob dk-blob-blue" style={{ width: 420, height: 420, top: -120, right: -120, opacity: 0.12 }} />
      <motion.div
        className="glass-card not-found-card"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <img src="/brand/dk-logo.png" alt="DK IT Staffing Solutions" />
        <span>404</span>
        <h1 id="not-found-title">Page not found</h1>
        <p>The page you requested is unavailable. Return to the home page or explore our staffing services.</p>
        <div>
          <Link to="/" className="dk-btn dk-btn-primary"><FiHome /> Home</Link>
          <Link to="/services" className="dk-btn dk-btn-outline"><FiArrowLeft /> View Services</Link>
        </div>
      </motion.div>
    </section>
  );
}
