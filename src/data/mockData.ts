import { FXPackage, EggBatch, FXClient, EggOrder, PricingSettings } from '../types';

export interface PDFGuide {
  id: string;
  title: string;
  description: string;
  category: 'Beginner' | 'Strategy' | 'Risk Management';
  fileSize: string;
  url?: string;
}

export interface VideoLesson {
  id: string;
  title: string;
  youtubeUrl: string;
  duration: string;
  category: string;
  notes: string;
}

export const INITIAL_PDF_GUIDES: PDFGuide[] = [
  {
    id: 'pdf-1',
    title: 'Gold Crown FX: Forex Basics & Market Structure Guide',
    description: 'Master the foundational concepts of currency pairs, pip calculation, and higher timeframe market structure analysis.',
    category: 'Beginner',
    fileSize: '4.2 MB',
  },
  {
    id: 'pdf-2',
    title: 'Price Action & Liquidity Trading Secrets',
    description: 'Advanced institutional order block identification, inducement sweeps, and high-probability entry models.',
    category: 'Strategy',
    fileSize: '6.8 MB',
  },
  {
    id: 'pdf-3',
    title: '1–2% Risk & Capital Preservation Blueprint',
    description: 'Strict risk parameters, position sizing formulas, and drawdown mitigation strategies for funded accounts.',
    category: 'Risk Management',
    fileSize: '3.1 MB',
  },
  {
    id: 'pdf-4',
    title: 'Exness Account Setup & Execution Checklist',
    description: 'Step-by-step setup guide for optimal spreads, leverage settings, and MetaTrader platform integration.',
    category: 'Beginner',
    fileSize: '2.5 MB',
  }
];

export const INITIAL_VIDEO_LESSONS: VideoLesson[] = [
  {
    id: 'vid-1',
    title: 'Candlestick Patterns & Price Action Masterclass',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // Placeholder referral video
    duration: '24 mins',
    category: 'Technical Analysis',
    notes: 'Learn how to read rejection wicks and engulfing candles at key institutional support and resistance zones.'
  },
  {
    id: 'vid-2',
    title: 'Setting Stop-Loss & Take-Profit on MT4/MT5',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: '18 mins',
    category: 'Execution',
    notes: 'Practical tutorial on risk-reward ratio placement and trailing stops.'
  },
  {
    id: 'vid-3',
    title: 'London & New York Killzones Session Timing',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: '32 mins',
    category: 'Market Timing',
    notes: 'Capitalizing on high-volume volatility windows during major financial center openings.'
  }
];

export const INITIAL_FX_PACKAGES: FXPackage[] = [
  {
    id: 'lessons',
    name: 'One-on-One Trading Lessons',
    price: 1500,
    description: 'Single personalized mentorship session covering price action, risk management, and live chart breakdowns.',
    features: [
      '1 Intensive 1-on-1 Zoom Session with CEO',
      'Advanced Price Action & Market Structure',
      'Risk & Capital Management Blueprint',
      'Instant access to Gated FX Trading Secrets Vault'
    ],
    duration: '1 Session / Mentorship',
    popular: true
  },
  {
    id: 'analysis',
    name: 'One-on-One Market Analysis',
    price: 850,
    description: 'Private technical & fundamental breakdown session, pair setups, and weekly market outlook.',
    features: [
      'Deep dive technical analysis on major currency pairs',
      'Fundamental news & macroeconomic breakdown',
      'Customized trading plan review',
      'Full Access to Trading Secrets PDF & Video Vault'
    ],
    duration: '1-Time Breakdown Session'
  },
  {
    id: 'management',
    name: 'Account Management',
    price: 3500,
    description: 'Professional portfolio and risk-managed trading execution by seasoned market experts.',
    features: [
      'Strict professional risk management (1-2% max drawdown)',
      'Transparent weekly profit/loss reporting',
      'Dedicated senior strategist assigned',
      'VIP Lifetime Access to FX Vault & Mentorship'
    ],
    duration: '3 Months Managed Service'
  }
];

export const INITIAL_EGG_BATCHES: EggBatch[] = [
  {
    id: 'tray_30',
    name: '30 Eggs Tray',
    trays: 1,
    eggCount: 30,
    price: 95,
    description: '1 Fresh Farm Tray (30 grade-A large eggs). Perfect for households and daily baking.'
  },
  {
    id: 'pack_60',
    name: '60 Eggs Pack',
    trays: 2,
    eggCount: 60,
    price: 185,
    description: '2 Fresh Farm Trays (60 eggs). Great value pack for medium families and bakers.',
    popular: true
  },
  {
    id: 'bulk_90',
    name: '90 Eggs Bulk Pack',
    trays: 3,
    eggCount: 90,
    price: 270,
    description: '3 Fresh Farm Trays (90 eggs). Bulk wholesale pricing for guesthouses, caterers, and large families.'
  }
];

export const INITIAL_FX_CLIENTS: FXClient[] = [
  {
    id: 'fx-101',
    name: 'Sipho Dlamini',
    email: 'sipho.d@gmail.com',
    phone: '+27 82 456 7890',
    experienceLevel: 'Intermediate',
    wantsMentorship: true,
    packageId: 'lessons',
    packageName: 'One-on-One Trading Lessons',
    goals: 'Want to master London session breakout strategies and disciplined risk management.',
    amountPaid: 1500,
    status: 'Paid',
    date: '2026-11-28'
  },
  {
    id: 'fx-102',
    name: 'Lerato Khumalo',
    email: 'leratokh@outlook.com',
    phone: '+27 73 123 9876',
    experienceLevel: 'Advanced',
    wantsMentorship: false,
    packageId: 'management',
    packageName: 'Account Management',
    goals: 'Portfolio diversification and consistent monthly returns on USD pairs.',
    amountPaid: 3500,
    status: 'Paid',
    date: '2026-11-29'
  },
  {
    id: 'fx-103',
    name: 'Johannes van der Merwe',
    email: 'johannesv@mweb.co.za',
    phone: '+27 83 999 1122',
    experienceLevel: 'Beginner',
    wantsMentorship: true,
    packageId: 'analysis',
    packageName: 'One-on-One Market Analysis',
    goals: 'Understanding support/resistance zones and avoiding emotional trading.',
    amountPaid: 850,
    status: 'Account Created — Pending Payment',
    date: '2026-11-30'
  }
];

export const INITIAL_EGG_ORDERS: EggOrder[] = [
  {
    id: 'egg-501',
    customerName: 'Thabo Mokoena',
    phone: '+27 76 555 4321',
    email: 'thabom@gmail.com',
    batchId: 'pack_60',
    batchName: '60 Eggs Pack',
    quantity: 2,
    totalPrice: 370,
    fulfillmentType: 'Delivery',
    address: '14 Rivonia Road, Sandton, Johannesburg',
    status: 'Delivered',
    date: '2026-11-27'
  },
  {
    id: 'egg-502',
    customerName: 'Nandi Sithole',
    phone: '+27 81 234 5678',
    email: 'nandi.sithole@yahoo.com',
    batchId: 'bulk_90',
    batchName: '90 Eggs Bulk Pack',
    quantity: 1,
    totalPrice: 270,
    fulfillmentType: 'Delivery',
    address: '45 Umhlanga Rocks Drive, Durban',
    status: 'Out for Delivery',
    date: '2026-11-29'
  },
  {
    id: 'egg-503',
    customerName: 'Pieter du Plessis',
    phone: '+27 72 333 8899',
    email: 'pieterdp@vodamail.co.za',
    batchId: 'tray_30',
    batchName: '30 Eggs Tray',
    quantity: 3,
    totalPrice: 285,
    fulfillmentType: 'Collection',
    address: 'Gold Crown Farm Depot, Pretoria West',
    status: 'Pending',
    date: '2026-11-30'
  }
];

export const INITIAL_PRICING: PricingSettings = {
  fxPackages: {
    lessons: 1500,
    analysis: 850,
    management: 3500
  },
  eggBatches: {
    tray_30: 95,
    pack_60: 185,
    bulk_90: 270
  }
};
