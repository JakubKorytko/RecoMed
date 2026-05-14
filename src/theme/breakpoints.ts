import type { ResponsiveLayout } from './types';

const Breakpoints = {
  wide: 1024,
} as const;

const getResponsiveLayout = (width: number): ResponsiveLayout =>
  width >= Breakpoints.wide ? 'wide' : 'compact';

export default Breakpoints;
export { getResponsiveLayout };
export type { ResponsiveLayout };
