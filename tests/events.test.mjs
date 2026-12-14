import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeEvents, parseCsv, chicagoToday, loadUpcomingEvents } from '../.test-tmp/events.js';

const header = 'Event ID,Published,Event Category,Event Title,Start Date,End Date,Time,Venue,Location,Description,Image URL,Button Text,Ticket / Information URL';
const row = (id, published, title, start, end = '', url = '') => `${id},${published},See Bentley Perform,${title},${start},${end},7:00 PM,Theatre,Memphis,Details,,Tickets,${url}`;
const now = new Date('2026-12-14T18:00:00Z');

test('empty feed and missing configuration preserve quote state', async () => {
  assert.deepEqual(normalizeEvents(header, now), []);
  assert.deepEqual(await loadUpcomingEvents(), []);
});

test('unavailable public source returns no events', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => { throw new Error('offline'); };
  try { assert.deepEqual(await loadUpcomingEvents('https://docs.google.com/spreadsheets/d/e/test/pub?output=csv'), []); }
  finally { globalThis.fetch = originalFetch; }
});

test('one published event is returned', () => {
  const events = normalizeEvents(`${header}\n${row('one','TRUE','Opening Night','2026-12-15')}`, now);
  assert.equal(events.length, 1);
  assert.equal(events[0].title, 'Opening Night');
});

test('multiple events sort, filter unpublished and expired, and use end date', () => {
  const csv = [header, row('later','TRUE','Later','2027-01-01'), row('past','TRUE','Past','2026-12-13'), row('draft','FALSE','Draft','2026-12-20'), row('run','TRUE','Still Running','2026-12-10','2026-12-15')].join('\n');
  assert.deepEqual(normalizeEvents(csv, now).map(e => e.id), ['run', 'later']);
});

test('malformed dates, duplicate IDs, and unsafe URLs are rejected or stripped', () => {
  const csv = [header, row('bad','TRUE','Invalid','2026-02-30'), row('good','TRUE','Good','2026-12-15','','javascript:alert(1)'), row('good','TRUE','Duplicate','2026-12-16')].join('\n');
  const events = normalizeEvents(csv, now);
  assert.equal(events.length, 1);
  assert.equal(events[0].ticketUrl, undefined);
});

test('quoted commas and newlines parse safely', () => {
  assert.deepEqual(parseCsv('a,b\n"hello, world","two\nlines"'), [['a','b'], ['hello, world','two\nlines']]);
  assert.equal(chicagoToday(new Date('2027-01-01T04:00:00Z')), '2026-12-31');
});
