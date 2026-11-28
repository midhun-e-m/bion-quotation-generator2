/** Indian grouping, e.g. 364000 -> "₹3,64,000". */
export function formatINR(value: number | string | undefined | null): string {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  if (num === undefined || num === null || Number.isNaN(num)) return '₹0';
  const isNegative = num < 0;
  const numStr = Math.abs(Math.round(num)).toString();
  let formatted: string;
  if (numStr.length <= 3) formatted = numStr;
  else {
    const rest = numStr.substring(0, numStr.length - 3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    formatted = `${rest},${numStr.substring(numStr.length - 3)}`;
  }
  return `${isNegative ? '-' : ''}₹${formatted}`;
}

/** "209000.00 INR" (two decimals), as used in the proposal tables. */
export function inr2(value: number): string {
  return `${(Math.round(value * 100) / 100).toFixed(2)} INR`;
}

/** "209000 INR" (whole rupees), as used in the proposal tables. */
export function inr0(value: number): string {
  return `${Math.round(value)} INR`;
}
