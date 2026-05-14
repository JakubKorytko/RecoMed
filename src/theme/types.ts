import type { Refs } from '@src/refs';

type AllSizes = Refs['sizes'];

type SizeVariants = { [key in AllSizes]?: unknown };

type SizeObject = Record<string, SizeVariants>;

type ResponsiveLayout = Refs['layout'];

export type { AllSizes, SizeObject, SizeVariants, ResponsiveLayout };
