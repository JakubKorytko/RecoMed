import type { Refs } from '@src/refs';

const Breakpoints = {
  wide: 1024,
} as const;

export type ResponsiveLayout = Refs['layout'];

export const getResponsiveLayout = (width: number): ResponsiveLayout =>
  width >= Breakpoints.wide ? 'wide' : 'compact';

export default Breakpoints;
