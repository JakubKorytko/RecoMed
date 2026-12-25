import type Tutorial from './Tutorial';

const PRIVACY_CAPTION = {
  en: 'Privacy: hide your online status or turn off messages',
  pl: 'Prywatność: ukryj status online albo wyłącz wiadomości',
};

/** Goes from the profile to the privacy screen and waits until its rows stop moving. */
async function openPrivacy(app: Tutorial) {
  await app.click(app.find.uiText('profile.menuItems.privacyAndSecurity'));

  // The session list loads late and moves the rows above it.
  const current = app.find.translate('privacyAndSecurity.sessionDescription', {
    time: '',
    isCurrentSession: true,
  });
  await app.waitFor(app.find.textContaining(current));
}

export { PRIVACY_CAPTION, openPrivacy };
