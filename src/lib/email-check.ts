// Catches slips like "gmial.com" and "gmail.con" before a message is sent.
// It only suggests; an unusual address is never refused.
const COMMON = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com', 'aol.com', 'comcast.net', 'verizon.net', 'optonline.net', 'live.com', 'msn.com', 'proton.me', 'rutgers.edu'];
const REAL = ['mail.com', 'ymail.com', 'gmx.com', 'me.com', 'mac.com', 'yahoo.es', 'hotmail.es', 'outlook.es', 'aim.com', 'att.net'];

// Edits between two words, counting swapped neighbors as one.
function edits(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

export const looksLikeEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(email.trim());

/** The address they probably meant, or null when it looks fine. */
export function emailSuggestion(email: string): string | null {
  const [name, domain] = email.trim().toLowerCase().split('@');
  if (!name || !domain || domain.length < 5 || COMMON.includes(domain) || REAL.includes(domain)) return null;
  const close = COMMON.map((c) => [edits(domain, c), c] as const).sort((x, y) => x[0] - y[0])[0];
  return close[0] <= (close[1].length < 8 ? 1 : 2) ? `${email.trim().split('@')[0]}@${close[1]}` : null;
}
