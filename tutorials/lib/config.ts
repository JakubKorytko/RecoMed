/** How long to wait for something on screen before the run fails. */
const TIMEOUT_MS = 30000;

// Narrower than this is the phone layout, with a bottom bar the captions sit above.
const PHONE_WIDTH = 700;

/** Caption position, and the room a target needs below it to stay clear of the caption. */
const SCREEN = {
  phone: { captionBottom: 96, revealMargin: 170 },
  wide: { captionBottom: 28, revealMargin: 90 },
};

export { TIMEOUT_MS, PHONE_WIDTH, SCREEN };
