# Android and iOS Device Testing

Use a physical phone or tablet when validating LAN networking, gestures, keyboard behavior, and secure storage -- emulators do not catch everything.

## Expo Go vs development build

**Expo Go** (scan QR from `npx expo start`):

- Fastest loop for UI and API work.
- Uses the Expo Go shell; native modules are limited to what Expo SDK 54 bundles.
- Sufficient for most RecoMed features (REST, WebSockets, image picker, secure store).

**Development build** (custom dev client):

- Needed when adding native modules not in Expo Go.
- Build with EAS or `npx expo run:android` / `run:ios` after prebuild.
- Use for store-like testing before release.

For day-to-day backend integration, Expo Go on a real device is enough.

## Network: same Wi-Fi as dev machine

The phone must reach your PC's API port (default 8000).

1. Find your machine's LAN IP (e.g. `192.168.1.10`).
2. Set in `.env`:

   ```bash
   EXPO_PUBLIC_API_BASE_URL=http://192.168.1.10:8000/api
   ```

3. Restart Expo (`npx expo start`).
4. Confirm the API listens on `0.0.0.0:8000`, not only `127.0.0.1`.
5. Disable client isolation on guest Wi-Fi if devices cannot ping each other.

`localhost` on the phone refers to the phone itself, not your PC -- never use it for device testing.

## Expo tunnel mode

If LAN routing fails (corporate Wi-Fi, VPN, firewall):

```bash
npx expo start --tunnel
```

Tunnel routes Metro through Expo's servers. It fixes bundler reachability but **does not** proxy your API. You still need `EXPO_PUBLIC_API_BASE_URL` pointing to a host the phone can reach (LAN IP or a deployed staging API).

## Android USB debugging (optional)

For a local dev build without Expo Go:

1. Enable Developer options and USB debugging on the device.
2. Connect via USB; verify with `adb devices`.
3. `npx expo run:android` or install a dev APK.
4. Use `adb reverse tcp:8000 tcp:8000` if you want `127.0.0.1:8000` on the device to map to the host (alternative to LAN IP in `.env`).

Emulator without USB: default `10.0.2.2` needs no `.env` override.

## iOS device notes

- Expo Go from the App Store; scan QR from Metro.
- Apple may prompt for local network permission; allow it.
- iOS simulator on Mac can use `127.0.0.1` defaults without `.env`.

## Quick verification

1. Open Swagger on desktop: `http://<your-ip>:8000/api/docs/`.
2. Open the app on the device; log in.
3. Load home and send a test message.

If step 1 works on desktop but the app fails, the URL in `.env` is wrong or the firewall blocks port 8000.

See also [connecting-to-backend.md](connecting-to-backend.md).
