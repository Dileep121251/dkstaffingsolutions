import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import {
  FiArrowRight,
  FiBarChart2,
  FiBriefcase,
  FiCalendar,
  FiCheck,
  FiCheckCircle,
  FiCompass,
  FiFileText,
  FiHome,
  FiMail,
  FiMessageCircle,
  FiSearch,
  FiSend,
  FiTarget,
  FiUserCheck,
  FiUsers,
} from 'react-icons/fi';
import { readFormSubmission, type SubmissionType } from '../utils/formSubmission';

type Confirmation = {
  eyebrow: string;
  title: string;
  personalizedTitle: (name: string) => string;
  message: string;
  responseTime: string;
  icon: ReactNode;
  teamIcon: ReactNode;
  teamTitle: string;
  teamDescription: string;
  teamPoints: string[];
  supportTitle: string;
  supportItems: Array<{ icon: ReactNode; title: string; description: string }>;
  steps: string[];
  secondaryLabel: string;
  secondaryPath: string;
};

const CONFIRMATIONS: Record<SubmissionType, Confirmation> = {
  application: {
    eyebrow: 'Application Received',
    title: 'Your application is now with our recruiting team.',
    personalizedTitle: (name) => `Thank you, ${name}. Your application is in review.`,
    message: 'We received your candidate profile successfully. The information below will help us understand your experience, work preferences, and target market before we contact you.',
    responseTime: 'within 1–2 business days',
    icon: <FiUserCheck />,
    teamIcon: <FiUsers />,
    teamTitle: 'candidate success team',
    teamDescription: 'A profile specialist and recruiter will review your submission together, so the next conversation is relevant to your background and goals.',
    teamPoints: ['Profile and eligibility review', 'Resume and market-positioning check', 'Target-role and recruiter planning'],
    supportTitle: 'What we will work on for you',
    supportItems: [
      { icon: <FiFileText />, title: 'Profile positioning', description: 'Review how your skills, experience, and resume can be presented more clearly.' },
      { icon: <FiTarget />, title: 'Opportunity targeting', description: 'Align suitable roles with your preferred country, technology, and availability.' },
      { icon: <FiBriefcase />, title: 'Recruiter next steps', description: 'Prepare the right follow-up conversation and explain how our support process works.' },
    ],
    steps: ['Our team reviews your submitted profile and resume', 'A recruiter contacts you to clarify goals and preferences', 'We recommend the most suitable next step for your job search'],
    secondaryLabel: 'See How We Work',
    secondaryPath: '/how-it-works',
  },
  consultation: {
    eyebrow: 'Consultation Request Received',
    title: 'Your consultation request has been received.',
    personalizedTitle: (name) => `Thank you, ${name}. Let’s prepare for your consultation.`,
    message: 'We saved your preferred discussion topic and schedule. Our team will review the request and contact you to confirm a suitable consultation time.',
    responseTime: 'within one business day',
    icon: <FiCalendar />,
    teamIcon: <FiCompass />,
    teamTitle: 'career consultation team',
    teamDescription: 'A career advisor will use your selected topic and preferences to prepare a focused conversation instead of giving generic advice.',
    teamPoints: ['Review your selected discussion topic', 'Match you with the appropriate advisor', 'Prepare practical recommendations for the call'],
    supportTitle: 'What your consultation can cover',
    supportItems: [
      { icon: <FiSearch />, title: 'Current situation', description: 'Understand your background, challenges, and the type of opportunity you are seeking.' },
      { icon: <FiTarget />, title: 'Career direction', description: 'Clarify target roles, locations, job-search priorities, and realistic next actions.' },
      { icon: <FiBarChart2 />, title: 'Action plan', description: 'Outline the services, preparation, or application support most useful for you.' },
    ],
    steps: ['We review your preferred day, time, and discussion topic', 'A team member contacts you to confirm the appointment', 'Your advisor prepares for a focused, personalized conversation'],
    secondaryLabel: 'Explore Our Services',
    secondaryPath: '/services',
  },
  contact: {
    eyebrow: 'Message Received',
    title: 'Your enquiry has reached the right team.',
    personalizedTitle: (name) => `Thank you, ${name}. We’ve received your message.`,
    message: 'Your enquiry was submitted successfully. We will review the subject and message, route it to the correct person, and reply with information relevant to your request.',
    responseTime: 'within one business day',
    icon: <FiSend />,
    teamIcon: <FiMessageCircle />,
    teamTitle: 'The team handling your enquiry',
    teamDescription: 'Your message will be reviewed first and then assigned to the team member best placed to answer it accurately.',
    teamPoints: ['Enquiry and context review', 'Routing to the appropriate team member', 'Clear response with useful next steps'],
    supportTitle: 'How we will respond',
    supportItems: [
      { icon: <FiSearch />, title: 'Understand the request', description: 'Review the details you submitted so we do not send a generic response.' },
      { icon: <FiUsers />, title: 'Assign the right person', description: 'Direct service, pricing, application, or general questions to the correct team.' },
      { icon: <FiCheckCircle />, title: 'Provide next steps', description: 'Reply with a clear answer, requested information, or the next action required.' },
    ],
    steps: ['We review your enquiry and submitted details', 'The message is assigned to the relevant team member', 'You receive a direct response with the appropriate next step'],
    secondaryLabel: 'Browse Common Questions',
    secondaryPath: '/faq',
  },
  newsletter: {
    eyebrow: 'Subscription Confirmed',
    title: 'You are subscribed to DK IT Staffing updates.',
    personalizedTitle: () => 'Your subscription is confirmed.',
    message: 'Your email has been added successfully. We will share useful career guidance, job-search ideas, and staffing insights without filling your inbox with unnecessary messages.',
    responseTime: 'with future relevant updates',
    icon: <FiMail />,
    teamIcon: <FiFileText />,
    teamTitle: 'Content prepared by our staffing team',
    teamDescription: 'Updates are shaped around practical candidate questions and hiring-market observations from our recruiting work.',
    teamPoints: ['Career and resume guidance', 'Interview and job-search tips', 'Relevant staffing and market updates'],
    supportTitle: 'What you can expect',
    supportItems: [
      { icon: <FiTarget />, title: 'Practical guidance', description: 'Useful steps you can apply to your resume, applications, and interviews.' },
      { icon: <FiBriefcase />, title: 'Hiring insights', description: 'Relevant observations about roles, skills, and candidate expectations.' },
      { icon: <FiMail />, title: 'Respectful updates', description: 'Focused communication rather than frequent or unrelated promotional emails.' },
    ],
    steps: ['Your email is added to the subscriber list', 'Our team prepares relevant candidate and hiring content', 'You receive selected updates when there is something useful to share'],
    secondaryLabel: 'Read Career Resources',
    secondaryPath: '/resources',
  },
};

export default function ThankYou() {
  const [searchParams] = useSearchParams();
  const requestedType = searchParams.get('type') as SubmissionType | null;
  const type: SubmissionType = requestedType && requestedType in CONFIRMATIONS ? requestedType : 'contact';
  const confirmation = CONFIRMATIONS[type];
  const submission = readFormSubmission(type);
  const firstName = submission?.name.split(/\s+/).filter(Boolean)[0] ?? '';
  const pageTitle = firstName ? confirmation.personalizedTitle(firstName) : confirmation.title;

  return (
    <div className="dk-page-bg thank-you-refresh">
      <div className="dk-container">
        <motion.main
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="thank-you-card thank-you-card-expanded"
        >
          <section className="thank-you-hero-copy">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15, type: 'spring', stiffness: 190 }}
              className="thank-you-icon"
            >
              {confirmation.icon}
              <FiCheckCircle className="thank-you-check" />
            </motion.div>

            <span className="thank-you-eyebrow">{confirmation.eyebrow}</span>
            <h1>{pageTitle}</h1>
            <p>{confirmation.message}</p>
            <div className="thank-you-response-time">
              Expected follow-up: <strong>{confirmation.responseTime}</strong>
            </div>
          </section>

          {submission && submission.details.length > 0 && (
            <section className="thank-you-submission-summary" aria-labelledby="submission-summary-title">
              <div className="thank-you-section-heading">
                <div>
                  <span>Submission details</span>
                  <h2 id="submission-summary-title">Here is what we received</h2>
                </div>
                <FiCheck />
              </div>
              <div className="thank-you-detail-grid">
                {submission.details.map((detail) => (
                  <div key={`${detail.label}-${detail.value}`} className="thank-you-detail-item">
                    <span>{detail.label}</span>
                    <strong>{detail.value}</strong>
                  </div>
                ))}
              </div>
              {submission.email && (
                <p className="thank-you-summary-note">
                  We will use <strong>{submission.email}</strong> for the follow-up related to this submission.
                </p>
              )}
            </section>
          )}

          <section className="thank-you-team-layout">
            <div className="thank-you-team-card">
              <div className="thank-you-team-icon">{confirmation.teamIcon}</div>
              <span>Who handles this</span>
              <h2>{confirmation.teamTitle}</h2>
              <p>{confirmation.teamDescription}</p>
              <div className="thank-you-team-points">
                {confirmation.teamPoints.map((point) => (
                  <div key={point}><FiCheck /> <span>{point}</span></div>
                ))}
              </div>
            </div>

            <div className="thank-you-next thank-you-next-refined">
              <h2>What happens next</h2>
              {confirmation.steps.map((step, index) => (
                <div key={step}>
                  <span>{index + 1}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="thank-you-support-section">
            <div className="thank-you-section-heading thank-you-support-heading">
              <div>
                <span>Relevant support</span>
                <h2>{confirmation.supportTitle}</h2>
              </div>
            </div>
            <div className="thank-you-support-grid">
              {confirmation.supportItems.map((item) => (
                <article key={item.title}>
                  <div>{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="thank-you-actions">
            <Link to="/" className="dk-btn dk-btn-primary"><FiHome /> Return Home</Link>
            <Link to={confirmation.secondaryPath} className="dk-btn dk-btn-outline">
              {confirmation.secondaryLabel} <FiArrowRight />
            </Link>
          </div>
        </motion.main>
      </div>
    </div>
  );
}
