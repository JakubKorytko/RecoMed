type LoginParams = {
  username?: string;
};

type RequiredFieldSpec<T extends string> = {
  key: T;
  value: string;
  message: string;
};

export type { LoginParams, RequiredFieldSpec };
