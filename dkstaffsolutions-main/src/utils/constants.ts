// FormSubmit email — replace with your actual email address
export const FORMSUBMIT_EMAIL = 'contact.dkitstaffing@gmail.com';
export const FORM_SUBMIT_URL = `https://formsubmit.co/${FORMSUBMIT_EMAIL}`;
export const FORM_SUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`;

export const SITE_NAME = 'DK IT Staffing Solutions';
export const SITE_TAGLINE = 'Helping Talented Professionals Connect With the Right Opportunities';
export const SITE_PHONE = '+91 9133998332';
export const SITE_ADDRESS = '';
export const SITE_EMAIL = 'contact.dkitstaffing@gmail.com';
export const SITE_HOURS = 'Mon – sun: 9:00 AM – 6:00 PM EST';

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Resources', path: '/resources' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
];

export const STATS = [
  { value: 2500, suffix: '+', label: 'Candidates Assisted' },
  { value: 150000, suffix: 'K+', label: 'Applications Submitted', divisor: 1000 },
  { value: 8500, suffix: '+', label: 'Interviews Scheduled' },
  { value: 1800, suffix: '+', label: 'Successful Placements' },
  { value: 8, suffix: '+', label: 'Years of Experience' },
];

export const SERVICES = [
  { icon: 'FaFileAlt', title: 'Resume Review & Enhancement', description: 'Expert review and professional optimization of your resume to stand out to recruiters and applicant tracking systems.' },
  { icon: 'FaBullhorn', title: 'Resume Marketing', description: 'Strategic distribution of your optimized resume to hundreds of relevant companies and recruiters in your target field.' },
  { icon: 'FaPaperPlane', title: 'Job Application Management', description: 'Our team applies to hundreds of relevant job openings on your behalf, saving you time and maximizing your reach.' },
  { icon: 'FaLinkedin', title: 'LinkedIn Optimization', description: 'Complete overhaul of your LinkedIn profile to attract recruiters and improve visibility in talent searches.' },
  { icon: 'FaChalkboardTeacher', title: 'Interview Preparation', description: 'Comprehensive interview coaching, mock sessions, and technical preparation tailored to your target roles.' },
  { icon: 'FaHandshake', title: 'Recruiter Coordination', description: 'Direct coordination with hiring managers and company recruiters to schedule and manage your interviews.' },
  { icon: 'FaComments', title: 'Career Consultation', description: 'One-on-one strategic sessions to define your career path and target the right opportunities for your profile.' },
  { icon: 'FaChartLine', title: 'Application Tracking', description: 'Full transparency into every application submitted on your behalf, with status updates and progress reports.' },
  { icon: 'FaUserTie', title: 'Dedicated Recruiter', description: 'A personal recruiter assigned exclusively to your job search, providing continuous support throughout the process.' },
];

export const INDUSTRIES = [
  { icon: 'FaCode', name: 'Software Development' },
  { icon: 'FaCloud', name: 'Cloud Engineering' },
  { icon: 'FaBrain', name: 'AI & Machine Learning' },
  { icon: 'FaShieldAlt', name: 'Cybersecurity' },
  { icon: 'FaHospital', name: 'Healthcare IT' },
  { icon: 'FaChartBar', name: 'Finance & FinTech' },
  { icon: 'FaCogs', name: 'DevOps & SRE' },
  { icon: 'FaDatabase', name: 'Data Engineering' },
  { icon: 'FaBug', name: 'QA & Testing' },
  { icon: 'FaProjectDiagram', name: 'Business Analysis' },
  { icon: 'FaIndustry', name: 'SAP Consulting' },
  { icon: 'FaSalesforce', name: 'Salesforce' },
];

export const PROCESS_STEPS = [
  { step: '01', title: 'Submit Resume', description: 'Share your resume and career goals with our team to get started on your personalized job search journey.' },
  { step: '02', title: 'Profile Review', description: 'Our expert recruiters thoroughly analyze your background, skills, experience, and target opportunities.' },
  { step: '03', title: 'Career Consultation', description: 'One-on-one strategy session to define your target roles, salary range, location preferences, and timeline.' },
  { step: '04', title: 'Resume Enhancement', description: 'Professional optimization of your resume and LinkedIn profile for maximum recruiter visibility and ATS compatibility.' },
  { step: '05', title: 'Apply to Companies', description: 'Our dedicated team submits applications to hundreds of relevant positions across companies in your target market.' },
  { step: '06', title: 'Interview Scheduling', description: 'We coordinate with hiring teams to schedule interviews at times that work for your availability.' },
  { step: '07', title: 'Interview Preparation', description: 'Expert coaching with mock interviews, technical prep, and company-specific insights to maximize your performance.' },
  { step: '08', title: 'Receive Offer', description: 'Navigate offer negotiations with our guidance to secure the best possible compensation package.' },
  { step: '09', title: 'Placement & Support', description: 'Post-placement onboarding support and continued career guidance to set you up for long-term success.' },
];

export const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'Software Engineer',
    company: 'Enterprise Product Team',
    country: 'USA',
    text: 'DK IT Staffing helped me reposition my resume, target better roles, and prepare for interviews with more confidence.',
    rating: 5,
    image: '/images/testimonials/priya-sharma.svg',
  },
  {
    name: 'Rahul Patel',
    role: 'Cloud Architect',
    company: 'Cloud Consulting Partner',
    country: 'USA',
    text: 'The team understood my AWS and Kubernetes background and kept my cloud job search organized from submission to interview.',
    rating: 5,
    image: '/images/testimonials/rahul-patel.svg',
  },
  {
    name: 'Ananya Singh',
    role: 'Data Engineer',
    company: 'Analytics Platform Company',
    country: 'UK',
    text: 'DK helped me explain my Python, SQL, and Spark work clearly so recruiters could quickly understand my fit.',
    rating: 5,
    image: '/images/testimonials/ananya-singh.svg',
  },
  {
    name: 'Michael Johnson',
    role: 'Cybersecurity Analyst',
    company: 'Financial Technology Team',
    country: 'UK',
    text: 'The guidance helped me position my SOC and SIEM experience for the right cybersecurity roles.',
    rating: 5,
    image: '/images/testimonials/michael-johnson.svg',
  },
  {
    name: 'Kavya Reddy',
    role: 'SAP Consultant',
    company: 'Enterprise Systems Group',
    country: 'USA',
    text: 'My SAP profile was marketed clearly, and the interview preparation made every conversation feel easier.',
    rating: 5,
    image: '/images/testimonials/kavya-reddy.svg',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Who can use DK IT Staffing Solutions services?',
    answer: 'Our services are available for IT professionals including fresh graduates, experienced professionals, OPT/CPT students, H1B visa holders, Green Card holders, and other eligible candidates seeking IT roles in the USA, UK, and India.',
  },
  {
    question: 'What types of IT roles do you assist with?',
    answer: 'We cover a wide range of IT roles including Software Development, Cloud Engineering, DevOps, Data Engineering, Cybersecurity, AI/ML, QA Testing, Business Analysis, SAP, Salesforce, and many more technical and semi-technical positions.',
  },
  {
    question: 'How does the application process work?',
    answer: 'After your initial consultation and profile review, our dedicated recruiters apply to hundreds of relevant positions on your behalf, coordinate with companies for interviews, and support you through offer negotiation and placement.',
  },
  {
    question: 'Do you guarantee job placement?',
    answer: 'We do not make guarantees about placement outcomes. Our goal is to maximize your opportunities by leveraging our recruiter network, optimizing your profile, and applying to the most relevant positions. Results depend on multiple factors including skills, market conditions, and individual performance.',
  },
  {
    question: 'How many applications will be submitted on my behalf?',
    answer: 'Our team submits applications to hundreds of relevant positions matching your profile, target roles, and preferred locations. The exact number varies based on market availability and your specific requirements.',
  },
  {
    question: 'When do I pay for the service?',
    answer: 'You only pay the agreed service fee after you have successfully secured a job placement. There are no upfront costs. The fee structure is discussed transparently during your consultation.',
  },
  {
    question: 'Do you work with candidates in the USA, UK, and India?',
    answer: 'Yes, we actively support IT job seekers in the United States, the United Kingdom, and India, with knowledge of work authorization requirements and local market conditions in all three regions.',
  },
  {
    question: 'How long does the process typically take?',
    answer: 'The timeline varies by candidate, market conditions, and role availability. Our team works with urgency to maximize the speed and volume of your applications. Many candidates begin receiving interview calls within weeks of starting.',
  },
  {
    question: 'Will I know which companies you apply to?',
    answer: 'Yes. We maintain full transparency about your job search. You will receive regular updates on applications submitted, companies contacted, and interview opportunities scheduled.',
  },
  {
    question: 'Is interview preparation included?',
    answer: 'Yes, interview preparation is a core part of our service. We provide mock interviews, technical coaching, behavioral guidance, and company-specific preparation to maximize your performance.',
  },
];

export const PRICING_PLANS = [
  {
    name: 'Starter',
    icon: 'FaRocket',
    description: 'For candidates starting their IT career journey',
    features: [
      'Resume Review',
      'Basic LinkedIn Optimization',
      'Job Application Support',
      'Career Consultation (1 session)',
      'Application Tracking',
      'Email Support',
    ],
    highlighted: false,
    cta: 'Get Quote',
  },
  {
    name: 'Professional',
    icon: 'FaStar',
    description: 'Our most popular plan for active job seekers',
    features: [
      'Full Resume Enhancement',
      'Complete LinkedIn Optimization',
      'Unlimited Job Applications',
      'Career Consultation (3 sessions)',
      'Interview Preparation',
      'Recruiter Coordination',
      'Application Tracking Dashboard',
      'Priority Support',
    ],
    highlighted: true,
    cta: 'Get Quote',
    badge: 'Most Popular',
  },
  {
    name: 'Premium',
    icon: 'FaCrown',
    description: 'Comprehensive support for maximum opportunities',
    features: [
      'Everything in Professional',
      'Dedicated Personal Recruiter',
      'Advanced Resume Marketing',
      'Mock Interview Sessions',
      'Salary Negotiation Coaching',
      'Post-Placement Support',
      'Networking Strategy',
      '24/7 WhatsApp Support',
    ],
    highlighted: false,
    cta: 'Get Quote',
  },
  {
    name: 'Enterprise',
    icon: 'FaBuilding',
    description: 'Custom solutions for teams and organizations',
    features: [
      'Everything in Premium',
      'Team Placement (5+ candidates)',
      'Custom Reporting',
      'Dedicated Account Manager',
      'Corporate Partnership',
      'Bulk Application Management',
      'Custom Integration',
      'SLA Agreement',
    ],
    highlighted: false,
    cta: 'Contact Us',
  },
];

export const BLOG_POSTS = [
  {
    title: 'Technology Skills Employers Continue to Prioritize',
    excerpt: 'Discover the most sought-after technologies and skills that employers are looking for in the current job market.',
    category: 'Hiring Trends',
    date: 'Career Guide',
    image: '/images/resources/hiring-trends.svg',
    readTime: '5 min read',
  },
  {
    title: 'How to Craft an ATS-Friendly IT Resume',
    excerpt: 'Step-by-step guide to optimizing your resume to pass applicant tracking systems and reach human recruiters.',
    category: 'Resume Tips',
    date: 'Resume Guide',
    image: '/images/resources/resume-guide.svg',
    readTime: '7 min read',
  },
  {
    title: 'Mastering Technical Interviews: A Comprehensive Guide',
    excerpt: 'Proven strategies and preparation techniques to perform confidently in technical and behavioral interviews.',
    category: 'Interview Tips',
    date: 'Interview Guide',
    image: '/images/resources/interview-guide.svg',
    readTime: '8 min read',
  },
  {
    title: 'OPT/CPT Job Search: What You Need to Know',
    excerpt: 'A complete guide for international students navigating the US job market on OPT and CPT visa status.',
    category: 'Career Tips',
    date: 'International Search',
    image: '/images/resources/international-search.svg',
    readTime: '6 min read',
  },
  {
    title: 'LinkedIn Profile Optimization for IT Professionals',
    excerpt: 'Expert tips to transform your LinkedIn profile into a recruiter magnet that generates inbound opportunities.',
    category: 'Career Tips',
    date: 'Profile Guide',
    image: '/images/resources/linkedin-guide.svg',
    readTime: '5 min read',
  },
  {
    title: 'Understanding H1B Sponsorship: A Practical Overview',
    excerpt: 'Key insights for IT professionals on what H1B sponsorship means, how it works, and what to look for in employers.',
    category: 'Visa & Immigration',
    date: 'Work Authorization',
    image: '/images/resources/work-authorization.svg',
    readTime: '9 min read',
  },
];


export const SOCIAL_LINKS = {
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  facebook: 'https://facebook.com',
  instagram: 'https://instagram.com',
  youtube: 'https://youtube.com',
};

export const COMPANY_LOGOS = [
  'Microsoft', 'Amazon', 'Google', 'IBM', 'Oracle',
  'Salesforce', 'SAP', 'Accenture', 'Deloitte', 'Capgemini',
];

export const VALUES = [
  { icon: 'FaHeart', title: 'Integrity', description: 'Transparent, honest communication at every step of your career journey.' },
  { icon: 'FaStar', title: 'Excellence', description: 'We hold ourselves to the highest standards in everything we do for our candidates.' },
  { icon: 'FaUsers', title: 'Dedication', description: 'Fully committed to maximizing every opportunity available to you.' },
  { icon: 'FaHandshake', title: 'Partnership', description: 'We succeed when you succeed — your goals are our goals.' },
];

export const TIMELINE_EVENTS = [
  { year: '2016', title: 'Company Founded', description: 'DK IT Staffing was established with a mission to bridge the gap between IT talent and top employers.' },
  { year: '2018', title: 'UK Expansion', description: 'Extended our services to the United Kingdom, building a strong network of employers and candidates.' },
  { year: '2020', title: '500+ Placements', description: 'Celebrated a major milestone with over 500 successful IT job placements across both markets.' },
  { year: '2022', title: 'Advanced Career Services', description: 'Launched comprehensive interview coaching, LinkedIn optimization, and dedicated recruiter programs.' },
  { year: '2024', title: '1800+ Placements', description: 'Reached 1800+ successful placements while maintaining our commitment to personalized, quality service.' },
  { year: '2025', title: 'Expanding Impact', description: 'Continuing to grow our recruiter network, industry partnerships, and candidate success programs.' },
];
