import type { InvoiceLineItem } from '../utils/billing';

export interface StackLayer {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  accent: 'indigo' | 'cyan' | 'emerald' | 'violet';
  summary: string;
  capabilities: string[];
  metricLabel: string;
  metricValue: string;
  previewRows: { label: string; value: string; tone?: 'emerald' | 'cyan' | 'indigo' | 'muted' }[];
}

export const STACK_LAYERS: StackLayer[] = [
  {
    id: 'ai-automation',
    index: '01',
    shortTitle: 'AI Capture',
    title: 'AI Capture & Workflow Engine',
    subtitle: 'Document parsing, rule routing & exception alerts',
    accent: 'cyan',
    summary:
      'Turns vendor PDFs, scanned purchase bills, and delivery challans into verified draft entries. Flags HSN mismatches, duplicate invoice numbers, and unusual price jumps before approval.',
    capabilities: [
      'Line-item extraction with HSN & GSTIN validation',
      'Automated low-stock purchase order drafts',
      'Custom multi-level approval chains by invoice value',
    ],
    metricLabel: 'Manual entry eliminated',
    metricValue: '84%',
    previewRows: [
      { label: 'Vendor Bill Scan', value: '99.2% match', tone: 'cyan' },
      { label: 'HSN Auto-Code', value: '1,420 SKUs', tone: 'emerald' },
      { label: 'Duplicate Block', value: 'Zero leaks', tone: 'indigo' },
    ],
  },
  {
    id: 'gst-billing',
    index: '02',
    shortTitle: 'GST Billing',
    title: 'GST Billing & Invoicing Core',
    subtitle: 'CGST, SGST, IGST, e-Invoice & e-Way ready',
    accent: 'indigo',
    summary:
      'Generates compliant B2B tax invoices, proformas, credit notes, and recurring retainers tuned to your exact numbering series, freight charges, TCS rules, and discount tiers.',
    capabilities: [
      'Automatic intra-state vs inter-state GST tax splitting',
      'One-click e-Invoice IRN, QR & e-Way bill payload',
      'Dynamic PDF templates with embedded UPI QR codes',
    ],
    metricLabel: 'Avg. invoice creation',
    metricValue: '18 sec',
    previewRows: [
      { label: 'INV-2026-1084', value: '₹1,48,680', tone: 'emerald' },
      { label: 'INV-2026-1085', value: '₹72,400', tone: 'indigo' },
      { label: 'GSTR-1 Payload', value: 'Ready', tone: 'emerald' },
    ],
  },
  {
    id: 'inventory-ledger',
    index: '03',
    shortTitle: 'Inventory',
    title: 'Real-Time Inventory Ledger',
    subtitle: 'Multi-godown, batch tracking & reorder math',
    accent: 'emerald',
    summary:
      'Every billed item deducts stock across branches, factories, or retail counters immediately. Supports batch numbers, serial warranties, expiry alerts, and job-work transfers.',
    capabilities: [
      'Live stock across warehouses, shops & transit vans',
      'FIFO / weighted-average landed cost valuation',
      'Barcode label printing and rapid cycle counts',
    ],
    metricLabel: 'Stock accuracy across sites',
    metricValue: '99.6%',
    previewRows: [
      { label: 'Main Godown', value: '4,280 units', tone: 'emerald' },
      { label: 'Transit Dispatch', value: '310 units', tone: 'cyan' },
      { label: 'Below Reorder', value: '3 SKUs', tone: 'muted' },
    ],
  },
  {
    id: 'finance-sync',
    index: '04',
    shortTitle: 'Cashflow Sync',
    title: 'Cashflow & Accounting Sync',
    subtitle: 'Bank reconciliation, aging & Tally exports',
    accent: 'violet',
    summary:
      'Tracks receivables aging by customer, matches incoming NEFT/RTGS/UPI credits against open bills, and exports clean voucher packages directly for your CA and Tally workflow.',
    capabilities: [
      '30 / 60 / 90-day receivable aging & credit limits',
      'Clean GSTR-1 / 3B JSON & Tally-compatible XML exports',
      'Owner view covering margins, tax liability & net cash',
    ],
    metricLabel: 'Faster monthly close',
    metricValue: '4.2x',
    previewRows: [
      { label: 'Collected MTD', value: '₹42,80,500', tone: 'emerald' },
      { label: 'Net GST Payable', value: '₹3,12,440', tone: 'indigo' },
      { label: 'Tally Sync Pack', value: 'Verified', tone: 'emerald' },
    ],
  },
];

export const INITIAL_INVOICE_ITEMS: InvoiceLineItem[] = [
  {
    id: 'sku-1',
    name: 'SS-304 Precision Valve Assembly',
    hsn: '8481',
    qty: 12,
    unitPrice: 4850,
    gstRate: 18,
  },
  {
    id: 'sku-2',
    name: 'High-Pressure Hydraulic Hose (10m)',
    hsn: '4009',
    qty: 8,
    unitPrice: 1950,
    gstRate: 18,
  },
];

export const ADDON_INVOICE_ITEMS: InvoiceLineItem[] = [
  {
    id: 'sku-3',
    name: 'Digital Flow Gauge Module',
    hsn: '9026',
    qty: 4,
    unitPrice: 3200,
    gstRate: 12,
  },
  {
    id: 'sku-4',
    name: 'On-Site Commissioning & Calibration',
    hsn: '9987',
    qty: 1,
    unitPrice: 6500,
    gstRate: 18,
  },
];

export interface WarehouseStockItem {
  sku: string;
  name: string;
  batch: string;
  qty: number;
  reorderAt: number;
  unitValue: number;
}

export const WAREHOUSE_STOCK: Record<'Central Hub' | 'West Depot' | 'Factory Floor', WarehouseStockItem[]> = {
  'Central Hub': [
    { sku: 'VLV-304', name: 'SS-304 Valve Assembly', batch: 'B-2609', qty: 148, reorderAt: 40, unitValue: 4850 },
    { sku: 'HYD-10M', name: 'Hydraulic Hose 10m', batch: 'B-2611', qty: 24, reorderAt: 30, unitValue: 1950 },
    { sku: 'FLW-902', name: 'Digital Flow Gauge', batch: 'B-2604', qty: 62, reorderAt: 20, unitValue: 3200 },
  ],
  'West Depot': [
    { sku: 'VLV-304', name: 'SS-304 Valve Assembly', batch: 'B-2607', qty: 19, reorderAt: 25, unitValue: 4850 },
    { sku: 'HYD-10M', name: 'Hydraulic Hose 10m', batch: 'B-2610', qty: 84, reorderAt: 20, unitValue: 1950 },
    { sku: 'GSK-118', name: 'PTFE Seal Kit (Pack 20)', batch: 'B-2612', qty: 210, reorderAt: 50, unitValue: 640 },
  ],
  'Factory Floor': [
    { sku: 'PCB-440', name: 'Servo Control Board', batch: 'B-2608', qty: 36, reorderAt: 15, unitValue: 6150 },
    { sku: 'FLW-902', name: 'Digital Flow Gauge', batch: 'B-2606', qty: 11, reorderAt: 15, unitValue: 3200 },
    { sku: 'ENC-IP6', name: 'IP65 Steel Enclosure', batch: 'B-2611', qty: 75, reorderAt: 25, unitValue: 2450 },
  ],
};

export const CASHFLOW_SERIES = [
  { month: 'Jul', billed: 24.5, collected: 21.0 },
  { month: 'Aug', billed: 28.2, collected: 25.8 },
  { month: 'Sep', billed: 31.4, collected: 29.9 },
  { month: 'Oct', billed: 35.8, collected: 33.4 },
  { month: 'Nov', billed: 39.2, collected: 37.9 },
  { month: 'Dec', billed: 44.6, collected: 42.8 },
];

export interface ComparisonItem {
  area: string;
  before: string;
  after: string;
}

export const WORKFLOW_COMPARISON: ComparisonItem[] = [
  {
    area: 'Purchase bill entry',
    before: 'Staff re-types supplier PDFs line by line into spreadsheets and accounting software.',
    after: 'AI extracts supplier GSTIN, HSN codes, quantities, and tax rates into ready-to-approve drafts.',
  },
  {
    area: 'GST return readiness',
    before: 'Last-minute monthly scramble matching paper invoices, credit notes, and rate discrepancies.',
    after: 'Every bill is validated at creation with clean GSTR-1 / 3B JSON and Tally XML exports ready anytime.',
  },
  {
    area: 'Stock across locations',
    before: 'Calls to warehouse supervisors to verify stock before confirming a customer order.',
    after: 'Live batch-wise inventory deducts automatically across godowns, retail counters, and transit.',
  },
  {
    area: 'Payment follow-ups',
    before: 'Overdue balances hide inside manual Excel sheets until cashflow tightens.',
    after: 'Automated aging boards surface overdue buyers early and reconcile NEFT/UPI payments instantly.',
  },
];

export interface ProofStory {
  quote: string;
  name: string;
  role: string;
  company: string;
  metric: string;
  metricLabel: string;
}

export const PROOF_STORIES: ProofStory[] = [
  {
    quote:
      'Off-the-shelf billing apps broke the moment we needed custom weight-to-rate conversions and multi-branch dispatch approvals. INNOVIX built the exact workflow our team actually uses.',
    name: 'Rajesh Kulkarni',
    role: 'Managing Director',
    company: 'Kulkarni Precision Fasteners',
    metric: '19 hrs/wk',
    metricLabel: 'Saved across dispatch & billing',
  },
  {
    quote:
      'Our accountant stopped spending four nights every month chasing missing HSN codes. Purchase bills flow in cleanly and GSTR-1 reconciliation matches on the first pass.',
    name: 'Meera Nair',
    role: 'Operations Head',
    company: 'Vertex Packaging Solutions',
    metric: '99.4%',
    metricLabel: 'First-pass GST accuracy',
  },
  {
    quote:
      'We scaled from one central warehouse to four regional depots without hiring extra back-office clerks. Seeing overdue receivables alongside live stock changed how we extend credit.',
    name: 'Ankit Agarwal',
    role: 'Co-Founder',
    company: 'Agarwal Electricals & Supply',
    metric: '32% faster',
    metricLabel: 'Receivable collection cycle',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyBase: number | null;
  highlight?: boolean;
  ctaLabel: string;
  features: string[];
  footnote: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For growing wholesalers and traders replacing spreadsheets.',
    monthlyBase: 2499,
    ctaLabel: 'Email Us',
    features: [
      'Up to 3 user seats & 1 GSTIN entity',
      'GST invoicing, credit notes & UPI QR PDFs',
      'AI scan for up to 150 purchase bills / month',
      'Single-godown inventory & reorder alerts',
      'GSTR-1 / 3B & Tally XML exports',
    ],
    footnote: 'Onboarding & data import included',
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'For multi-branch MSMEs automating billing, stock, and collections.',
    monthlyBase: 5499,
    highlight: true,
    ctaLabel: 'Email Us',
    features: [
      'Up to 15 user seats & 3 GSTIN entities',
      'Multi-godown, batch & serial inventory control',
      'AI scan for up to 1,000 purchase bills / month',
      'Automated e-Invoice, e-Way & approval rules',
      'Receivable aging, bank match & custom reports',
    ],
    footnote: 'Most chosen by scaling teams',
  },
  {
    id: 'custom',
    name: 'Custom Build',
    tagline: 'Bespoke architecture engineered around your exact industry logic.',
    monthlyBase: null,
    ctaLabel: 'Email Us',
    features: [
      'Unlimited users, branches & GSTIN entities',
      'Custom formulas, BOM, job-work or dealer portals',
      'Private AI automation pipelines & ERP bridges',
      'Dedicated database hosting & role permissions',
      'Direct engineering partnership & SLA support',
    ],
    footnote: 'Scoped transparently after discovery email',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Why choose custom INNOVIX software over generic billing apps?',
    answer:
      'Generic apps force your business to bend around rigid templates—often leaving teams juggling side spreadsheets for pricing tiers, weight conversions, batch tracking, or branch approvals. INNOVIX starts with a rock-solid GST and inventory core and customizes the exact screens, rules, and AI automations your operations require.',
  },
  {
    question: 'Can we migrate our existing customer, SKU, and Tally data?',
    answer:
      'Yes. We map and import your existing ledgers, HSN catalogs, party GSTINs, opening balances, and stock counts from Excel, CSV, or Tally exports so your team can switch cleanly without pausing daily invoicing.',
  },
  {
    question: 'Is the billing output fully GST, e-Invoice, and e-Way bill compliant?',
    answer:
      'Every invoice enforces valid GSTIN checksums, HSN/SAC mapping, automatic CGST/SGST vs IGST calculation, credit/debit note linkage, and structured payloads ready for e-Invoice IRN, e-Way bill generation, and GSTR-1/3B filing.',
  },
  {
    question: 'How does the AI purchase bill capture stay accurate?',
    answer:
      'Extracted line items never post silently to your ledger. The AI pre-fills vendor details, HSN codes, quantities, and tax rates, highlights any discrepancy against your purchase order or past unit price, and routes the draft for one-click human review.',
  },
  {
    question: 'Does INNOVIX support businesses across India regardless of city?',
    answer:
      'Yes. INNOVIX works with manufacturing units, distributors, wholesalers, and service MSMEs across every Indian state, with remote onboarding, multi-state GSTIN support, and cloud reliability engineered for desktop and mobile browsers.',
  },
  {
    question: 'How do we get started or request a tailored walkthrough?',
    answer:
      'Click any Email Us button on this page to send us a brief note about your monthly invoice volume, current tool, and workflow bottlenecks. We respond directly with a tailored architecture outline and transparent deployment plan.',
  },
];
