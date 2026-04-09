import {
  FaBolt,
  FaBriefcase,
  FaClock,
  FaCoins,
  FaFileSignature,
  FaLock,
  FaShieldAlt,
  FaUser,
} from 'react-icons/fa'

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
]

export const trustIndicators = [
  { icon: FaBolt, title: 'Fast Approval', description: 'Quick verification and same-day decisions.' },
  { icon: FaCoins, title: 'Low Interest', description: 'Competitive rates to protect your monthly budget.' },
  { icon: FaLock, title: 'Secure Process', description: 'Your personal data stays encrypted and protected.' },
]

export const loanCategories = [
  { icon: FaUser, title: 'Personal Loans', description: 'For education, travel, health, or life events.' },
  { icon: FaBriefcase, title: 'Business Loans', description: 'Flexible financing for growth and operations.' },
  { icon: FaBolt, title: 'Instant Loans', description: 'Fast-track approvals for urgent requirements.' },
  { icon: FaCoins, title: 'Low Interest Loans', description: 'Smart borrowing with affordable repayment plans.' },
]

export const whyChooseUs = [
  { icon: FaClock, title: 'Quick Processing', text: 'Simple steps and faster approvals from start to finish.' },
  { icon: FaFileSignature, title: 'Transparent Terms', text: 'No hidden charges, just clear and fair conditions.' },
  { icon: FaShieldAlt, title: 'Trusted Guidance', text: 'One-on-one support to choose the right loan confidently.' },
]

export const testimonials = [
  { name: 'Aarav Sharma', role: 'Small Business Owner', quote: 'The process was smooth and transparent. I got funds in 24 hours.' },
  { name: 'Priya Singh', role: 'Software Engineer', quote: 'Great support and very reasonable EMI options for my personal loan.' },
  { name: 'Rohan Mehta', role: 'Freelancer', quote: 'Quick emergency loan approval exactly when I needed it most.' },
]

export const faqData = [
  {
    question: 'How fast can I get loan approval?',
    answer: 'Most applications are reviewed the same day, and eligible cases can be approved within a few hours.',
  },
  {
    question: 'Do you check credit score?',
    answer: 'Yes, but we evaluate multiple factors including income stability and repayment capacity.',
  },
  {
    question: 'Are there any hidden charges?',
    answer: 'No hidden fees. All charges are disclosed before final confirmation.',
  },
  {
    question: 'Can I prepay my loan early?',
    answer: 'Yes, prepayment is available with simple terms explained clearly during approval.',
  },
]

export const serviceDetails = [
  {
    title: 'Personal Loan',
    description: 'Flexible personal financing for planned and unplanned expenses.',
    features: ['Up to 5-year tenure', 'Minimal paperwork', 'Fast disbursal'],
    eligibility: ['Age 21-58', 'Stable monthly income', 'Valid identity and address proof'],
    benefits: ['Affordable EMI options', 'Transparent interest rates', 'Personalized support'],
  },
  {
    title: 'Business Loan',
    description: 'Fuel your growth with funding tailored to business needs.',
    features: ['Working capital support', 'Business expansion finance', 'Flexible repayment'],
    eligibility: ['Registered business entity', 'Minimum 1 year operations', 'Basic financial statements'],
    benefits: ['Boost operations quickly', 'Preserve cash flow', 'Competitive interest structure'],
  },
  {
    title: 'Emergency Loan',
    description: 'Immediate financial help for urgent medical, family, or personal situations.',
    features: ['Priority processing', 'Instant eligibility check', 'Quick transfer'],
    eligibility: ['Basic KYC', 'Proof of income', 'Active bank account'],
    benefits: ['Fast access to funds', 'Simple documentation', 'Stress-free process'],
  },
]

export const loanTypes = ['Personal Loan', 'Business Loan', 'Emergency Loan', 'Instant Loan', 'Low Interest Loan']
