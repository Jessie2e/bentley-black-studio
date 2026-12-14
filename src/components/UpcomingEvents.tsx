import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { loadUpcomingEvents, type StudioEvent } from '../events';

export default function UpcomingEvents({ variant = 'home', eventsOverride }: { variant?: 'home' | 'about'; eventsOverride?: StudioEvent[] }) {
  const [events, setEvents] = useState<StudioEvent[]>(eventsOverride || []);
  const [index, setIndex] = useState(0);
  useEffect(() => { if (eventsOverride) { setEvents(eventsOverride); return; } let active = true; loadUpcomingEvents().then(value => { if (active) setEvents(value); }); return () => { active = false; }; }, [eventsOverride]);
  const event = events[index] || events[0];
  const change = (direction: number) => setIndex(current => (current + direction + events.length) % events.length);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const quote = <div className={event ? 'text-center lg:text-left' : 'text-center mx-auto max-w-5xl'}>
    <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[.3em] text-[var(--color-gold)] mb-7"><span className="w-8 h-px bg-current" />The Art of Becoming<span className="w-8 h-px bg-current" /></div>
    <blockquote className="font-serif text-4xl sm:text-5xl xl:text-6xl leading-[1.1]">“Your next performance starts <em className="text-[var(--color-gold)]">long before</em> the curtain rises.”</blockquote>
    <p className="mt-7 text-xs uppercase tracking-[.22em] text-[var(--color-pale)]">The Bentley Black Studio • Memphis, Tennessee</p>
  </div>;
  return <section aria-label="The Art of Becoming and upcoming performances" className={`events-spotlight relative isolate overflow-hidden bg-[var(--color-ink)] text-white ${variant === 'home' ? 'py-16 sm:py-24' : 'py-14 sm:py-18'}`}>
    <div className={`relative z-10 max-w-7xl mx-auto px-6 ${event ? 'grid lg:grid-cols-2 gap-10 lg:gap-16 items-center' : ''}`}>
      {quote}
      {event && <div className="min-w-0" onTouchStart={e => setTouchStart(e.touches[0].clientX)} onTouchEnd={e => { if (touchStart !== null && Math.abs(e.changedTouches[0].clientX - touchStart) > 50) change(e.changedTouches[0].clientX < touchStart ? 1 : -1); setTouchStart(null); }}>
        <div className="border border-white/20 bg-[var(--color-navy)] shadow-xl overflow-hidden">
          {event.imageUrl && <img src={event.imageUrl} alt={`${event.title} event artwork`} loading="lazy" className="w-full h-44 object-cover" />}
          <div className="p-6 sm:p-8" aria-live="polite">
            <p className="text-xs uppercase tracking-[.22em] text-[var(--color-gold)] mb-3">{event.category}</p>
            <h3 className="font-serif text-3xl sm:text-4xl mb-5">{event.title}</h3>
            <p className="flex items-start gap-2 text-sm mb-2"><CalendarDays size={17} aria-hidden="true" />{new Date(`${event.startDate}T12:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' })}{event.endDate && event.endDate !== event.startDate ? ` – ${new Date(`${event.endDate}T12:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' })}` : ''}{event.time ? ` · ${event.time}` : ''}</p>
            {(event.venue || event.location) && <p className="flex items-start gap-2 text-sm"><MapPin size={17} aria-hidden="true" />{[event.venue, event.location].filter(Boolean).join(' · ')}</p>}
            {event.description && <p className="mt-5 text-sm leading-relaxed text-white/80">{event.description}</p>}
            {event.ticketUrl && <a className="inline-flex items-center gap-2 mt-6 text-xs uppercase tracking-[.2em] text-[var(--color-gold)] hover:underline" href={event.ticketUrl} target="_blank" rel="noopener noreferrer">{event.buttonText || 'Event details'} <ArrowRight size={16} aria-hidden="true" /></a>}
          </div>
        </div>
        {events.length > 1 && <div className="flex items-center justify-between mt-4"><span className="text-xs text-white/70">{index + 1} of {events.length}</span><div className="flex gap-2"><button type="button" onClick={() => change(-1)} aria-label="Previous event" className="p-3 border border-white/40 hover:bg-white/10"><ArrowLeft size={18}/></button><button type="button" onClick={() => change(1)} aria-label="Next event" className="p-3 border border-white/40 hover:bg-white/10"><ArrowRight size={18}/></button></div></div>}
      </div>}
    </div>
  </section>;
}
