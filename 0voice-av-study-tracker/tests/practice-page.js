'use strict';

const { withPractice, withPlanHtml } = require('./practice-fixture');
const { withVideoOnly } = require('./video-only-fixture');

// Serve an older calendar only to the page testing it.
// Keep the real scripts, styles and each test's own API routes on reload.
async function usePlanFixture(page, build) {
  await page.route(url => url.pathname === '/' || url.pathname === '/study-tracker.html', async route => {
    if (route.request().resourceType() !== 'document') return route.fallback();
    const response = await route.fetch();
    await route.fulfill({ response, body: withPlanHtml(await response.text(), build) });
  });
}

module.exports = {
  usePracticeFixture: page => usePlanFixture(page, withPractice),
  useVideoOnlyFixture: page => usePlanFixture(page, withVideoOnly)
};
