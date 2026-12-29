// Staff enter numbers many ways: "9087257274", "609-853-7600", "1-800-SHOP-CVS".
const KEYS = 'abc2def3ghi4jkl5mno6pqrs7tuv8wxyz9';
const toDigits = (phone: string) =>
  phone.toLowerCase().replace(/[a-z]/g, (c) => KEYS.slice(KEYS.indexOf(c)).match(/\d/)![0]).replace(/\D/g, '').slice(-10);

export const telHref = (phone: string) => `tel:+1${toDigits(phone)}`;
export const prettyPhone = (phone: string) => {
  if (/[a-z]/i.test(phone)) return phone;
  const d = toDigits(phone);
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : phone;
};
