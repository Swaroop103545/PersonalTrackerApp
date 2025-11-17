import colors from "./colors";

export type TypeScale = {
  h1: { fontSize: number; fontWeight: string };
  h2: { fontSize: number; fontWeight: string };
  h3: { fontSize: number; fontWeight: string };
  body: { fontSize: number };
  small: { fontSize: number };
  hyperText: { fontSize: number; fontWeight: string; lineHeight: number; color: string }
};

export const typeScale: TypeScale = {
  h1: { fontSize: 24, fontWeight: '800' },
  h2: { fontSize: 20, fontWeight: '800' },
  h3: { fontSize: 16, fontWeight: '700' },
  body: { fontSize: 14 },
  small: { fontSize: 12 },
  hyperText: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    color: colors.colors.text.secondary
  }
};


