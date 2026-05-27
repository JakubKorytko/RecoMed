declare global {
  namespace NodeJS {
    interface ProcessEnv {
      EXPO_PUBLIC_API_BASE_URL?: string;
      EXPO_PUBLIC_API_BASE_URL_ANDROID?: string;
      EXPO_PUBLIC_API_BASE_URL_IOS?: string;
      EXPO_PUBLIC_BETA_EXPANDED_CHATS?: string;
      EXPO_PUBLIC_BETA_EXTENDED_PROFILE?: string;
      EXPO_PUBLIC_BETA_MARKETING?: string;
      EXPO_PUBLIC_BETA_DRUG_CATEGORIES?: string;
      EXPO_PUBLIC_BETA_BOLD_STATEMENTS?: string;
      /** Inlined in client bundles; use for staging/production (see isDeployedEnvironment). */
      EXPO_PUBLIC_ENV?: 'development' | 'production' | 'staging';
      /** Metro/dev only; not reliable in `expo export` / Docker web builds. */
      ENV?: 'development' | 'production' | 'staging';
    }
  }
}

export {};
