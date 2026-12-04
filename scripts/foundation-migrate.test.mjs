import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPlan, includeConnectedArrows, transformed } from './foundation-migrate.mjs';

test('preserves fields and shifts a cohesive group', () => {
  const input = { type: 'image', x: 10, y: 1200, src: '/_blob/abcd', groups: ['g1'] };
  assert.deepEqual(transformed(input), { ...input, y: 400 });
  assert.equal(input.y, 1200);
});

test('resume accepts identical copies and rejects conflicting edits', () => {
  const source = [{ id: 'e1', sha256: 'source-hash', data: { type: 'text', x: 1, y: 900, text: 'A' } }];
  const target = [{ id: 'e1', data: { text: 'A', y: 100, x: 1, type: 'text' } }];
  assert.equal(buildPlan(source, target, ['e1'])[0].status, 'already-present');
  assert.throws(() => buildPlan(source, [{ id: 'e1', data: { ...target[0].data, text: 'changed' } }], ['e1']), /conflict/);
  assert.throws(() => buildPlan(source, [], ['missing']), /Missing/);
});

test('preserves arrows and copies only arrows whose endpoints are present', () => {
  const arrows = [
    { id: 'e3', data: { type: 'arrow', from: 'e1', to: 'e2' } },
    { id: 'e4', data: { type: 'arrow', from: 'e1', to: 'missing' } },
  ];
  assert.deepEqual(includeConnectedArrows(['e1', 'e2'], arrows, []), ['e1', 'e2', 'e3']);
  assert.deepEqual(transformed(arrows[0].data), arrows[0].data);
  assert.deepEqual(transformed({ type: 'arrow', from: [2, 900], to: [4, 1000] }), { type: 'arrow', from: [2, 100], to: [4, 200] });
});
