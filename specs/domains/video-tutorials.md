# Video Tutorials

Route: `app/support/video-tutorials.tsx` (linked from Help center resources)

Core: `src/core/VideoTutorials/` (`index.tsx`, `TutorialPlayer.tsx`, `tutorials.ts`, `types.ts`, `styles.ts`)

## Topics

Five topics defined in `tutorials.ts`: `gettingStarted`, `postingCase`, `discussions`, `drugTools`, `messagesAndProfile`. Titles and descriptions come from `videoTutorials` content (`src/content/en|pl/videoTutorials.ts`).

Each topic has two clips: `wide` and `narrow`. The player chooses by layout (`useResponsiveLayout().isWide`).

## Assets

Clips are bundled files under `assets/videos/` and required through the `@assets/*` alias:

```ts
const WIDE = require('@assets/videos/tutorial-wide.mp4') as number;
```

All topics currently share the same placeholder pair (`tutorial-wide.mp4`, `tutorial-narrow.mp4`).

## Player

`expo-video` (`VideoView`), one player on screen. Selecting another topic remounts the player with that topic's source (keyed by topic id). Wide layout caps the player width at 880 px.

## Not included

- No streaming or remote video URLs
- No progress tracking
