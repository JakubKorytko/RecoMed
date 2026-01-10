type AllSizes = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl' | 'full';

type SizeVariants = { [key in AllSizes]?: unknown };

type SizeObject = Record<string, SizeVariants>;

export type { AllSizes, SizeObject, SizeVariants };
