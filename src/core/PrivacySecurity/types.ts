type HandleToggle = (
  setting: string,
  value: boolean,
  setter: (v: boolean) => void,
) => void;

export type { HandleToggle };
