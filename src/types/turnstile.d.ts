// Cloudflare's security check, loaded by the forms.
interface Window {
  turnstile: {
    render: (container: HTMLElement, options: { sitekey: string; callback: (token: string) => void; 'expired-callback'?: () => void }) => string;
    remove: (widgetId: string) => void;
    reset: (widgetId: string) => void;
  };
}
