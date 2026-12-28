// A clean checkout has no expo-env.d.ts, which would otherwise bring in the web style types.
/// <reference types="expo/types" />
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      EXPO_PUBLIC_API_BASE_URL?: string;
      EXPO_PUBLIC_API_BASE_URL_ANDROID?: string;
      EXPO_PUBLIC_API_BASE_URL_IOS?: string;
      /** Inlined in client bundles; use for staging/production (see isDeployedEnvironment). */
      EXPO_PUBLIC_ENV?: 'development' | 'production' | 'staging';
      /** Metro/dev only; not reliable in `expo export` / Docker web builds. */
      ENV?: 'development' | 'production' | 'staging';
    }
  }
}

export {};
