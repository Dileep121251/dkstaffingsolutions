import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiStar,
} from 'react-icons/fi';
import { TESTIMONIALS } from '../../utils/constants';

const STORY_TAGS = ['Clearer profile', 'Focused search', 'Interview confidence'];
const HOME_STORIES = TESTIMONIALS.slice(0, 4);

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const activeStory = HOME_STORIES[active];

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % HOME_STORIES.length), 5200);
    return () => clearInterval(t);
  }, []);

  const prev = () => setActive((a) => (a - 1 + HOME_STORIES.length) % HOME_STORIES.length);
  const next = () => setActive((a) => (a + 1) % HOME_STORIES.length);

  return (
    <section className="dk-section candidate-stories-section candidate-stories-compact">
      <div className="dk-container">
        <div className="candidate-compact-shell">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="candidate-compact-copy"
          >
            <span className="candidate-stories-label">Testimonials</span>
            <h2>Candidate feedback, kept simple and useful.</h2>
            <p>
              Short reflections on the clarity, organization, and preparation candidates received during their job search.
            </p>

            <div className="candidate-compact-points">
              {STORY_TAGS.map((tag) => (
                <span key={tag}>
                  <FiCheckCircle />
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="candidate-compact-card"
          >
            <div className="candidate-compact-top">
              <div>
                {Array(activeStory.rating).fill(0).map((_, i) => (
                  <FiStar key={i} />
                ))}
              </div>
              <span>{activeStory.country} candidate</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStory.name}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.3 }}
              >
                <p className="candidate-compact-quote">"{activeStory.text}"</p>

                <div className="candidate-compact-person">
                  <img src={activeStory.image} alt={`${activeStory.name} profile illustration`} loading="lazy" />
                  <div>
                    <strong>{activeStory.name}</strong>
                    <span>{activeStory.role}</span>
                    <small>{activeStory.company}</small>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="candidate-compact-bottom">
              <div className="candidate-compact-dots">
                {HOME_STORIES.map((story, i) => (
                  <button
                    key={story.name}
                    type="button"
                    onClick={() => setActive(i)}
                    className={i === active ? 'active' : ''}
                    aria-label={`Show ${story.name}'s story`}
                  />
                ))}
              </div>

              <div className="candidate-compact-controls">
                <button onClick={prev} aria-label="Previous story">
                  <FiChevronLeft size={18} />
                </button>
                <button onClick={next} aria-label="Next story">
                  <FiChevronRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
