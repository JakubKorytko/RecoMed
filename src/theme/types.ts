import type { Refs } from '@src/refs';

type AllSizes = Refs['sizes'];

type SizeVariants = { [key in AllSizes]?: unknown };

type SizeObject = Record<string, SizeVariants>;

export type { AllSizes, SizeObject, SizeVariants };
