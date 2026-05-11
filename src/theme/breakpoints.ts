const Breakpoints = {
  wide: 1024,
} as const;

export type ResponsiveLayout = 'compact' | 'wide';

export const getResponsiveLayout = (width: number): ResponsiveLayout =>
  width >= Breakpoints.wide ? 'wide' : 'compact';

export default Breakpoints;
