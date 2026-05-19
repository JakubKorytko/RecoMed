import type {
  GroupPath,
  GroupValue,
  LeafPath,
  LeafValue,
} from '@src/utils/leafs/types';

const getLeaf = <O extends object, P extends LeafPath<O>>(
  object: O,
  path: P,
) => {
  const parts = path.split('.');
  let current: unknown = object;

  for (const part of parts) {
    if (current === null || typeof current !== 'object') {
      throw new Error(`Invalid path: ${path}`);
    }
    current = current[part as keyof typeof current];
  }

  return current as LeafValue<O, P>;
};

const getGroup = <O extends object, P extends GroupPath<O>>(
  object: O,
  path: P,
) => {
  const parts = (path as string).split('.');
  let current: unknown = object;

  for (const part of parts) {
    if (current === null || typeof current !== 'object') {
      throw new Error(`Invalid path: ${part}`);
    }
    current = current[part as keyof typeof current];
  }

  // Second check to ensure the current value is a group
  if (typeof current !== 'object') {
    throw new Error(`Invalid path: ${path as string}`);
  }

  return current as GroupValue<O, P>;
};

export { getLeaf, getGroup };
