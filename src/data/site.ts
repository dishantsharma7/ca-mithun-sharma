/**
 * Single source of truth for all site content.
 * Every fact here is taken from the existing site (see reference/current-site.html).
 * Edit copy, services or contact details here — components read from this file.
 */

export type Service = {
  id: string
  title: string
  description: string
  codes: string[]
  /** Value used in the WhatsApp enquiry form. */
  enquiry: string
}

export const firm = {
  name: 'Mithun Sharma & Associates',
  proprietor: 'CA Mithun Sharma',
  membershipNo: '532224',
  frn: '027063N',
  constitution: 'Proprietorship firm',
  city: 'Jammu',
  address: {
    area: 'Bahu Plaza',
    pin: '180012',
    line1: 'Hall No. 404, 4th Floor, North Block,',
    line2: 'Bahu Plaza, Jammu – 180012',
    full: 'Hall No. 404, 4th Floor, North Block, Bahu Plaza, Jammu – 180012',
  },
  phone: {
    display: '94191-37206',
    e164: '+919419137206',
    wa: '919419137206',
  },
  email: 'camithunsharma@gmail.com',
  hours: {
    days: 'Monday – Saturday',
    display: '10:00 am – 6:30 pm',
    openMinutes: 10 * 60,
    closeMinutes: 18 * 60 + 30,
  },
  geo: { lat: 32.7047444, lng: 74.8720666 },
} as const

export const intro =
  'A Chartered Accountants firm at Bahu Plaza, Jammu, handling income tax, GST, audit and bank finance work for businesses, contractors and professionals across Jammu & Kashmir.'

export const about =
  'CA Mithun Sharma is a member of The Institute of Chartered Accountants of India and the proprietor of Mithun Sharma & Associates, Chartered Accountants, Jammu. The firm practises in direct and indirect taxation, audit, project finance and corporate compliance, and works with traders, government contractors, MSMEs, medical and retail businesses, companies, societies and government-funded bodies in Jammu & Kashmir.'

export const areasOfPractice = [
  'Income Tax',
  'GST',
  'Audit & Assurance',
  'Project Reports & Bank Finance',
  'TDS',
  'Company & ROC',
  'Certification',
  'Accounting',
] as const

export const services: Service[] = [
  {
    id: 'income-tax',
    title: 'Income Tax',
    description:
      'ITR filing for individuals, firms, companies and trusts; tax planning; replies to notices; appeals before CIT(A).',
    codes: ['ITR 1–7', 'Sec. 143, 148, 270A'],
    enquiry: 'Income Tax / ITR',
  },
  {
    id: 'gst',
    title: 'GST',
    description:
      'Registration, monthly and annual returns, reconciliation, scrutiny and audit replies, revocation, appeals.',
    codes: ['GSTR-1, 3B, 9', 'ASMT-10, DRC-01'],
    enquiry: 'GST',
  },
  {
    id: 'audit',
    title: 'Audit & Assurance',
    description:
      'Tax audit, statutory audit of companies, audit of societies, trusts and government-funded bodies.',
    codes: ['Sec. 44AB', 'Companies Act 2013'],
    enquiry: 'Audit',
  },
  {
    id: 'bank-finance',
    title: 'Project Reports & Bank Finance',
    description:
      'DPRs for PMEGP and Mission YUVA, CMA data, projected balance sheets for CC, OD and term loans.',
    codes: ['PMEGP', 'Mission YUVA', 'CMA'],
    enquiry: 'Project Report / Bank Loan',
  },
  {
    id: 'company-roc',
    title: 'Company & ROC',
    description:
      'Company incorporation, annual ROC filings, director KYC and event-based forms.',
    codes: ['AOC-4', 'MGT-7', 'DIR-3 KYC'],
    enquiry: 'Company / ROC',
  },
  {
    id: 'tds',
    title: 'TDS',
    description:
      'Quarterly TDS returns for businesses and government DDOs, Form 16 / 16A, correction statements.',
    codes: ['24Q', '26Q', '27Q'],
    enquiry: 'TDS',
  },
  {
    id: 'certificates',
    title: 'Certificates',
    description:
      'Net worth, turnover and other CA certificates for tenders, banks and visas.',
    codes: ['With UDIN'],
    enquiry: 'Certificate',
  },
  {
    id: 'accounting',
    title: 'Accounting',
    description:
      'Books of account in Tally, bank statement reconciliation, finalisation of balance sheet and P&L.',
    codes: ['Tally', 'Year-end finalisation'],
    enquiry: 'Accounting',
  },
]

/** Options for the WhatsApp enquiry form, in the order the firm publishes them. */
export const enquiryOptions = [
  'Income Tax / ITR',
  'GST',
  'Audit',
  'Project Report / Bank Loan',
  'Company / ROC',
  'TDS',
  'Certificate',
  'Accounting',
  'Other',
] as const

export const faqs = [
  {
    q: 'Who is CA Mithun Sharma?',
    a: 'CA Mithun Sharma is a Chartered Accountant (ICAI Membership No. 532224) and the proprietor of Mithun Sharma & Associates, Chartered Accountants (FRN 027063N), Bahu Plaza, Jammu.',
  },
  {
    q: 'Where is the office of Mithun Sharma & Associates?',
    a: 'Hall No. 404, 4th Floor, North Block, Bahu Plaza, Jammu – 180012. Office hours are 10:00 am to 6:30 pm.',
  },
  {
    q: 'What work does the firm handle?',
    a: 'Income tax returns and notices, GST registration, returns, scrutiny, audit replies and appeals, tax and statutory audits, project reports (DPR) for PMEGP and Mission YUVA, CMA data and projected balance sheets for bank loans, TDS returns, company and ROC filings, CA certificates and accounting.',
  },
  {
    q: 'Does the firm handle GST notices and income tax notices?',
    a: 'Yes. The firm drafts replies to GST notices such as ASMT-10 and DRC-01, GST appeals, and replies to income tax notices under sections 143, 148 and 270A, including appeals before CIT(A).',
  },
  {
    q: 'Which areas does the firm serve?',
    a: 'Clients are served from across Jammu & Kashmir, including Jammu, Samba, Kathua, Udhampur, Reasi, Rajouri and Poonch.',
  },
  {
    q: 'How can I contact CA Mithun Sharma?',
    a: `Phone / WhatsApp 94191-37206, email camithunsharma@gmail.com, or visit the office at Bahu Plaza, Jammu.`,
  },
]

export const districts = [
  'Jammu',
  'Samba',
  'Kathua',
  'Udhampur',
  'Reasi',
  'Rajouri',
  'Poonch',
] as const

export const disclaimer =
  'This website is maintained for information purposes only and does not constitute advertisement, solicitation or an invitation for professional work, in line with the Code of Ethics and website guidelines of The Institute of Chartered Accountants of India. By accessing this website, the visitor acknowledges having sought information on their own accord. Nothing on this website is professional advice; no client–CA relationship is created by its use.'

export const navItems = [
  { id: 'practice', label: 'Practice areas' },
  { id: 'firm', label: 'The firm' },
  { id: 'coverage', label: 'Coverage' },
  { id: 'faq', label: 'FAQs' },
  { id: 'contact', label: 'Contact' },
] as const
