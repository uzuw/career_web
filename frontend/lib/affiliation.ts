// One color per affiliation, shared by card badges, the detail page and the map.
// All pass 4.5:1 with white text. Placeholder SVGs use the same hues (generate_svgs.py).
const colors: Record<string, string> = {
  TU: "#1d4ed8", KU: "#0e7490", PU: "#9333ea", AFU: "#15803d", MU: "#be123c", Foreign: "#b45309", Other: "#475569",
};

export const affiliationColor = (affiliation?: string): string => colors[affiliation ?? "Other"] ?? colors.Other;
