# Tutorial recordings

Each file in `scenarios/` drives one in-app video tutorial with Playwright, finding elements by
their visible text and labels. The same steps either check the flow or record it.

Needs Google Chrome, ffmpeg on `PATH`, and the web app running in demo mode
(`EXPO_PUBLIC_DEMO=true`) against a RecoMedAPI that allows new demo sessions.

```bash
npm --prefix tutorials install
npm run tutorials:check
npm run tutorials:record
```

`TUTORIAL_URL` points at the web app (default `http://localhost:8081`). To run one topic in one
layout: `npm run tutorials:record -- gettingStarted wide`. `TUTORIAL_LANG=pl` runs in Polish.
Buttons and fields are found by the app's own `src/content` keys, and each scenario keeps its
captions in both languages. `npm run tutorials:verify` catches a missing one, and
`npm run check` includes it once the packages above are installed.
`TUTORIAL_TRACE=1` prints when each caption and click happened.

Videos are written to `tutorials/out/`, which is not committed. After reviewing a new recording,
copy it to `assets/videos/tutorials/`, where the app loads it from.
