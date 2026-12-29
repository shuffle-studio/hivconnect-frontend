import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { emailSuggestion, looksLikeEmail } from '../../lib/email-check';
import { prettyPhone } from '../../lib/phone';

const PAYLOAD_URL = import.meta.env.PUBLIC_PAYLOAD_URL || 'https://login.hivconnectcentralnj.com';
const siteKey = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY as string | undefined;

const empty = { firstName: '', lastName: '', reach: 'email', email: '', phone: '', leaveMessage: false, county: '', inquiryType: '', message: '', consentGiven: false };
type Data = typeof empty;
type Errors = Partial<Record<keyof Data | 'turnstile' | 'form', string>>;

const REACH = [['email', 'Email'], ['call', 'Phone call'], ['text', 'Text']];
const ABOUT = [['services', 'Finding a service'], ['testing', 'Getting tested'], ['treatment', 'HIV treatment'], ['support', 'Housing, food, rides or other support'], ['planning-council', 'The Planning Council'], ['other', 'Something else']];

function check(d: Data): Errors {
  const e: Errors = {};
  if (!d.firstName.trim()) e.firstName = 'Enter your first name.';
  if (!d.lastName.trim()) e.lastName = 'Enter your last name.';
  if (!d.email.trim()) e.email = 'Enter your email address.';
  else if (!looksLikeEmail(d.email)) e.email = 'This address is missing something. It should look like name@example.com.';
  const digits = d.phone.replace(/\D/g, '').replace(/^1/, '');
  if (d.reach !== 'email' && !digits) e.phone = `Enter the number to ${d.reach}.`;
  else if (digits && digits.length !== 10) e.phone = 'Enter all 10 digits, starting with the area code.';
  if (!d.inquiryType) e.inquiryType = 'Pick the closest one.';
  if (!d.message.trim()) e.message = 'Write a short message.';
  if (!d.consentGiven) e.consentGiven = 'Check this box so we can answer you.';
  return e;
}

// How to reach them travels at the end of the message, where staff read it.
function howToReach(d: Data) {
  const by = REACH.find(([value]) => value === d.reach)![1];
  return `Best way to reach me: ${by}.${d.reach === 'email' ? '' : d.leaveMessage ? ' OK to say this is HIV Connect in a message.' : ' Please do not mention HIV in a message.'}`;
}

export default function ContactForm() {
  const [data, setData] = useState<Data>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [emailDone, setEmailDone] = useState(false);
  const [token, setToken] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);

  useEffect(() => {
    if (!siteKey) return;
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.onload = () => {
      if (box.current) widget.current = window.turnstile.render(box.current, { sitekey: siteKey, callback: setToken, 'expired-callback': () => setToken('') });
    };
    document.head.appendChild(script);
    return () => {
      if (widget.current) window.turnstile?.remove(widget.current);
      script.remove();
    };
  }, []);

  const set = (changes: Partial<Data>) => {
    setData((d) => ({ ...d, ...changes }));
    setErrors((e) => Object.fromEntries(Object.entries(e).filter(([key]) => !(key in changes))));
  };
  const show = (found: Errors) => {
    setErrors(found);
    // Move to the first problem once it is on the page.
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-form-error]')?.focus());
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const found = check(data);
    if (siteKey && !token) found.turnstile = 'Finish the security check, then send.';
    if (Object.keys(found).length) return show(found);
    // The admin turns away messages without a security check, and preview copies have none.
    if (!siteKey && location.hostname.endsWith('.pages.dev')) return show({ form: 'This is a preview, so sending is off. Your answers look complete.' });
    setSending(true);
    try {
      const response = await fetch(`${PAYLOAD_URL}/api/contact-submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'new',
          fullName: `${data.firstName.trim()} ${data.lastName.trim()}`,
          firstName: data.firstName.trim(),
          lastName: data.lastName.trim(),
          email: data.email.trim(),
          phone: data.phone.trim() ? prettyPhone(data.phone) : '',
          county: data.county || undefined,
          inquiryType: data.inquiryType,
          message: `${data.message.trim()}\n\n${howToReach(data)}`,
          consentGiven: true,
          turnstileToken: token,
        }),
      });
      if (response.ok) {
        window.location.href = '/success/';
        return;
      }
      const body = await response.json().catch(() => ({}));
      const badEmail = body?.errors?.some((e: any) => e?.data?.field === 'email' || e?.data?.errors?.some((f: any) => f?.path === 'email'));
      show(badEmail
        ? { email: "Mail can't be delivered to this address. Check the spelling." }
        : { form: "Your message didn't send. Try again, or call Jennifer at (848) 202-6131." });
    } catch {
      show({ form: "Your message didn't send. Check your connection and try again, or call Jennifer at (848) 202-6131." });
    } finally {
      setSending(false);
      // A security check works once, so a second try needs a new one.
      if (widget.current) { window.turnstile?.reset(widget.current); setToken(''); }
    }
  };

  const bad = (key: keyof Errors) => ({ 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `${key}-error` : undefined });
  const Problem = ({ of }: { of: keyof Errors }): ReactNode => errors[of] ? <p id={`${of}-error`} className="problem">{errors[of]}</p> : null;
  const suggestion = emailDone ? emailSuggestion(data.email) : null;

  return (
    <form ref={form} className="contact-form" onSubmit={submit} noValidate>
      <div className="pair">
        <div>
          <label htmlFor="first-name">First name</label>
          <input id="first-name" autoComplete="given-name" value={data.firstName} onChange={(e) => set({ firstName: e.target.value })} {...bad('firstName')} />
          <Problem of="firstName" />
        </div>
        <div>
          <label htmlFor="last-name">Last name</label>
          <input id="last-name" autoComplete="family-name" value={data.lastName} onChange={(e) => set({ lastName: e.target.value })} {...bad('lastName')} />
          <Problem of="lastName" />
        </div>
      </div>

      <fieldset>
        <legend>Best way to reach you</legend>
        <div className="picks">
          {REACH.map(([value, label]) => (
            <label key={value}><input type="radio" name="reach" value={value} checked={data.reach === value} onChange={() => set({ reach: value, phone: data.phone })} /><span>{label}</span></label>
          ))}
        </div>
      </fieldset>

      <div className="pair">
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="email" value={data.email} onFocus={() => setEmailDone(false)} onBlur={() => setEmailDone(true)} onChange={(e) => set({ email: e.target.value })} {...bad('email')} />
          <Problem of="email" />
          <div role="status">
            {suggestion && <p className="hint">Did you mean <button type="button" onClick={() => set({ email: suggestion })}>{suggestion}</button>?</p>}
            {emailDone && !suggestion && !errors.email && looksLikeEmail(data.email) && <p className="hint">We'll write to {data.email.trim()}.</p>}
          </div>
        </div>
        <div>
          <label htmlFor="phone">Phone{data.reach === 'email' && ' (optional)'}</label>
          <input id="phone" type="tel" autoComplete="tel" value={data.phone} onChange={(e) => set({ phone: e.target.value })} {...bad('phone')} />
          <Problem of="phone" />
        </div>
      </div>
      {data.reach !== 'email' && (
        <label className="tick"><input type="checkbox" checked={data.leaveMessage} onChange={(e) => set({ leaveMessage: e.target.checked })} /><span>You can say you're from HIV Connect if someone else might see or hear the message.</span></label>
      )}

      <div className="pair">
        <div>
          <label htmlFor="about">What it's about</label>
          <select id="about" value={data.inquiryType} onChange={(e) => set({ inquiryType: e.target.value })} {...bad('inquiryType')}>
            <option value="">Choose one</option>
            {ABOUT.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <Problem of="inquiryType" />
        </div>
        <div>
          <label htmlFor="county">County (optional)</label>
          <select id="county" autoComplete="off" value={data.county} onChange={(e) => set({ county: e.target.value })}>
            <option value="">Choose one</option>
            <option value="middlesex">Middlesex</option>
            <option value="somerset">Somerset</option>
            <option value="hunterdon">Hunterdon</option>
            <option value="other">Somewhere else</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message">Your message</label>
        <textarea id="message" rows={4} value={data.message} onChange={(e) => set({ message: e.target.value })} {...bad('message')} />
        <Problem of="message" />
      </div>

      <div>
        <label className="tick"><input type="checkbox" checked={data.consentGiven} onChange={(e) => set({ consentGiven: e.target.checked })} {...bad('consentGiven')} /><span>The Planning Council can use what I wrote here to answer me.</span></label>
        <Problem of="consentGiven" />
      </div>

      {siteKey && <div><div ref={box} /><Problem of="turnstile" /></div>}
      {errors.form && <p className="problem" role="alert" tabIndex={-1} data-form-error>{errors.form}</p>}
      <button type="submit" className="call" disabled={sending}>{sending ? 'Sending' : 'Send message'}</button>
    </form>
  );
}
