export const C = {
  bg: "#0B1220",
  bgAlt: "#0E1626",
  panel: "#121D2F",
  panelAlt: "#17253B",
  border: "#243349",
  hairline: "#26364E",
  text: "#E9EDF3",
  textMuted: "#8C97AB",
  textFaint: "#5C6982",
  amber: "#E0A72E",
  amberSoft: "#8A6A25",
  teal: "#4FA3A0",
  tealSoft: "#2E5F5D",
  rust: "#B5533B",
  flap: "#1B2A40",
  flapEdge: "#0A121F",
};

export const FONT_DISPLAY = "'Source Serif 4', Georgia, serif";
export const FONT_UI = "'IBM Plex Sans', system-ui, sans-serif";
export const FONT_MONO = "'IBM Plex Mono', 'Courier New', monospace";

export const tooltipStyle = {
  contentStyle: { background: C.bgAlt, border: `1px solid ${C.hairline}`, fontFamily: FONT_MONO, fontSize: 12, color: C.text },
  labelStyle: { color: C.textMuted },
  itemStyle: { color: C.text },
};
