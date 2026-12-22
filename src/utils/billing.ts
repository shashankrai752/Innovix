export const EMAIL_HREF =
  'mailto:2300560100197@bbdniit.ac.in?subject=enquiry%20for%20billing%20software';

export const EMAIL_ADDRESS = '2300560100197@bbdniit.ac.in';

export type BillingCycle = 'monthly' | 'annual';

export interface InvoiceLineItem {
  id: string;
  name: string;
  hsn: string;
  qty: number;
  unitPrice: number;
  gstRate: number; // e.g., 18 for 18%
}

export interface GstBreakdown {
  taxableValue: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
  grandTotal: number;
}

export function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatINR(amount: number, includeDecimals = false): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: includeDecimals ? 2 : 0,
    maximumFractionDigits: includeDecimals ? 2 : 0,
  }).format(safeAmount);
}

export function computeGstBreakdown(
  items: InvoiceLineItem[],
  interState: boolean
): GstBreakdown {
  let taxableValue = 0;
  let totalTax = 0;

  for (const item of items) {
    const lineBase = Math.max(0, item.qty) * Math.max(0, item.unitPrice);
    const lineTax = (lineBase * Math.max(0, item.gstRate)) / 100;
    taxableValue += lineBase;
    totalTax += lineTax;
  }

  taxableValue = roundCurrency(taxableValue);
  totalTax = roundCurrency(totalTax);

  const cgst = interState ? 0 : roundCurrency(totalTax / 2);
  const sgst = interState ? 0 : roundCurrency(totalTax - cgst);
  const igst = interState ? totalTax : 0;
  const grandTotal = roundCurrency(taxableValue + cgst + sgst + igst);

  return { taxableValue, cgst, sgst, igst, totalTax, grandTotal };
}

export function computePlanPrice(
  monthlyBase: number | null,
  cycle: BillingCycle
): { amount: number | null; savingsPerYear: number } {
  if (monthlyBase === null) {
    return { amount: null, savingsPerYear: 0 };
  }
  if (cycle === 'annual') {
    const discountedMonthly = Math.round(monthlyBase * 0.8);
    return {
      amount: discountedMonthly,
      savingsPerYear: (monthlyBase - discountedMonthly) * 12,
    };
  }
  return { amount: monthlyBase, savingsPerYear: 0 };
}

export interface RoiInput {
  monthlyInvoices: number;
  teamMembers: number;
}

export interface RoiResult {
  monthlyHoursSaved: number;
  annualHoursSaved: number;
  annualCostSaved: number;
  reconciliationSpeedup: string;
}

export function computeRoiEstimate({
  monthlyInvoices,
  teamMembers,
}: RoiInput): RoiResult {
  const clampedInvoices = Math.max(50, Math.min(5000, monthlyInvoices));
  const clampedTeam = Math.max(1, Math.min(40, teamMembers));

  // Conservative MSME estimate: ~4.5 minutes saved per invoice (entry, GST check, dispatch)
  // plus ~3 hours/month per staff member in stock/ledger reconciliation.
  const invoiceHours = (clampedInvoices * 4.5) / 60;
  const reconHours = clampedTeam * 3;
  const monthlyHoursSaved = Math.round(invoiceHours + reconHours);
  const annualHoursSaved = monthlyHoursSaved * 12;

  // Blended operational cost of ₹260/hour + avoided late GST/billing error penalties
  const annualCostSaved = Math.round(annualHoursSaved * 260 + clampedInvoices * 12 * 11);

  const reconciliationSpeedup = clampedInvoices >= 1000 ? '5.4x faster' : '3.8x faster';

  return {
    monthlyHoursSaved,
    annualHoursSaved,
    annualCostSaved,
    reconciliationSpeedup,
  };
}
