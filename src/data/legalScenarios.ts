export type ScenarioCategory =
  | 'Family'
  | 'Cybercrime'
  | 'Traffic'
  | 'Consumer Rights'
  | 'Workplace';

export interface ScenarioOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface LegalScenario {
  id: string;
  title: string;
  category: ScenarioCategory;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  xp: number;
  situation: string;
  options: ScenarioOption[];
  applicableLaw: string;
  actionSteps: string[];
}

export const SCENARIO_CATEGORIES: ScenarioCategory[] = [
  'Family',
  'Cybercrime',
  'Traffic',
  'Consumer Rights',
  'Workplace',
];

export const LEGAL_SCENARIOS: LegalScenario[] = [
  {
    id: 'sc-family-residence',
    title: 'Forced Out of a Shared Household',
    category: 'Family',
    difficulty: 'Intermediate',
    xp: 120,
    situation:
      'Meera lives with her husband and in-laws in a house registered solely in her father-in-law’s name. After a domestic dispute, she is told to leave immediately because she does not own the property. What is her strongest legal position?',
    options: [
      {
        id: 'a',
        label: 'She must leave immediately since her name is not on the property deed.',
        isCorrect: false,
        feedback:
          'Incorrect. Ownership of the deed alone does not defeat a woman’s statutory right to reside in a shared household.',
      },
      {
        id: 'b',
        label:
          'She has a legal right to stay in the shared household and can seek a Protection & Residence Order from a Magistrate.',
        isCorrect: true,
        feedback:
          'Correct! Under the PWDVA 2005, a woman cannot be evicted from the shared household simply because she does not own it.',
      },
      {
        id: 'c',
        label: 'She can only seek help after filing for divorce.',
        isCorrect: false,
        feedback:
          'Not quite. Relief under the Domestic Violence Act is available independently without having to file for divorce.',
      },
    ],
    applicableLaw: 'Protection of Women from Domestic Violence Act (PWDVA), 2005 — Section 17 & 18',
    actionSteps: [
      'Contact the district Protection Officer or women’s helpline (181) for immediate support.',
      'Document any threats, messages, or incidents safely.',
      'Apply to the Judicial Magistrate for a Residence Order and Protection Order.',
    ],
  },
  {
    id: 'sc-cyber-upi',
    title: 'UPI Phishing & Unauthorized Debit',
    category: 'Cybercrime',
    difficulty: 'Beginner',
    xp: 100,
    situation:
      'Rohan receives a call claiming his bank KYC is expiring. He mistakenly shares a screen-sharing code and ₹28,000 is debited from his account via UPI within two minutes. What should he do first?',
    options: [
      {
        id: 'a',
        label: 'Wait 48 hours to see if the bank reverses the transaction automatically.',
        isCorrect: false,
        feedback:
          'Incorrect. Waiting reduces the chance of freezing the stolen funds before scammers withdraw or transfer them.',
      },
      {
        id: 'b',
        label:
          'Immediately call the National Cybercrime Helpline (1930), report on cybercrime.gov.in, and notify his bank to freeze the transaction.',
        isCorrect: true,
        feedback:
          'Correct! Acting within the “golden hour” by calling 1930 and alerting your bank gives authorities the best chance to put a hold on the money.',
      },
      {
        id: 'c',
        label: 'Delete the banking app and ignore further calls.',
        isCorrect: false,
        feedback:
          'Deleting the app does not stop the fraud or preserve transaction evidence needed for recovery.',
      },
    ],
    applicableLaw: 'Information Technology Act, 2000 (Sections 66C & 66D) & RBI Zero-Liability Guidelines',
    actionSteps: [
      'Call 1930 immediately with the transaction ID (UTR), date, and amount.',
      'File a formal report at cybercrime.gov.in and keep the acknowledgement number.',
      'Block compromised UPI/cards via your bank and preserve call logs and screenshots.',
    ],
  },
  {
    id: 'sc-cyber-impersonation',
    title: 'Fake Social Media Account Asking for Money',
    category: 'Cybercrime',
    difficulty: 'Intermediate',
    xp: 120,
    situation:
      'An unknown person creates a fake Instagram profile using Priya’s name and photos and messages her friends asking for urgent UPI loans. How does the law protect her?',
    options: [
      {
        id: 'a',
        label: 'There is no law for fake accounts unless money is stolen directly from Priya.',
        isCorrect: false,
        feedback:
          'Incorrect. Online impersonation and identity theft are criminal offences even before money changes hands.',
      },
      {
        id: 'b',
        label:
          'It is punishable as identity theft and cheating by personation under the IT Act; she can preserve screenshots and file a cybercrime complaint.',
        isCorrect: true,
        feedback:
          'Correct! Using someone else’s identity or photos to deceive others online is a punishable offence under Sections 66C and 66D of the IT Act.',
      },
      {
        id: 'c',
        label: 'Only the social media platform can take action; police cannot register a complaint.',
        isCorrect: false,
        feedback:
          'Police cyber cells can investigate and register complaints under the IT Act and BNS in addition to platform takedowns.',
      },
    ],
    applicableLaw: 'Information Technology Act, 2000 — Sections 66C (Identity Theft) & 66D',
    actionSteps: [
      'Collect screenshots of the fake profile URL, messages, and UPI IDs.',
      'Alert friends immediately so nobody transfers money.',
      'Report the profile on the platform and submit a complaint on cybercrime.gov.in.',
    ],
  },
  {
    id: 'sc-traffic-digilocker',
    title: 'Traffic Check & Digital Driving Licence',
    category: 'Traffic',
    difficulty: 'Beginner',
    xp: 90,
    situation:
      'Arjun is stopped at a routine traffic check and has left his physical wallet at home. However, he has his valid Driving Licence and RC stored in the official DigiLocker app. Can traffic police refuse it?',
    options: [
      {
        id: 'a',
        label: 'Yes, only laminated physical cards are legally valid in India.',
        isCorrect: false,
        feedback:
          'Incorrect. Electronic copies stored in official apps like DigiLocker and mParivahan are legally recognized nationwide.',
      },
      {
        id: 'b',
        label:
          'No, digital documents shown in DigiLocker or mParivahan are legally at par with physical originals.',
        isCorrect: true,
        feedback:
          'Correct! Under the amended Motor Vehicles Rules and IT Act, traffic authorities must accept valid documents from DigiLocker or mParivahan.',
      },
      {
        id: 'c',
        label: 'They are only valid inside your home state.',
        isCorrect: false,
        feedback:
          'Not quite. DigiLocker and mParivahan records are valid across all Indian states and union territories.',
      },
    ],
    applicableLaw: 'Motor Vehicles Act (Amended 2019) & IT Act, 2000 (Digital Records)',
    actionSteps: [
      'Keep your Driving Licence, RC, Insurance, and PUC synced in DigiLocker or mParivahan.',
      'Politely show the official app (not just a phone gallery photo).',
      'Ask for a formal e-challan receipt if any penalty is issued.',
    ],
  },
  {
    id: 'sc-traffic-samaritan',
    title: 'Helping a Road Accident Victim',
    category: 'Traffic',
    difficulty: 'Beginner',
    xp: 100,
    situation:
      'While driving home, Kavya witnesses a scooter accident. She wants to take the injured rider to the nearest hospital, but hesitates out of fear of long police questioning and hospital bills. What does Indian law say?',
    options: [
      {
        id: 'a',
        label: 'She must pay the emergency hospital admission deposit before leaving.',
        isCorrect: false,
        feedback:
          'Incorrect. Hospitals cannot force a Good Samaritan to pay medical bills or detention deposits.',
      },
      {
        id: 'b',
        label:
          'As a Good Samaritan, she is legally protected from liability, harassment, and forced personal details when helping an accident victim.',
        isCorrect: true,
        feedback:
          'Correct! Section 134A of the Motor Vehicles Act protects Good Samaritans from civil/criminal liability and unnecessary police or hospital detention.',
      },
      {
        id: 'c',
        label: 'Only ambulance staff are legally allowed to move an injured person.',
        isCorrect: false,
        feedback:
          'While calling 108/112 is recommended, bystanders acting in good faith are fully protected when helping save a life.',
      },
    ],
    applicableLaw: 'Motor Vehicles Act (Amended 2019) — Section 134A (Good Samaritan Protection)',
    actionSteps: [
      'Call 108 / 112 for emergency medical help immediately.',
      'If transporting the victim, you can leave the hospital right after handing them over.',
      'You are not required to disclose your name or personal details unless you choose to be a witness.',
    ],
  },
  {
    id: 'sc-consumer-defect',
    title: 'Defective Laptop & Refused Refund',
    category: 'Consumer Rights',
    difficulty: 'Intermediate',
    xp: 120,
    situation:
      'Vikram buys a laptop from an e-commerce app. It arrives with a cracked screen, and the seller refuses a replacement or refund citing a “no return” label on the product page. What can Vikram do?',
    options: [
      {
        id: 'a',
        label: 'Accept the loss because the product page said “no return”.',
        isCorrect: false,
        feedback:
          'Incorrect. A “no return” label cannot override a consumer’s legal right to receive a safe, non-defective product.',
      },
      {
        id: 'b',
        label:
          'File a consumer complaint online via e-Daakhil or National Consumer Helpline (1915) seeking replacement, refund, and compensation.',
        isCorrect: true,
        feedback:
          'Correct! The Consumer Protection Act 2019 covers e-commerce platforms and lets you file complaints online from the city where you live.',
      },
      {
        id: 'c',
        label: 'He must travel to the seller’s warehouse city to file a case.',
        isCorrect: false,
        feedback:
          'Under the 2019 Act, you can file a complaint in the Consumer Commission where *you* reside or work.',
      },
    ],
    applicableLaw: 'Consumer Protection Act, 2019 — E-Commerce Rules & Product Liability',
    actionSteps: [
      'Keep the invoice, unboxing photos/video, and chat/email rejections.',
      'Lodge a grievance with the National Consumer Helpline (1915 / consumerhelpline.gov.in).',
      'If unresolved, file a formal case online on the e-Daakhil portal.',
    ],
  },
  {
    id: 'sc-workplace-salary',
    title: 'Unpaid Final Settlement After Resigning',
    category: 'Workplace',
    difficulty: 'Intermediate',
    xp: 130,
    situation:
      'After completing her full notice period and handover, Ananya’s former employer refuses to pay her final month’s salary and pending reimbursements for over 60 days. What is her best legal step?',
    options: [
      {
        id: 'a',
        label: 'Since she resigned, the company can withhold her final salary indefinitely.',
        isCorrect: false,
        feedback:
          'Incorrect. Earned wages cannot be arbitrarily withheld after an employee completes their contractual obligations.',
      },
      {
        id: 'b',
        label:
          'Send a written demand/legal notice keeping proof of her handover, and escalate to the Labour Commissioner or civil recovery process if unpaid.',
        isCorrect: true,
        feedback:
          'Correct! Written documentation creates a strong record, and Labour authorities or civil courts can enforce payment of earned wages.',
      },
      {
        id: 'c',
        label: 'Post confidential company files online to pressure management.',
        isCorrect: false,
        feedback:
          'Never share confidential company data—that can violate NDAs or the IT Act and weaken your own legal standing.',
      },
    ],
    applicableLaw: 'Payment of Wages Act, 1936 / Code on Wages & Indian Contract Act, 1872',
    actionSteps: [
      'Save your offer letter, resignation acceptance, handover email, and payslips.',
      'Send a polite, formal email requesting settlement within 7–15 days.',
      'If ignored, send a legal notice or file a grievance with the jurisdictional Labour Commissioner.',
    ],
  },
  {
    id: 'sc-workplace-posh',
    title: 'Addressing Workplace Sexual Harassment',
    category: 'Workplace',
    difficulty: 'Advanced',
    xp: 150,
    situation:
      'A colleague repeatedly sends inappropriate late-night messages and makes unwelcome comments at a company with 45 employees. The employee wants a confidential, safe way to report it. What does the law require?',
    options: [
      {
        id: 'a',
        label: 'Only companies with over 500 employees must have a complaint mechanism.',
        isCorrect: false,
        feedback:
          'Incorrect. Under the PoSH Act, every workplace with 10 or more employees must constitute an Internal Committee (IC).',
      },
      {
        id: 'b',
        label:
          'She can file a confidential written complaint with the company’s Internal Committee (IC) under the PoSH Act, which must inquire within statutory timelines.',
        isCorrect: true,
        feedback:
          'Correct! The PoSH Act, 2013 mandates an Internal Committee (with an external member) and strict confidentiality throughout the inquiry.',
      },
      {
        id: 'c',
        label: 'She must confront the colleague alone before HR can listen.',
        isCorrect: false,
        feedback:
          'Not true. Victims are never required to confront the respondent directly to seek protection or file a complaint.',
      },
    ],
    applicableLaw: 'Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 (PoSH)',
    actionSteps: [
      'Preserve screenshots, emails, dates, and witness details securely.',
      'Submit a written complaint to the Internal Committee (IC) within 3 months of the incident.',
      'If the company lacks an IC, approach the District Local Committee (LC) or SHe-Box portal.',
    ],
  },
];
