const StorageKeys = {
  themeMode: "themeMode",
} as const;

type StorageValues = {
  [StorageKeys.themeMode]: "light" | "dark" | "system";
};

export default StorageKeys;
export type { StorageValues };
