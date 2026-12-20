const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const origin = new URL(process.env.QA_BASE_URL || 'http://127.0.0.1:4173/');
assert.ok(['127.0.0.1', 'localhost', '[::1]'].includes(origin.hostname), 'Use a local test server.');
const saveKey = 'mirpworks-hole-town-save';

async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.QA_CHROMIUM_PATH || undefined,
  });
  try {
    for (const qa of [true, false]) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true,
      });
      try {
        const page = await context.newPage();
        page.setDefaultTimeout(6500);
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        const url = new URL(origin);
        url.searchParams.delete("qa");
        if (qa) url.searchParams.set('qa', '1');
        await page.goto(url.href);
        await page.locator('.launch-splash').waitFor({ state: 'detached' });

        const click = async selector => {
          await page.locator(selector).click();
          assert.deepEqual(errors, [], 'Unexpected browser error after ' + selector);
        };
        await click('[data-action="new"]');
        await page.locator('#create-form [name="name"]').fill('QA Delver');
        assert.equal(await page.locator('section.panel.qa').count(), Number(qa));
        await click('#create-form button[type="submit"]');
        await page.locator('.town-hub').waitFor();

        if (qa) {
          const save = () => page.evaluate(key => localStorage.getItem(key), saveKey);
          const before = await save();
          assert.ok(before, 'New Game creates a normal save before previewing');
          const preview = page.locator('[name="previewFloor"]');
          await preview.evaluate(el => {
            for (let parent = el.parentElement; parent; parent = parent.parentElement) {
              if (parent.tagName === 'DETAILS') parent.open = true;
            }
          });
          await preview.selectOption('4');
          await click('[data-qa="set-preview-floor"]');
          assert.match(await page.locator('.dungeon-heading').innerText(), /Level 4.*QA preview only/);
          assert.equal(await save(), before, 'Floor 4 preview must not overwrite the playable save');
          await page.reload();
          await page.locator('.launch-splash').waitFor({ state: 'detached' });
          await click('[data-action="continue"]');
          await page.locator('.town-hub').waitFor();
          assert.deepEqual(errors, []);
        }
        console.log(qa ? 'PASS: QA New Game, Floor 4 preview, save isolation and Continue' : 'PASS: normal New Game without QA controls');
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
