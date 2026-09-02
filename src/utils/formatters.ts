/**
 * Global budget display formatter for ProjectVeto.
 * Ensures all user-facing budget values display with explicit and unambiguous units.
 * Examples:
 *   ₹50,000
 *   ₹1,50,000
 *   ₹2,00,000–₹5,00,000
 *   ₹3.5 lakh
 * 
 * Never emits ambiguous values such as:
 *   ₹1.5, ₹3.5, ₹7.5
 */
export function formatBudgetDisplay(val: string | number | undefined | null): string {
  if (val === undefined || val === null || val === '') return '₹0';

  let str = String(val).trim();

  // Strip trailing annotations like "(Target Allocation)" or "(Modeled Downside)"
  str = str.replace(/\s*\([^)]*\)/g, '').trim();

  // If already properly formatted with full rupee digits or explicit lakh/crore suffix
  // e.g. "₹1,50,000", "₹50,000", "₹3.5 lakh", "₹2,00,000–₹5,00,000"
  if (/^₹?\d{1,3}(,\d{2,3})*(\+)?$/.test(str)) {
    return str.startsWith('₹') ? str : `₹${str}`;
  }

  // Handle bare numbers or decimals like "1.5", "3.5", "7.5", "15" or "₹1.5", "₹3.5"
  const bareMatch = str.match(/^₹?(\d+(?:\.\d+)?)\s*(\+)?$/);
  if (bareMatch) {
    const num = parseFloat(bareMatch[1]);
    const plus = bareMatch[2] || '';
    if (num < 100) {
      return `₹${num} lakh${plus}`;
    }
    return `₹${num.toLocaleString('en-IN')}${plus}`;
  }

  // Handle ranges like "₹1.7–₹2.7 lakh" or "1.7-2.7"
  const rangeDecimalMatch = str.match(/^₹?(\d+(?:\.\d+)?)\s*[–-]\s*₹?(\d+(?:\.\d+)?)\s*lakh(\+)?$/i);
  if (rangeDecimalMatch) {
    return `₹${rangeDecimalMatch[1]}–₹${rangeDecimalMatch[2]} lakh${rangeDecimalMatch[3] || ''}`;
  }

  // Catch any isolated "₹X.X" without a unit
  str = str.replace(/₹(\d+(?:\.\d+)?)(?!\s*(lakh|crore|k|,|\d))/gi, '₹$1 lakh');

  if (!str.startsWith('₹') && !str.toLowerCase().startsWith('under') && !str.toLowerCase().startsWith('over')) {
    str = `₹${str}`;
  }

  return str;
}
