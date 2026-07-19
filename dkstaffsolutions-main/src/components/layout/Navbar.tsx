import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi';

export default function Navbar() {
  const [, setScrolled] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navStyle: React.CSSProperties = {
    position: 'fixed', top: 0, left: 0, right: 0,
    zIndex: 'var(--dk-z-navbar)' as never,
    transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
    background: 'rgba(4,20,47,0.92)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    borderBottom: '1px solid rgba(255,255,255,0.07)',
    boxShadow: '0 4px 30px rgba(0,0,0,0.3)',
  };

  return (
    <>
      <nav style={navStyle} role="navigation" aria-label="Main navigation">
        <div className="dk-container">
          <div style={{ display: 'flex', alignItems: 'center', height: 72, gap: 8 }}>

            {/* Logo */}
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', flexShrink: 0 }}>
              <motion.div
                whileHover={{ scale: 1.05, rotate: -1 }}
                className="navbar-brand-mark"
              >
                <img src="/brand/dk-logo.png" alt="DK IT Staffing Solutions" />
              </motion.div>
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
                <span style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', fontFamily: "'Space Grotesk',sans-serif", letterSpacing: '-0.02em' }}>
                  DK IT Staffing
                </span>
                <span style={{ fontSize: '0.65rem', color: 'rgba(252,96,18,0.92)', fontWeight: 500, letterSpacing: '0.08em' }}>
                  SOLUTIONS
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}
              className="d-none d-xl-flex">
              <NavItem to="/">Home</NavItem>
              <NavItem to="/about">About</NavItem>
              <NavItem to="/services">Services</NavItem>
              <NavItem to="/how-it-works">How It Works</NavItem>

              {/* More dropdown */}
              <div style={{ position: 'relative' }}
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}>
                <button
                  style={{
                    display: 'flex', alignItems: 'center', gap: 4,
                    padding: '6px 12px', background: 'transparent', border: 'none',
                    color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem', fontWeight: 500,
                    cursor: 'pointer', fontFamily: "'Inter',sans-serif",
                    borderRadius: 6, transition: 'color 0.2s',
                  }}
                  aria-expanded={megaOpen}
                  aria-haspopup="true"
                >
                  More <FiChevronDown size={14} style={{ transition: 'transform 0.2s', transform: megaOpen ? 'rotate(180deg)' : '' }} />
                </button>
                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.18 }}
                      style={{
                        position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)',
                        marginTop: 8, background: 'rgba(7,28,61,0.97)',
                        backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: 14, padding: '8px', minWidth: 200,
                        boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
                      }}
                    >
                      {[
                        { label: 'Testimonials', path: '/testimonials' },
                        { label: 'Pricing', path: '/pricing' },
                        { label: 'Resources', path: '/resources' },
                        { label: 'FAQ', path: '/faq' },
                        { label: 'Contact', path: '/contact' },
                      ].map((item) => (
                        <NavLink
                          key={item.path}
                          to={item.path}
                          style={({ isActive }) => ({
                            display: 'block', padding: '10px 14px',
                            borderRadius: 8, fontSize: '0.88rem', fontWeight: 500,
                            color: isActive ? '#FF9B67' : 'rgba(255,255,255,0.8)',
                            background: isActive ? 'rgba(252,96,18,0.15)' : 'transparent',
                            transition: 'all 0.15s',
                          })}
                          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(252,96,18,0.1)')}
                          onMouseLeave={(e) => (e.currentTarget.style.background = '')}
                        >
                          {item.label}
                        </NavLink>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="d-none d-lg-flex" style={{ alignItems: 'center', gap: 10, flexShrink: 0 }}>
              <Link to="/consultation">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: '9px 20px', borderRadius: 40, border: '1px solid rgba(255,255,255,0.2)',
                    background: 'transparent', color: 'rgba(255,255,255,0.85)',
                    fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer',
                    fontFamily: "'Inter',sans-serif", transition: 'all 0.2s',
                  }}
                >
                  Book Consultation
                </motion.button>
              </Link>
              <Link to="/apply">
                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: '0 8px 25px rgba(252,96,18,0.55)' }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: '9px 22px', borderRadius: 40,
                    background: 'linear-gradient(135deg, #FC6012, #143F75)',
                    border: 'none', color: '#fff',
                    fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer',
                    fontFamily: "'Inter',sans-serif",
                    boxShadow: '0 4px 15px rgba(252,96,18,0.35)',
                  }}
                >
                  Apply Now
                </motion.button>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="d-xl-none"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
              style={{
                marginLeft: 'auto', background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8,
                padding: '8px', color: '#fff', cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
              }}
            >
              {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 998,
              background: 'rgba(4,20,47,0.98)',
              backdropFilter: 'blur(24px)',
              display: 'flex', flexDirection: 'column',
              padding: '100px 24px 40px',
              overflowY: 'auto',
            }}
          >
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[
                { label: 'Home', path: '/' },
                { label: 'About', path: '/about' },
                { label: 'Services', path: '/services' },
                { label: 'How It Works', path: '/how-it-works' },
                { label: 'Testimonials', path: '/testimonials' },
                { label: 'Pricing', path: '/pricing' },
                { label: 'Resources', path: '/resources' },
                { label: 'FAQ', path: '/faq' },
                { label: 'Contact', path: '/contact' },
              ].map((item, idx) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <NavLink
                    to={item.path}
                    style={({ isActive }) => ({
                      display: 'block', padding: '14px 16px',
                      fontSize: '1.1rem', fontWeight: 600,
                      color: isActive ? '#FF9B67' : 'rgba(255,255,255,0.85)',
                      borderRadius: 10,
                      background: isActive ? 'rgba(252,96,18,0.15)' : 'transparent',
                      borderBottom: '1px solid rgba(255,255,255,0.06)',
                    })}
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Link to="/consultation" style={{ display: 'block' }}>
                <button style={{
                  width: '100%', padding: '14px', borderRadius: 40,
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: 'transparent', color: '#fff',
                  fontSize: '1rem', fontWeight: 600, cursor: 'pointer',
                  fontFamily: "'Inter',sans-serif",
                }}>
                  Book Consultation
                </button>
              </Link>
              <Link to="/apply" style={{ display: 'block' }}>
                <button style={{
                  width: '100%', padding: '14px', borderRadius: 40,
                  background: 'linear-gradient(135deg, #FC6012, #143F75)',
                  border: 'none', color: '#fff',
                  fontSize: '1rem', fontWeight: 600, cursor: 'pointer',
                  fontFamily: "'Inter',sans-serif",
                  boxShadow: '0 4px 20px rgba(252,96,18,0.4)',
                }}>
                  Apply Now
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavItem({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        position: 'relative', padding: '6px 12px', fontSize: '0.9rem', fontWeight: 500,
        color: isActive ? '#FF9B67' : 'rgba(255,255,255,0.75)',
        borderRadius: 6, transition: 'color 0.2s',
        textDecoration: 'none',
      })}
      className="nav-item-link"
    >
      {({ isActive }) => (
        <>
          {children}
          {isActive && (
            <motion.div
              layoutId="nav-indicator"
              style={{
                position: 'absolute', bottom: -2, left: '50%',
                transform: 'translateX(-50%)',
                width: 4, height: 4, borderRadius: '50%',
                background: '#FC6012',
              }}
            />
          )}
        </>
      )}
    </NavLink>
  );
}
