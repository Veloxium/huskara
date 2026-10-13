type Tone = "green" | "yellow" | "dark";

const tones: Record<Tone, [string, string]> = {
  green: ["#166534", "#4ade80"],
  yellow: ["#a16207", "#fde047"],
  dark: ["#052e16", "#15803d"],
};

/**
 * Generates an inline SVG placeholder image (data URI).
 * Replace usages with real photos, e.g. "/images/gallery-1.jpg".
 * Keep `label` free of & < > characters.
 */
export function placeholder(
  label: string,
  w = 1200,
  h = 800,
  tone: Tone = "green",
): string {
  const [a, b] = tones[tone];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><pattern id="p" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><ellipse cx="15" cy="15" rx="9" ry="4" fill="#fff" fill-opacity=".14"/><ellipse cx="45" cy="42" rx="9" ry="4" fill="#fff" fill-opacity=".14"/></pattern></defs><rect width="100%" height="100%" fill="url(#g)"/><rect width="100%" height="100%" fill="url(#p)"/><text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="sans-serif" font-size="${Math.round(w / 22)}" font-weight="700" fill="#fff" fill-opacity=".9">${label}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
