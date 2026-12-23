import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';

const browser = await chromium.launch({channel: 'chrome'});
try {
  const page = await browser.newPage({viewport: {width: 800, height: 400}});
  await page.setContent('<!doctype html><body style="margin:0;height:2000px"><div id="123-item" style="height:100px;margin-top:900px"><span id="section" class="active"></span></div>');
  await page.addScriptTag({path: 'build/scrollToElement.js'});
  const result = await page.evaluate(async () => {
    const positions = [];
    for (const align of ['top', 'middle', 'bottom']) {
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(Error('No end event')), 3000);
        window.scrollToElement('#123-item', {align, offset: -10, duration: 60})
          .once('end', () => {clearTimeout(timeout); resolve();});
      });
      positions.push(window.scrollY);
    }
    window.scrollToElement('#section.active').stop();
    return positions;
  });
  assert.deepEqual(result, [890, 740, 590]);
} finally {
  await browser.close();
}
