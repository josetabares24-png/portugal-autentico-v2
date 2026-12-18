import assert from 'node:assert/strict';
import { test } from 'node:test';
import { freeTourBookingOptions, remainingDepartures } from '../src/lib/free-tour-booking-options.ts';

const url = 'https://www.guruwalk.com/walks/123?beginsAt=2026-10-23&endsAt=2026-10-23&ref=offline';
const tour = { id: 123, name: 'Tour de prueba', url, rating: 0, reviews: 0, slots: [] };

test('same destination at several times produces one honest CTA and preserves date/ref', () => {
  const options = freeTourBookingOptions({ ...tour, slots: [
    { eventId: 1, time: '09:30', url }, { eventId: 2, time: '10:30', url },
  ] });
  assert.equal(options.length, 1);
  assert.equal(options[0].url, url);
  assert.equal(options[0].label, 'Elegir hora y reservar');
  assert.doesNotMatch(options[0].accessibleLabel, /a las/);
});

test('different provider destinations remain separate; shared ones are deduplicated', () => {
  const specific = url + '&event_id=2';
  const options = freeTourBookingOptions({ ...tour, slots: [
    { eventId: 1, time: '2026-10-23T09:30:00', url },
    { eventId: 2, time: '10:30', url: specific },
    { eventId: 3, time: '14:30', url },
  ] });
  assert.equal(options.length, 2);
  assert.equal(options[0].url, url);
  assert.equal(options[0].label, 'Ver 09:30 / 14:30');
  assert.equal(options[1].url, specific);
  assert.equal(options[1].label, 'Ver 10:30');
});

test('fallback remains bookable without slots and keeps the original URL', () => {
  const options = freeTourBookingOptions(tour);
  assert.equal(options.length, 1);
  assert.equal(options[0].url, url);
  assert.equal(options[0].label, 'Ver tour y reservar');
});

test('cached times expire in Lisbon time before limiting to three departures', () => {
  const all = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'];
  const tours = [{ ...tour, slots: all.map((time, i) => ({ time, url, eventId: i })) }];
  const now = new Date('2026-07-12T10:00:00Z'); // 11:00 in Lisbon
  const times = date => remainingDepartures(tours, date, now)[0]?.slots.map(s => s.time);
  assert.equal(times('2026-07-11'), undefined);
  assert.deepEqual(times('2026-07-12'), ['12:00', '13:00', '14:00']);
  assert.deepEqual(times('2026-07-13'), ['09:00', '10:00', '11:00']);
  assert.deepEqual(remainingDepartures([tour], '2026-07-12', now), []);
  assert.deepEqual(remainingDepartures(tours, '2026-07-12', new Date('2026-07-12T15:00:00Z')), []);
});
