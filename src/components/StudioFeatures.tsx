import { SITE_CONFIG, PACKAGES } from '../config/studio';
import React, { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { deliverContact } from '../contactDelivery';

export function BookingLink({ label = 'Email to book', subject = 'Coaching booking inquiry', className = '' }: { label?: string; subject?: string; className?: string }) {
  return <a className={`inline-flex items-center gap-2 bg-[var(--color-blue)] text-white px-6 py-3 text-xs uppercase tracking-[.18em] font-semibold hover:bg-[var(--color-ink)] ${className}`} href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}`}>{label}<ArrowRight size={16} aria-hidden="true" /></a>;
}

export function PricingPackages({ compact = false }: { compact?: boolean }) {
  return <section id="packages" className="bg-[var(--color-soft)] text-[var(--color-ink)] py-14 sm:py-20">
    <div className="max-w-7xl mx-auto px-6">
      <p className="text-xs uppercase tracking-[.25em] text-[var(--color-blue)] mb-3">Coaching packages</p>
      <h2 className="font-serif text-4xl sm:text-5xl mb-7">A focused start to your training.</h2>
      <div className="grid md:grid-cols-2 gap-5">
        {PACKAGES.map(item => <article key={item.name} className="package-card bg-white border border-[var(--color-pale)] p-6 sm:p-8 flex flex-col">
          <div className="flex items-start justify-between gap-4"><h3 className="font-serif text-3xl">{item.name}</h3><strong className="font-serif text-3xl text-[var(--color-blue)]">{item.price}</strong></div>
          <p className="mt-4 text-sm uppercase tracking-[.13em] text-[var(--color-blue)]">{item.details}</p>
          {!compact && <p className="mt-4 leading-relaxed">{item.description}</p>}
          <p className="mt-4 text-sm">Package expires after six months.</p>
          <BookingLink label="Ask about this package" subject={`${item.name} booking inquiry`} className="mt-6 self-start" />
        </article>)}
      </div>
      {compact && <a href="/coaching#packages" className="inline-block mt-5 text-sm text-[var(--color-blue)] hover:underline">See coaching details →</a>}
    </div>
  </section>;
}

export function BookingPanel({ bookingUrl }: { bookingUrl?: string }) {
  const safeUrl = (() => { try { const u = new URL(bookingUrl || ''); return u.protocol === 'https:' ? u.href : null; } catch { return null; } })();
  return <div className="bg-white border border-[var(--color-pale)] p-6 sm:p-8">
    <h2 className="font-serif text-3xl mb-4">Arrange your coaching</h2>
    <p className="leading-relaxed mb-6">Tell Bentley which coaching area or package interests you and the times that work for you. He will reply with availability and next steps.</p>
    {safeUrl ? <a href={safeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[var(--color-blue)] text-white px-6 py-3">View available times <ArrowRight size={16}/></a> : <BookingLink label="Email Bentley to book" />}
    <p className="text-sm mt-4 text-[var(--color-blue)]">{SITE_CONFIG.email}</p>
  </div>;
}

function EmailForm({ kind }: { kind: 'general' | 'student' }) {
  const [form, setForm] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const set = (key: string, value: string) => setForm(previous => ({ ...previous, [key]: value }));
  const inputClass = 'w-full px-4 py-3 bg-white border border-[var(--color-pale)] rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-blue)]';
  const field = (label: string, key: string, type = 'text', required = false) => <label className="block text-sm font-medium">{label}{required ? ' *' : ''}<input className={`${inputClass} mt-2`} type={type} required={required} value={form[key] || ''} onChange={event => set(key, event.target.value)} /></label>;
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus('sending');
    const result = await deliverContact(kind, form);
    if (result.kind === 'email') { setStatus('idle'); window.location.href = result.href; }
    else setStatus(result.kind);
  };
  return <form onSubmit={submit} className={`contact-form contact-form-${kind} space-y-5 border p-6 sm:p-8`}>
    <h2 className="font-serif text-3xl">{kind === 'student' ? 'New student inquiry' : 'General questions'}</h2>
    <p className="text-sm leading-relaxed">{kind === 'student' || !import.meta.env.VITE_GENERAL_FORM_ENDPOINT ? 'This form opens your email app with a draft addressed to Bentley. Review and send the email there to complete your inquiry.' : 'Your message will be delivered to the studio.'}</p>
    <div className="grid sm:grid-cols-2 gap-5">{field(kind === 'student' ? 'Student first name' : 'Your first name', 'firstName', 'text', true)}{field(kind === 'student' ? 'Student last name' : 'Your last name', 'lastName', 'text', true)}</div>
    {field('Email address', 'email', 'email', true)}
    {kind === 'student' ? <>
      <div className="grid sm:grid-cols-2 gap-5">{field('Years of singing experience', 'yearsOfSinging', 'text')}
        <label className="block text-sm font-medium">Previous voice lessons?<select className={`${inputClass} mt-2`} value={form.previousVoiceLessons || ''} onChange={event => set('previousVoiceLessons', event.target.value)}><option value="">Select</option><option>Yes</option><option>No</option></select></label></div>
      <fieldset><legend className="text-sm font-medium mb-2">Coaching interests</legend><div className="grid sm:grid-cols-2 gap-2">{['Vocal Performance & Technique', 'Acting Through Song & Musical Theatre Audition Prep', 'Musical Theatre Dance Training'].map(item => <label key={item} className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1" checked={(form.interests || '').split('|').includes(item)} onChange={event => { const items = new Set((form.interests || '').split('|').filter(Boolean)); event.target.checked ? items.add(item) : items.delete(item); set('interests', [...items].join('|')); }} />{item}</label>)}</div></fieldset>
      <label className="block text-sm font-medium">Preferred frequency<select className={`${inputClass} mt-2`} value={form.frequency || ''} onChange={event => set('frequency', event.target.value)}><option value="">Select</option><option>1 lesson / month</option><option>2 lessons / month</option><option>3 lessons / month</option></select></label>
      {field('Preferred days and times', 'availability')}{field('How did you hear about the studio?', 'referral')}
      <div className="bg-[var(--color-soft)] p-5 border-l-2 border-[var(--color-blue)] text-sm"><p className="font-semibold">Birthday and audition video</p><p className="mt-2">These parts of Bentley’s intake are paused while a secure submission method and parent or guardian requirements are selected. Please do not include a birthday or video link in this email.</p><label className="block mt-4">Birthday<input type="date" disabled className={`${inputClass} mt-2 opacity-60`} /></label><label className="block mt-4">Singing audition video (90 seconds max)<input type="file" accept="video/*" disabled className={`${inputClass} mt-2 opacity-60`} /></label></div>
    </> : <label className="block text-sm font-medium">Message *<textarea className={`${inputClass} mt-2`} rows={5} required value={form.message || ''} onChange={event => set('message', event.target.value)} /></label>}
    {status === 'sent' && <p role="status" className="text-[var(--color-blue)]">Your message was received. Bentley will be in touch.</p>}
    {status === 'error' && <p role="alert" className="text-red-700">The message could not be delivered. Please email <a className="underline" href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>.</p>}
    <button type="submit" disabled={status === 'sending'} className="inline-flex items-center gap-2 bg-[var(--color-blue)] text-white px-6 py-3 text-xs uppercase tracking-[.18em] font-semibold hover:bg-[var(--color-ink)] disabled:opacity-60"><Mail size={16}/>{status === 'sending' ? 'Preparing…' : kind === 'student' || !import.meta.env.VITE_GENERAL_FORM_ENDPOINT ? 'Open email draft' : 'Send message'}</button>
  </form>;
}

export function GeneralContactForm() { return <EmailForm kind="general" />; }
export function StudentInquiryForm() { return <EmailForm kind="student" />; }
