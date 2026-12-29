// The admin's preview pane shows this site in a frame and sends the form as
// someone types. This paints those values onto the page. It loads only inside
// a frame, and listens only to the admin.
import { prettyHours } from './hours';
import { prettyPhone } from './phone';

const ADMIN = new URL(import.meta.env.PUBLIC_PAYLOAD_URL || 'https://login.hivconnectcentralnj.com').origin;
const TYPE = 'payload-live-preview';

const get = (data: any, path: string) => path.split('.').reduce((v, key) => v?.[key], data);
const all = <T extends HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];

function paintText(data: any) {
  for (const el of all('[data-live]')) {
    const value = String(get(data, el.dataset.live!) ?? '').trim();
    el.textContent = /phone/.test(el.dataset.live!) ? prettyPhone(value) : value;
  }
  for (const el of all('[data-live-hours]')) {
    el.textContent = prettyHours(get(data, `hours.${el.dataset.liveHours}`));
  }
  for (const el of all('[data-live-show]')) el.hidden = !get(data, el.dataset.liveShow!);
  for (const el of all<HTMLAnchorElement>('[data-live-href]')) {
    const [prefix, path] = el.dataset.liveHref!.split('|');
    const value = String(get(data, path) ?? '');
    // Only web, phone and email links, whatever was typed.
    if (prefix || /^https?:\/\//i.test(value)) el.href = prefix + value;
    else el.removeAttribute('href');
  }
}

const media = new Map<number, Promise<any>>();
const loadMedia = (photo: any) => {
  if (!photo || typeof photo === 'object') return Promise.resolve(photo);
  if (!media.has(photo)) {
    media.set(photo, fetch(`${ADMIN}/api/media/${photo}`).then((r) => (r.ok ? r.json() : null)).catch(() => null));
  }
  return media.get(photo)!;
};

const shown = new Map<string, string>();
let latest = 0;
async function paintPhotos(data: any) {
  const turn = ++latest;
  const slots = all('[data-photo-slot]');
  const rows = slots.map((fig) => {
    const slot = fig.dataset.photoSlot!;
    return data[slot] ?? data.subpages?.find((row: any) => row?.page === slot);
  });
  const files = await Promise.all(rows.map((row) => loadMedia(row?.photo)));
  if (turn !== latest) return; // something newer was typed while this loaded
  const first = shown.size === 0;
  slots.forEach((fig, i) => {
    const slot = fig.dataset.photoSlot!;
    const img = fig.querySelector('img')!;
    const file = files[i];
    img.src = file?.url ? new URL(file.url, ADMIN).href : img.dataset.standard!;
    img.alt = file?.url ? file.alt || '' : img.dataset.standardAlt!;
    fig.querySelector('[data-credit]')!.textContent = file?.url ? rows[i].credit || '' : fig.dataset.standardCredit!;
    fig.querySelector<HTMLElement>('[data-which]')!.textContent = file?.url ? 'Your photo' : 'Standard photo';
    if (!first && shown.get(slot) !== img.src) fig.scrollIntoView({ block: 'center' });
    shown.set(slot, img.src);
  });
}

window.addEventListener('message', ({ origin, source, data: message }) => {
  if (origin !== ADMIN || source !== window.parent || message?.type !== TYPE || !message.data) return;
  if (message.globalSlug === 'page-photos') paintPhotos(message.data);
  if (message.collectionSlug === 'providers') paintText(message.data);
});

for (const el of all('[data-preview-note]')) el.hidden = false;
window.parent.postMessage({ type: TYPE, ready: true }, ADMIN);
