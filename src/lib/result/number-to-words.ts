const ONES = [
  "",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
  "Thirteen",
  "Fourteen",
  "Fifteen",
  "Sixteen",
  "Seventeen",
  "Eighteen",
  "Nineteen",
];

const TENS = [
  "",
  "",
  "Twenty",
  "Thirty",
  "Forty",
  "Fifty",
  "Sixty",
  "Seventy",
  "Eighty",
  "Ninety",
];

function below100(n: number): string {
  if (n < 20) return ONES[n];
  const tens = TENS[Math.floor(n / 10)];
  const ones = ONES[n % 10];
  return ones ? `${tens} ${ones}` : tens;
}

function below1000(n: number): string {
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  if (!hundreds) return below100(rest);
  const head = `${ONES[hundreds]} Hundred`;
  return rest ? `${head} and ${below100(rest)}` : head;
}

/**
 * Renders a whole number in title-cased English words, as printed on the result card.
 * Handles 0 through 999,999 — the full range a marks total can occupy.
 */
export function numberToWords(value: number): string {
  const n = Math.trunc(Math.abs(value));
  if (n === 0) return "Zero";

  const thousands = Math.floor(n / 1000);
  const rest = n % 1000;

  if (!thousands) return below1000(rest);

  const head = `${below1000(thousands)} Thousand`;
  if (!rest) return head;
  // Board documents follow British usage: the "and" appears before a sub-hundred remainder,
  // so 1021 reads "One Thousand and Twenty One".
  return rest < 100 ? `${head} and ${below100(rest)}` : `${head} ${below1000(rest)}`;
}
