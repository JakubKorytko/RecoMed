import type Tutorial from './Tutorial';

// Entering the demo gives every run its own empty sandbox.
// A cold dev server builds the bundle on the first visit.
const FIRST_LOAD_MS = 60000;

async function showLogin(app: Tutorial) {
  await app.open('/auth/login');

  const accept = app.find.uiText('demo.noticeAccept');
  await accept.waitFor({ timeout: FIRST_LOAD_MS }).catch(() => {});
  if (await accept.isVisible()) await accept.click();

  await app.waitFor(app.find.uiText('demo.enterAsDoctor'));
}

async function enterDemo(app: Tutorial) {
  await app.click(app.find.uiText('demo.enterAsDoctor'));
  await app.waitFor(app.find.uiText('home.welcomeBack'));
}

export { showLogin, enterDemo };
