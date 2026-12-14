import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import UpcomingEvents from '../.test-tmp/components/UpcomingEvents.js';

const localTestEvent = { id: 'local-test-1', category: 'Studio Events', title: 'Local test event', startDate: '2099-01-01' };
const markup = events => renderToStaticMarkup(React.createElement(UpcomingEvents, { eventsOverride: events }));

test('zero events keeps the quote without empty event cards or controls', () => {
  const html = markup([]);
  assert.match(html, /Your next performance starts/);
  assert.doesNotMatch(html, /Local test event|Next event|1 of/);
});

test('one local test event displays no carousel controls', () => {
  const html = markup([localTestEvent]);
  assert.match(html, /Local test event/);
  assert.doesNotMatch(html, /Next event|Previous event/);
});

test('multiple local test events expose accessible manual controls', () => {
  const html = markup([localTestEvent, { ...localTestEvent, id: 'local-test-2', title: 'Second local test event' }]);
  assert.match(html, /aria-label="Next event"/);
  assert.match(html, /aria-label="Previous event"/);
  assert.match(html, /1 of 2/);
});
