// Staff type "08:00 - 17:00". People read "8 am to 5 pm".
const time = (t: string) => {
  const m = t.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!m || +m[1] > 24 || +m[2] > 59) return t.trim();
  const h = +m[1] % 24;
  return `${h % 12 || 12}${m[2] === '00' ? '' : `:${m[2]}`} ${h < 12 ? 'am' : 'pm'}`;
};
export const prettyHours = (hours: string | null | undefined): string =>
  (hours ?? '').trim() ? hours!.split(/\s+-\s+/).map(time).join(' to ') : 'Closed';
