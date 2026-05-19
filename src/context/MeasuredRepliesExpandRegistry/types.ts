type MeasuredRepliesListener = () => void;

type MeasuredRepliesExpandRegistry = {
  get: (key: string) => boolean;
  set: (key: string, value: boolean) => void;
  subscribe: (onStoreChange: MeasuredRepliesListener) => () => void;
};

export type { MeasuredRepliesExpandRegistry, MeasuredRepliesListener };
