const ALPHA_LEVELS = {
  subtle: '10',
  soft: '1A',
  medium: '20',
  strong: '30',
  intense: '4D',
} as const;

type AlphaLevel = keyof typeof ALPHA_LEVELS;

const HEX_COLOR = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** Applies a named transparency level to a hex color; other formats are returned unchanged. */
function withAlpha(color: string, level: AlphaLevel): string {
  if (!HEX_COLOR.test(color)) return color;
  const hex =
    color.length === 4
      ? `#${color[1]}${color[1]}${color[2]}${color[2]}${color[3]}${color[3]}`
      : color;
  return hex + ALPHA_LEVELS[level];
}

export default withAlpha;
export type { AlphaLevel };
