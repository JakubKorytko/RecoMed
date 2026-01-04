import type { LeafPath, LeafValue } from "@src/utils/leafs/types";

const getLeaf = <O extends object, P extends LeafPath<O>>(
  object: O,
  path: P,
) => {
  const parts = path.split(".");
  let current: unknown = object;

  for (const part of parts) {
    if (current == null || typeof current !== "object") {
      throw new Error(`Invalid path: ${path}`);
    }
    current = current[part as keyof typeof current];
  }

  return current as LeafValue<O, P>;
};

export default getLeaf;
