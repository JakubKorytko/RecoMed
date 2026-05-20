# Web Target

RecoMed ships a web build via React Native Web and Expo.

## Running locally

```bash
npm run web
# or
npx expo start --web
```

Then press **w** in the interactive Expo terminal if you started without `--web`.

Default API URL when `.env` is unset: `http://127.0.0.1:8000/api` (same as iOS simulator). Ensure RecoMedAPI is running and CORS allows `http://localhost:8081` (or whichever port Metro assigns).

## Layout on wide viewports

`useResponsiveLayout()` treats widths **>= 1024px** as **wide**:

- `PersistentNavBar` renders as a left sidebar.
- Many screens use `Wide.tsx` layouts with more columns and horizontal space.
- `AuthenticatedShell` places content beside the sidebar.

Below 1024px, behavior matches phone: bottom tab bar and `Compact.tsx` layouts.

Resize the browser window to test both modes without a physical device.

## API URL defaults for browser

From `resolveApiUrl.ts`:

1. `EXPO_PUBLIC_API_BASE_URL` if set.
2. Else `EXPO_PUBLIC_API_BASE_URL_IOS` is not used on web; falls through to `127.0.0.1:8000/api`.

For testing against a remote staging API:

```bash
EXPO_PUBLIC_API_BASE_URL=https://staging.example.com/api
```

## Known web limitations vs native

| Area | Web behavior |
|------|----------------|
| CORS | Must be configured on RecoMedAPI; native apps are unaffected |
| Secure token storage | Uses web storage fallback paths; less isolated than native secure store |
| Image picker | `expo-image-picker` opens file picker; camera roll UX differs |
| Haptics | Limited or no-op |
| Keyboard | `react-native-keyboard-controller` behavior may differ; test composers on case/discussion forms |
| Deep linking | `recomed://` scheme primarily for native; web uses HTTP origin |
| Push notifications | Gated behind beta flags; not equivalent to native push |
| Chat attachments | UI may show "coming soon" depending on `EXPO_PUBLIC_BETA_EXPANDED_CHATS` |

Features that depend on native-only APIs should be verified on Android/iOS before release even if web looks correct.

## Static web export

`app.json` sets `"web": { "output": "static" }` for static export builds (`npx expo export --platform web`). Use for hosting demos; realtime and auth still need a reachable API.

## Dev tips

- **Ctrl+D** opens dev settings when logged in (same as desktop keyboard on web).
- Use browser devtools Network tab to debug REST; WS frames appear under the socket connection.
- Run `npm run lint` and `npm run ts-check` -- web shares the same TypeScript tree as native.
