import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import scroll from '../index.mjs';

const require = createRequire(import.meta.url);
const element = { getBoundingClientRect: () => ({ top: 600, bottom: 700, height: 100 }) };
const frames = [];
globalThis.window = {
  pageYOffset: 100, pageXOffset: 0,
  requestAnimationFrame: fn => frames.push(fn),
  cancelAnimationFrame() {}, scrollTo() {}
};
globalThis.document = {
  documentElement: { clientHeight: 400, scrollHeight: 1200, offsetHeight: 1200 },
  body: { scrollHeight: 1200, offsetHeight: 1200 },
  getElementById: id => id === '123-item' ? element : null,
  querySelector: selector => selector === '#section.active' ? element : null
};

test('ESM and CommonJS share the same API', () => assert.equal(scroll, require('../index.js')));
test('missing targets return undefined', () => {
  for (const target of [null, '#missing', '#404']) assert.equal(scroll(target), undefined);
});
test('selectors, alignment, offset and document limit', () => {
  for (const [target, align, offset, expected] of [
    ['#123-item', 'top', -20, 680], ['#section.active', 'middle', 0, 550],
    [element, 'bottom', 0, 400], [element, undefined, 200, 800]
  ]) {
    const tween = scroll(target, {align, offset});
    assert.equal(tween._to.top, expected);
    tween.stop();
  }
});
test('stop emits stop then end', () => {
  const events = [];
  scroll(element).on('stop', () => events.push('stop')).on('end', () => events.push('end')).stop();
  assert.deepEqual(events, ['stop', 'end']);
});
