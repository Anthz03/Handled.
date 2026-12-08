import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/instrument-sans/index.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "@fontsource-variable/fraunces/index.css";

export const FPS = 30;
export const W = 1920;
export const H = 1080;
export const DURATION_S = 62.5;

// Stone Loft + caution yellow (same tokens as web/src/app/globals.css)
export const C = {
  ink: "#1F2426",
  steel: "#6C7478",
  mist: "#B8BFC2",
  paper: "#EEF1F2",
  soft: "#D8DDDF",
  sand: "#D1BFA8",
  signal: "#FFB627",
  white: "#FFFFFF",
  // the sample café's own colours (not Handled's)
  cream: "#f5f0e6",
  matcha: "#86aa4e",
  matchaPale: "#e5ecd3",
  green: "#2f4a2c",
  wood: "#c69c6d",
  pink: "#eaa2b2",
};

export const F = {
  display: '"Archivo Variable", "Archivo", sans-serif',
  body: '"Instrument Sans Variable", "Instrument Sans", sans-serif',
  mono: '"IBM Plex Mono", monospace',
  serif: '"Fraunces Variable", Georgia, serif',
};

// Heading style used across scenes: Archivo, expanded, heavy, tight
export const display = (size: number, extra: React.CSSProperties = {}): React.CSSProperties => ({
  fontFamily: F.display,
  fontWeight: 800,
  fontStretch: "118%",
  fontSize: size,
  letterSpacing: "-0.03em",
  lineHeight: 0.95,
  color: C.ink,
  ...extra,
});

export const mono = (size: number, extra: React.CSSProperties = {}): React.CSSProperties => ({
  fontFamily: F.mono,
  fontWeight: 600,
  fontSize: size,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  color: C.ink,
  ...extra,
});

// The "sticker" look from the site: thick charcoal outline + hard offset shadow
export const pop = (shadow = 10, color: string = C.ink, border = 5): React.CSSProperties => ({
  border: `${border}px solid ${C.ink}`,
  boxShadow: `${shadow}px ${shadow}px 0 ${color}`,
});
