import { SITE_CONFIG } from './config/studio';
export type ContactDeliveryResult = { kind: 'sent' } | { kind: 'email'; href: string } | { kind: 'error' };

// Student inquiries intentionally stay on the email path until the studio approves
// a provider and guardian/privacy requirements. No video or birthday enters this service.
export async function deliverContact(kind: 'general' | 'student', fields: Record<string, string>): Promise<ContactDeliveryResult> {
  const subject = kind === 'student' ? 'New student inquiry' : 'General studio question';
  const body = Object.entries(fields).filter(([, value]) => value.trim()).map(([key, value]) => `${key.replace(/([A-Z])/g, ' $1')}: ${value}`).join('\n');
  const endpoint = kind === 'general' ? import.meta.env.VITE_GENERAL_FORM_ENDPOINT?.trim() : undefined;
  if (endpoint) {
    try {
      const url = new URL(endpoint);
      if (url.protocol !== 'https:' || url.hostname !== 'formspree.io' || !/^\/f\/[a-zA-Z0-9]+$/.test(url.pathname)) return { kind: 'error' };
      const response = await fetch(url.href, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ ...fields, _subject: subject }), signal: AbortSignal.timeout(10000) });
      return response.ok ? { kind: 'sent' } : { kind: 'error' };
    } catch { return { kind: 'error' }; }
  }
  return { kind: 'email', href: `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` };
}
