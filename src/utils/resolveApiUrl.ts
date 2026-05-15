import { Platform } from 'react-native';

/** Android emulator loopback to the host machine. */
const LOCAL_ANDROID_EMULATOR_API_URL = 'http://10.0.2.2:8000/api';
const LOCAL_LOOPBACK_API_URL = 'http://127.0.0.1:8000/api';

/**
 * API base URL from Expo public env vars, with emulator-friendly dev fallbacks.
 *
 * Priority:
 * 1. EXPO_PUBLIC_API_BASE_URL (all platforms)
 * 2. EXPO_PUBLIC_API_BASE_URL_ANDROID / EXPO_PUBLIC_API_BASE_URL_IOS
 * 3. Local emulator defaults (10.0.2.2 on Android emulator, 127.0.0.1 elsewhere)
 */
function resolveApiUrl(): string {
  const shared = process.env.EXPO_PUBLIC_API_BASE_URL?.trim();
  if (shared) {
    return shared;
  }

  const platformSpecific = Platform.select({
    android: process.env.EXPO_PUBLIC_API_BASE_URL_ANDROID?.trim(),
    ios: process.env.EXPO_PUBLIC_API_BASE_URL_IOS?.trim(),
    default: undefined,
  });
  if (platformSpecific) {
    return platformSpecific;
  }

  return Platform.select({
    android: LOCAL_ANDROID_EMULATOR_API_URL,
    ios: LOCAL_LOOPBACK_API_URL,
    default: LOCAL_LOOPBACK_API_URL,
  });
}

export default resolveApiUrl;
