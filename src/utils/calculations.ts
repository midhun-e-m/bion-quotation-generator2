import type { Quotation } from '../types/quotation';

export function getSystemPrice(q: Quotation): number {
  return q.pricing.lineItems.reduce((s, l) => s + (l.amount || 0), 0);
}
export function getTotalPayable(q: Quotation): number {
  return getSystemPrice(q) + (q.pricing.additionalPrice || 0);
}
export function getAfterSubsidy(q: Quotation): number {
  return Math.max(0, getTotalPayable(q) - (q.pricing.subsidy || 0));
}

/** PM Surya Ghar residential subsidy: ₹30,000/kW up to 2 kW, ₹18,000 for the 3rd kW, capped at ₹78,000. */
export function pmSuryaGharSubsidy(kw: number): number {
  const a = Math.min(Math.max(kw, 0), 2) * 30000;
  const b = Math.max(Math.min(kw, 3) - 2, 0) * 18000;
  return Math.round(a + b);
}

export interface PaymentLine {
  label: string;
  amount: number;
}

/** "total" rows are a % of the project cost; "balance" rows are a % of what is left after the "total" rows. */
export function getPaymentLines(q: Quotation): PaymentLine[] {
  const total = getTotalPayable(q);
  const upfront = q.paymentRows
    .filter((r) => r.basis === 'total')
    .reduce((s, r) => s + (total * (r.percent || 0)) / 100, 0);
  const balance = total - upfront;
  return q.paymentRows.map((r) => ({
    label: `${r.name} ${r.percent}% of ${r.basis === 'total' ? ' Total amount' : 'balance due'}`,
    amount: r.basis === 'total' ? (total * (r.percent || 0)) / 100 : (balance * (r.percent || 0)) / 100,
  }));
}

export interface RoiRow {
  year: number;
  units: number;
  balance: number;
}

/** Remaining balance after each year: project cost (after subsidy) minus cumulative bill savings. */
export function getRoi(q: Quotation): { yearlyUnits: number; perMonthUnits: number; cost: number; rows: RoiRow[] } {
  const { capacityKw } = q.project;
  const { unitsPerKwPerDay, ratePerUnit, years } = q.roi;
  const yearlyUnits = Math.round(capacityKw * unitsPerKwPerDay * 365);
  const perMonthUnits = Math.round(capacityKw * unitsPerKwPerDay * 30);
  const cost = getAfterSubsidy(q);
  const rows: RoiRow[] = [];
  for (let y = 1; y <= years; y++) {
    rows.push({ year: y, units: yearlyUnits, balance: Math.round(cost - y * yearlyUnits * ratePerUnit) });
  }
  return { yearlyUnits, perMonthUnits, cost, rows };
}

export function ordinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return s[(v - 20) % 10] || s[v] || s[0];
}

export function generateReferenceNumber(): string {
  return `RN/1/${Math.floor(1000 + Math.random() * 9000)}/${Date.now()}`;
}

/** "08 Jul 2026 04:08 pm" */
export function formatGeneratedOn(d: Date = new Date()): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const h = d.getHours();
  const hh = String(h % 12 === 0 ? 12 : h % 12).padStart(2, '0');
  return `${String(d.getDate()).padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()} ${hh}:${String(
    d.getMinutes(),
  ).padStart(2, '0')} ${h >= 12 ? 'pm' : 'am'}`;
}
