export type LawCategory =
  | 'Constitutional'
  | 'Criminal Justice'
  | 'Rights & Welfare'
  | 'Digital & Cyber'
  | 'Civil & Commercial'
  | 'Daily Life';

export interface IndianLaw {
  id: string;
  title: string;
  shortCode: string;
  year: string;
  category: LawCategory;
  summary: string;
  whyItMatters: string;
  keyPoints: string[];
  everydayExample: string;
  importantSections: string[];
  readTime: string;
}

export const LAW_CATEGORIES: LawCategory[] = [
  'Constitutional',
  'Criminal Justice',
  'Rights & Welfare',
  'Digital & Cyber',
  'Civil & Commercial',
  'Daily Life',
];

export const INDIAN_LAWS: IndianLaw[] = [
  {
    id: 'constitution-of-india',
    title: 'Constitution of India — Fundamental Rights',
    shortCode: 'COI',
    year: '1950',
    category: 'Constitutional',
    summary:
      'The supreme law of India that guarantees basic human freedoms and equality to every citizen, while limiting how the government can use its power.',
    whyItMatters:
      'If any government action unfairly restricts your freedom, speech, equality, or dignity, you can directly approach the High Court or Supreme Court to enforce these rights.',
    keyPoints: [
      'Equality before the law (Article 14) and protection against unfair discrimination (Article 15).',
      'Freedom of speech, expression, movement, and profession (Article 19) with reasonable limits.',
      'Right to life and personal liberty (Article 21), including privacy and a fair trial.',
      'Right to constitutional remedies (Article 32) — lets citizens move the Supreme Court directly.',
    ],
    everydayExample:
      'A citizen can challenge an unfair government ban or arbitrary arrest by filing a writ petition in court under Article 32 or Article 226.',
    importantSections: ['Article 14', 'Article 19', 'Article 21', 'Article 32'],
    readTime: '4 min read',
  },
  {
    id: 'bns-2023',
    title: 'Bharatiya Nyaya Sanhita (BNS)',
    shortCode: 'BNS 2023',
    year: '2023',
    category: 'Criminal Justice',
    summary:
      'India’s updated criminal code that replaces the Indian Penal Code (IPC) of 1860. It defines crimes and sets out the punishments for them in modern terms.',
    whyItMatters:
      'Knowing what constitutes an offence—and your right to self-defence—helps citizens stay informed and recognize criminal behaviour, including new offences like snatching and organized crime.',
    keyPoints: [
      'Replaces the old IPC with simplified, reorganized sections and updated penalties.',
      'Introduces community service as a punishment for select minor offences.',
      'Strengthens laws covering crimes against women, children, and organized syndicates.',
      'Clearly defines the right of private defence to protect yourself or your property.',
    ],
    everydayExample:
      'Chain-snatching is now explicitly categorized as a specific offence under the BNS, allowing police to charge offenders more directly.',
    importantSections: ['Right of Private Defence', 'Snatching', 'Community Service'],
    readTime: '5 min read',
  },
  {
    id: 'bnss-2023',
    title: 'Bharatiya Nagarik Suraksha Sanhita (BNSS)',
    shortCode: 'BNSS 2023',
    year: '2023',
    category: 'Criminal Justice',
    summary:
      'The procedural law replacing the CrPC of 1973. It explains how police investigate crimes, how arrests happen, and how criminal trials move through court.',
    whyItMatters:
      'It directly protects citizens during police interactions—such as filing an FIR from any police station (Zero FIR) and getting timely updates on investigations.',
    keyPoints: [
      'Allows Zero FIR: you can report a serious crime at any police station, regardless of location.',
      'Encourages e-FIR filing electronically for faster complaint registration.',
      'Sets clearer timelines for police investigations, forensic collection, and court judgments.',
      'Mandates that arrested persons be informed of the grounds of arrest and their right to bail.',
    ],
    everydayExample:
      'If your wallet is stolen while travelling to another city, you can file a Zero FIR at the nearest police station instead of waiting to return home.',
    importantSections: ['Zero FIR', 'e-FIR', 'Arrest & Bail Safeguards'],
    readTime: '4 min read',
  },
  {
    id: 'bsa-2023',
    title: 'Bharatiya Sakshya Adhiniyam (BSA)',
    shortCode: 'BSA 2023',
    year: '2023',
    category: 'Criminal Justice',
    summary:
      'Replaces the Indian Evidence Act of 1872 and defines what proof—including digital messages, emails, and CCTV footage—is valid in Indian courts.',
    whyItMatters:
      'Because most disputes today involve phones, UPI receipts, and emails, knowing how digital records are treated as evidence is essential.',
    keyPoints: [
      'Recognizes electronic and digital records as primary legal evidence.',
      'Requires proper certification for electronic evidence so it cannot be easily tampered with.',
      'Modernizes rules on witness statements, confessions, and cross-examination.',
    ],
    everydayExample:
      'WhatsApp messages, email threads, and bank SMS alerts can be presented as valid proof in court when properly certified.',
    importantSections: ['Electronic Records', 'Primary Evidence', 'Certification Rules'],
    readTime: '3 min read',
  },
  {
    id: 'consumer-protection-2019',
    title: 'Consumer Protection Act',
    shortCode: 'CPA 2019',
    year: '2019',
    category: 'Rights & Welfare',
    summary:
      'Protects buyers against defective goods, poor services, hidden charges, and misleading advertisements—both in physical stores and on e-commerce apps.',
    whyItMatters:
      'Gives you an affordable, fast-track way to claim refunds, replacements, or compensation without needing an expensive lawyer.',
    keyPoints: [
      'Right to safety, information, choice, and redressal against unfair trade practices.',
      'Covers e-commerce platforms, requiring clear return, refund, and grievance details.',
      'Lets you file complaints online from the city where you live or work (e-Daakhil).',
      'Penalizes fake reviews and misleading celebrity endorsements.',
    ],
    everydayExample:
      'If an online store refuses to refund a clearly damaged product delivered to you, you can file a complaint on the e-Daakhil portal from home.',
    importantSections: ['Section 2(9) Consumer Rights', 'Product Liability', 'e-Daakhil'],
    readTime: '4 min read',
  },
  {
    id: 'rti-2005',
    title: 'Right to Information Act',
    shortCode: 'RTI 2005',
    year: '2005',
    category: 'Rights & Welfare',
    summary:
      'Empowers every Indian citizen to request official information and records from government departments, promoting transparency and accountability.',
    whyItMatters:
      'You can check the status of pending passports, public road budgets, exam answer sheets, or welfare schemes with a simple ₹10 application.',
    keyPoints: [
      'Government offices must generally reply within 30 days (48 hours for life-or-liberty issues).',
      'Very low application fee (typically ₹10; waived for Below Poverty Line applicants).',
      'You do not have to explain *why* you want the information.',
      'If no reply is given or information is wrongly denied, you can file a First and Second Appeal.',
    ],
    everydayExample:
      'Residents can file an RTI to see how much public money was sanctioned and spent on repairing a pothole-ridden street in their ward.',
    importantSections: ['Section 6 Request', 'Section 7 (30-Day Limit)', 'Section 19 Appeals'],
    readTime: '3 min read',
  },
  {
    id: 'it-act-2000',
    title: 'Information Technology Act',
    shortCode: 'IT Act',
    year: '2000',
    category: 'Digital & Cyber',
    summary:
      'India’s primary cyber law governing electronic contracts, digital signatures, online fraud, hacking, and cybercrime.',
    whyItMatters:
      'Protects individuals and businesses from phishing, identity theft, account hacking, and unauthorized sharing of private images online.',
    keyPoints: [
      'Gives legal validity to digital signatures and online agreements.',
      'Criminalizes identity theft (impersonation online) and hacking of computer systems.',
      'Prohibits sharing obscene or private images without consent.',
      'Allows victims to report financial cyber fraud quickly via cybercrime.gov.in or helpline 1930.',
    ],
    everydayExample:
      'If a scammer creates a fake social media profile using your photos to ask your friends for money, it is punishable as identity theft under the IT Act.',
    importantSections: ['Section 43', 'Section 66C Identity Theft', 'Section 66E Privacy'],
    readTime: '4 min read',
  },
  {
    id: 'dpdp-2023',
    title: 'Digital Personal Data Protection Act',
    shortCode: 'DPDP 2023',
    year: '2023',
    category: 'Digital & Cyber',
    summary:
      'Sets clear rules for how apps, websites, and companies collect, store, and use your personal digital data in India.',
    whyItMatters:
      'Companies must ask for your clear, free consent before collecting personal information and must keep it secure from leaks.',
    keyPoints: [
      'Consent must be clear, specific, and easy to withdraw whenever you choose.',
      'You have the right to ask what data a company holds about you and request deletion.',
      'Special safeguards apply to children’s personal data (verifiable parental consent).',
      'Heavy penalties apply to companies that fail to prevent major data breaches.',
    ],
    everydayExample:
      'When you delete your account on an app, you can request the company to erase your personal data unless the law requires keeping it.',
    importantSections: ['Consent Notice', 'Right to Erasure', 'Breach Notification'],
    readTime: '3 min read',
  },
  {
    id: 'contract-act-1872',
    title: 'Indian Contract Act',
    shortCode: 'ICA 1872',
    year: '1872',
    category: 'Civil & Commercial',
    summary:
      'Explains what makes an agreement legally binding—from renting an apartment and hiring a freelancer to signing a job offer or business partnership.',
    whyItMatters:
      'Helps you avoid unfair clauses and understand what compensation you can claim when someone breaks a promise you both agreed to.',
    keyPoints: [
      'A valid contract needs an offer, acceptance, lawful purpose, and consideration (something of value).',
      'Consent must be free—agreements made by force, fraud, or trickery can be cancelled.',
      'Minors (under 18) cannot enter into binding contracts.',
      'The injured party can claim damages or ask the court to stop a breach.',
    ],
    everydayExample:
      'A written freelance agreement stating the project scope, deadline, and payment fee is enforceable under the Indian Contract Act.',
    importantSections: ['Section 10 Valid Contract', 'Section 14 Free Consent', 'Section 73 Damages'],
    readTime: '4 min read',
  },
  {
    id: 'domestic-violence-2005',
    title: 'Protection of Women from Domestic Violence Act',
    shortCode: 'PWDVA 2005',
    year: '2005',
    category: 'Rights & Welfare',
    summary:
      'A civil law designed to protect women from physical, emotional, verbal, sexual, and economic abuse inside the household.',
    whyItMatters:
      'Offers fast, practical relief—such as protection orders and the right to stay in the shared home—without immediately needing a criminal conviction.',
    keyPoints: [
      'Covers not just physical violence, but also financial control and verbal/emotional abuse.',
      'Guarantees the right to reside in the shared household regardless of property ownership.',
      'Courts can grant protection orders, monetary relief, and temporary child custody.',
      'Protection Officers and legal aid are available at the district level to assist applicants.',
    ],
    everydayExample:
      'A woman facing threats or eviction from her matrimonial home can apply to the Magistrate for an urgent residence and protection order.',
    importantSections: ['Section 17 Right to Reside', 'Section 18 Protection Order', 'Section 20 Monetary Relief'],
    readTime: '4 min read',
  },
  {
    id: 'motor-vehicles-act',
    title: 'Motor Vehicles Act (Amended 2019)',
    shortCode: 'MVA 2019',
    year: '2019',
    category: 'Daily Life',
    summary:
      'Regulates road safety, driving licences, vehicle registration, traffic rules, third-party insurance, and penalties across India.',
    whyItMatters:
      'Every driver, rider, and pedestrian relies on this law—including Good Samaritan protections for people who help accident victims.',
    keyPoints: [
      'Accepts digital driving licences and RC stored in DigiLocker or mParivahan.',
      'Sets strict penalties for drunk driving, speeding, and driving without a helmet/seatbelt.',
      'Protects “Good Samaritans” who rush accident victims to hospitals from unnecessary harassment.',
      'Requires mandatory third-party motor insurance to compensate accident victims.',
    ],
    everydayExample:
      'Showing your valid driving licence and insurance inside the official DigiLocker app is legally accepted during traffic checks.',
    importantSections: ['Section 134A Good Samaritan', 'Section 185 Drunk Driving', 'DigiLocker Validity'],
    readTime: '3 min read',
  },
  {
    id: 'rte-2009',
    title: 'Right to Education Act',
    shortCode: 'RTE 2009',
    year: '2009',
    category: 'Rights & Welfare',
    summary:
      'Guarantees free and compulsory elementary education for every child in India between the ages of 6 and 14 under Article 21A.',
    whyItMatters:
      'Ensures no child is denied schooling due to financial hardship and requires private unaided schools to reserve seats for disadvantaged children.',
    keyPoints: [
      'Free and compulsory education from Class 1 to Class 8 in neighbourhood schools.',
      '25% seat reservation in entry-level classes of private unaided schools for eligible families.',
      'Prohibits capitation fees (donations) and screening tests during elementary admission.',
      'Bans physical punishment and mental harassment of students.',
    ],
    everydayExample:
      'Families meeting income or category eligibility can apply through their state RTE portal for 25% reserved admission in local private schools.',
    importantSections: ['Article 21A', 'Section 12(1)(c) 25% Quota', 'Section 17 No Harassment'],
    readTime: '3 min read',
  },
];
