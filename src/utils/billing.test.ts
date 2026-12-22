import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EMAIL_HREF,
  computeGstBreakdown,
  computePlanPrice,
  computeRoiEstimate,
  formatINR,
} from './billing';

test('EMAIL_HREF matches the exact required mailto redirect', () => {
  assert.equal(
    EMAIL_HREF,
    'mailto:2300560100197@bbdniit.ac.in?subject=enquiry%20for%20billing%20software'
  );
});

test('formatINR formats amounts in Indian grouping', () => {
  assert.equal(formatINR(124800), '₹1,24,800');
  assert.equal(formatINR(4250000), '₹42,50,000');
  assert.equal(formatINR(1234.5, true), '₹1,234.50');
});

test('computeGstBreakdown splits CGST and SGST evenly for intra-state invoices', () => {
  const result = computeGstBreakdown(
    [
      { id: '1', name: 'Servo Controller', hsn: '8537', qty: 2, unitPrice: 5000, gstRate: 18 },
      { id: '2', name: 'Shielded Cable Roll', hsn: '8544', qty: 1, unitPrice: 2500, gstRate: 12 },
    ],
    false
  );

  assert.equal(result.taxableValue, 12500);
  assert.equal(result.totalTax, 2100);
  assert.equal(result.cgst, 1050);
  assert.equal(result.sgst, 1050);
  assert.equal(result.igst, 0);
  assert.equal(result.grandTotal, 14600);
});

test('computeGstBreakdown applies full IGST for inter-state invoices', () => {
  const result = computeGstBreakdown(
    [{ id: '1', name: 'Industrial Pump', hsn: '8413', qty: 1, unitPrice: 10001, gstRate: 18 }],
    true
  );

  assert.equal(result.taxableValue, 10001);
  assert.equal(result.cgst, 0);
  assert.equal(result.sgst, 0);
  assert.equal(result.igst, 1800.18);
  assert.equal(result.grandTotal, 11801.18);
});

test('computePlanPrice applies 20% annual discount and preserves custom null pricing', () => {
  const annual = computePlanPrice(5000, 'annual');
  assert.equal(annual.amount, 4000);
  assert.equal(annual.savingsPerYear, 12000);

  const monthly = computePlanPrice(5000, 'monthly');
  assert.equal(monthly.amount, 5000);
  assert.equal(monthly.savingsPerYear, 0);

  const custom = computePlanPrice(null, 'annual');
  assert.equal(custom.amount, null);
  assert.equal(custom.savingsPerYear, 0);
});

test('computeRoiEstimate scales with volume and clamps out-of-range inputs', () => {
  const low = computeRoiEstimate({ monthlyInvoices: 10, teamMembers: 0 });
  const high = computeRoiEstimate({ monthlyInvoices: 1200, teamMembers: 8 });

  assert.ok(high.annualHoursSaved > low.annualHoursSaved);
  assert.ok(high.annualCostSaved > low.annualCostSaved);
  assert.equal(low.reconciliationSpeedup, '3.8x faster');
  assert.equal(high.reconciliationSpeedup, '5.4x faster');
});
