import type { Join } from "type-fest";

const squash = <T extends readonly string[]>(...list: T): Join<T, "\n"> => {
  return list.join("\n") as Join<T, "\n">;
};

squash._ = "" as const;

export { squash };
