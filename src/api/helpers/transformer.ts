import type { CamelCase, SnakeCase } from 'type-fest';
import type {
  DjangoValue,
  DjangoOriginalValue,
} from '@api/types/internal.types';

// const patches = {
//   user: {
//     from: ...,
//     to: ...
//   }
// }

function camelCaseToSnakeCase<T extends string>(str: T) {
  return str.replace(
    /[A-Z]/g,
    (letter) => `_${letter.toLowerCase()}`,
  ) as SnakeCase<T>;
}

function snakeCaseToCamelCase<T extends string>(str: T) {
  return str.replace(/_([a-z])/g, (letter) =>
    letter[1].toUpperCase(),
  ) as CamelCase<T>;
}

function toDjangoValue<T>(data: T): DjangoValue<T> {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return data as DjangoValue<T>;
  }

  return Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      camelCaseToSnakeCase(key),
      toDjangoValue(value),
    ]),
  ) as DjangoValue<T>;
}

function fromDjangoValue<T>(data: T): DjangoOriginalValue<T> {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return data as DjangoOriginalValue<T>;
  }

  return Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      snakeCaseToCamelCase(key),
      fromDjangoValue(value),
    ]),
  ) as DjangoOriginalValue<T>;
}

const DjangoTransform = {
  from: fromDjangoValue,
  to: toDjangoValue,
};

export default DjangoTransform;
