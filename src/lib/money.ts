function rupeeFormat(fractionDigits: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });
}

const whole = rupeeFormat(0);
const withPaise = rupeeFormat(2);

/** Formats integer paise, e.g. 12300 -> "₹123" and 12350 -> "₹123.50". */
export function formatPaise(paise: number): string {
  if (!Number.isInteger(paise)) throw new RangeError("Money must be integer paise");
  return (paise % 100 === 0 ? whole : withPaise).format(paise / 100);
}
