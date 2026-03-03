/**
 * Format a number with space as thousands separator.
 * e.g. 6619 → "6 619"
 */
export function formatNumber(n) {
  if (n == null) return '';
  return Number(n)
    .toLocaleString('lv-LV')
    .replace(/,/g, ' ');
}

/**
 * Format a month string from "2021-01" to "21-01".
 */
export function formatMonth(monthStr) {
  if (!monthStr || monthStr.length < 7) return monthStr || '';
  return monthStr.slice(2); // "2021-01" → "21-01"
}

/**
 * Format a number as EUR.
 * e.g. 649.5 → "649,50 EUR"
 */
export function formatEur(n) {
  if (n == null) return '';
  return (
    Number(n).toLocaleString('lv-LV', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + ' EUR'
  );
}

/**
 * Format a number as a percentage.
 * e.g. 23.4 → "23,4%"
 */
export function formatPct(n) {
  if (n == null) return '';
  return (
    Number(n).toLocaleString('lv-LV', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }) + '%'
  );
}
