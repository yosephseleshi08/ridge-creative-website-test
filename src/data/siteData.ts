export type RoutePath =
  | '/'
  | '/check'
  | '/the-handoff'
  | '/menu-on-a-phone'
  | '/price-consistency'
  | '/privacy';

export const LEADS_API_ENDPOINT = '/api/leads';
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xwllbkpo';
export const CONTACT_EMAIL = 'yoseph@ridgewebstudio.com';

// Leave empty to hide the WhatsApp row completely in the About section.
export const WHATSAPP_PHONE = '';

export const LEAD_STORAGE_KEY = 'ridge_creative_lead_submission_v1';

export interface PriceItem {
  id: string;
  label: string;
  price: string;
  note: string;
}

// Single source of truth for the four prices
export const FOUR_PRICES: PriceItem[] = [
  {
    id: 'fix',
    label: 'One focused fix',
    price: '$250 once',
    note: 'One thing we agree on in writing',
  },
  {
    id: 'build',
    label: 'New website or redesign',
    price: 'from $399 once',
    note: 'Exact number quoted after I look at your site',
  },
  {
    id: 'essential',
    label: 'Essential Care · one grouped update request/mo',
    price: '$49 /month',
    note: 'One grouped update request each month',
  },
  {
    id: 'managed',
    label: 'Managed Care · up to four grouped requests/mo',
    price: '$99 /month',
    note: 'Up to four grouped update requests each month',
  },
];

export interface ProblemPageData {
  route: '/the-handoff' | '/menu-on-a-phone' | '/price-consistency';
  number: string;
  cardHeadline: string;
  cardBody: string;
  footerLabel: string;
  pageHeadline: string;
  explanation: string;
  examples: string[];
  honestLine?: string;
}

export const PROBLEM_PAGES: ProblemPageData[] = [
  {
    route: '/the-handoff',
    number: '01',
    cardHeadline: 'Your Order button sends guests to another website.',
    cardBody:
      "They start on your website. They finish paying somewhere else, with someone else's name at the top.",
    footerLabel: 'Your Order button sends guests away',
    pageHeadline: 'Your Order button sends guests away.',
    explanation:
      'A guest taps Order on your website. The page that opens belongs to another company. Your name is small or missing, and the guest finishes there instead of with you.',
    examples: [
      'A regular taps Order and lands on a page with a different logo at the top.',
      'A guest is asked to create an account before they can pay.',
      'Next time, they search the app instead of your website, because that is where they finished last time.',
    ],
  },
  {
    route: '/menu-on-a-phone',
    number: '02',
    cardHeadline: 'Your menu is hard to read on a phone.',
    cardBody: 'It opens as a file or a photo. Guests pinch, zoom, and give up.',
    footerLabel: 'Your menu is hard to read on a phone',
    pageHeadline: 'Your menu is hard to read on a phone.',
    explanation:
      'It opens as a file or a photo. The text is tiny. Guests pinch, zoom, scroll sideways, and leave.',
    examples: [
      'Someone opens your menu at a red light and cannot read it before it turns green.',
      'A guest zooms in on one section and loses their place scrolling back out.',
      'A catering planner cannot find your party options and emails a competitor.',
    ],
  },
  {
    route: '/price-consistency',
    number: '03',
    cardHeadline: 'Your prices are different in different places.',
    cardBody:
      'The same dish costs one amount on your website and more on the apps. Guests notice.',
    footerLabel: 'Your prices are different in different places',
    pageHeadline: 'Your prices are different in different places.',
    explanation:
      'The same dish shows one price on your website and a higher one on the apps. Sometimes it is deliberate. Sometimes nobody noticed.',
    examples: [
      'A guest checks both, sees the gap, and does not know which is real.',
      'Someone orders on the app at the higher price and feels overcharged afterward.',
      "A regular tells a friend your prices went up, when only the app's did.",
    ],
    honestLine:
      "Sometimes a higher app price is on purpose, to cover the app's fee. That is a fair choice. The problem is when your own website is the harder place to order.",
  },
];

export interface CheckQuestion {
  id: number;
  question: string;
  issueStatement: string;
}

export const CHECK_QUESTIONS: CheckQuestion[] = [
  {
    id: 1,
    question: 'Can a guest read your menu on a phone without zooming?',
    issueStatement: 'Your menu needs zooming on a phone.',
  },
  {
    id: 2,
    question: 'Does the page that opens when they tap Order look like your restaurant?',
    issueStatement: 'Your Order button opens a page that looks like another website.',
  },
  {
    id: 3,
    question: 'Can a guest place an order in three taps or fewer?',
    issueStatement: 'Placing an order takes more than three taps.',
  },
  {
    id: 4,
    question: 'Are your prices the same on your website and on the apps?',
    issueStatement: 'Your prices are different on your website and the apps.',
  },
  {
    id: 5,
    question: 'Can someone ask about a party or catering with one tap?',
    issueStatement: 'Guests cannot ask about a party or catering with one tap.',
  },
  {
    id: 6,
    question: "Are your hours and this week's specials up to date?",
    issueStatement: "Your hours or this week's specials may be out of date.",
  },
];

export function getScoreBand(score: number): string {
  if (score >= 5) return 'Your guest path is in good shape.';
  if (score >= 3) return 'A few things are worth a look.';
  return 'Guests are hitting walls before they can order.';
}

export const RECEIPT_ROWS = [
  { label: 'Herb-Roasted Half Chicken', value: '$24.00', bold: false },
  { label: 'Tax', value: '$2.22', bold: false },
  { label: 'Tip', value: '$3.00', bold: false },
  { label: 'Order total', value: '$29.22', bold: true },
  { label: 'Card processing (2.90% + $0.30)', value: '$1.15', bold: false },
  { label: 'To the restaurant', value: '$28.07', bold: true },
];

export const STAYS_THE_SAME_ITEMS = [
  'Your ordering system — Toast, Square or Clover',
  'Your kitchen and how tickets reach it',
  'Your staff and their routine',
  'Your menu and your prices',
  'Your website and its address',
];

export const WHAT_I_CHANGE_ITEMS = [
  'Your menu becomes easy to read and tap on a phone',
  'Your Order button opens the right page, on the food',
  'Your party and catering questions come through a real form',
  'You message me a change and get a dated picture back when it is live',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do I need a new website?',
    answer:
      'Only if you want one. Most owners need one fix, $250. A new site or redesign starts at $399, and I quote the exact number after I look.',
  },
  {
    question: 'What does the $250 fix cover?',
    answer:
      'One thing we agree on in writing: a menu that reads on a phone, an Order button that opens the right page, or a party form. $100 (40%) starts the work, and the remaining $150 is due once it is live and approved.',
  },
  {
    question: 'What is a grouped update request?',
    answer:
      'One message from you with every change you want that month — dishes, prices, hours, photos. I make them together and send back a dated picture.',
  },
  {
    question: 'What is the difference between $49 and $99?',
    answer:
      'How many grouped update requests a month: one on Essential Care, up to four on Managed Care. Everything else is the same.',
  },
  {
    question: 'Do I have to leave my ordering system?',
    answer: 'No. You keep Toast, Square or Clover. Nothing gets replaced.',
  },
  {
    question: 'I use Toast. Can you help?',
    answer:
      "Yes, with your menu, your Order button and your party form. Guests still pay on Toast. I can't send orders into Toast.",
  },
  {
    question: 'I use Square. Can guests order on my own website?',
    answer:
      'Yes, using Square Direct (verified in Square Sandbox). Builds start from $399 with a 50% deposit to start, and we run a test order together on your account before your final balance is due.',
  },
  {
    question: 'Do I have to stop using DoorDash or Uber Eats?',
    answer: 'No. Keep them.',
  },
  {
    question: 'When do I pay?',
    answer:
      '$250 Fix: $100 (40%) to start, $150 once live and approved. $399+ Custom Build: 50% deposit to start, balance after test-order sign-off. Care ($49/$99/mo): billed monthly starting after launch/approval. Stop any time.',
  },
  {
    question: 'What if I want to stop?',
    answer: 'Tell me any time. There is no contract. Your Order button goes back to how it was.',
  },
  {
    question: 'Is the free picture really free?',
    answer:
      'Yes. No card, no call, no obligation. It is a design example — no payment is taken and no order is sent.',
  },
  {
    question: 'Why should I trust you?',
    answer:
      "You shouldn't have to take my word for it. The review is free, you only pay the remaining balance after approval or test-order sign-off, and you can stop any time.",
  },
  {
    question: "What does 'POS' mean?",
    answer:
      "It's the system at your counter that takes orders and payments, like Toast, Square or Clover.",
  },
];

export const VALID_ROUTES: RoutePath[] = [
  '/',
  '/check',
  '/the-handoff',
  '/menu-on-a-phone',
  '/price-consistency',
  '/privacy',
];

export function normalizeRoute(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(clean as RoutePath)) {
    return clean as RoutePath;
  }
  return '/';
}
