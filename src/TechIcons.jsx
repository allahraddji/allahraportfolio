// Stack icons.
// Brand logos come from `simple-icons` — the official, hand-maintained SVG of each brand (CC0),
// so React, Next.js, Supabase… are the real marks, not look-alikes.
// The industrial disciplines (PLC, DCS, SCADA, instrumentation) have no brand logo, so they use
// precise geometric glyphs drawn on the same 24px grid and stroke weight as the rest of the UI.
import {
  siArduino, siNextdotjs, siNodedotjs, siPython, siReact, siSiemens, siSupabase, siTypescript,
} from 'simple-icons';

const BRANDS = {
  react: siReact,
  nextjs: siNextdotjs,
  nodejs: siNodedotjs,
  typescript: siTypescript,
  python: siPython,
  supabase: siSupabase,
  siemens: siSiemens,
  arduino: siArduino,
};

/** Relative luminance of a simple-icons hex, to spot marks that would vanish on the dark tile. */
function isDark(hex) {
  const [r, g, b] = [0, 2, 4].map((offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) < 0.22;
}

function BrandMark({ icon }) {
  // Brands whose official colour is black (Next.js…) are drawn in white so they stay readable
  // on the dark stack card; every other logo keeps its real brand colour.
  return <svg viewBox="0 0 24 24" role="img" aria-hidden="true" style={{ fill: isDark(icon.hex) ? '#fff' : `#${icon.hex}` }}><path d={icon.path} /></svg>;
}

/** Line glyphs for the disciplines that are not products: same 24-grid, 1.7 stroke, round joins. */
function Glyph({ children }) {
  return <svg viewBox="0 0 24 24" role="img" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
}

const GLYPHS = {
  plc: <Glyph><rect x="4" y="3.5" width="16" height="17" rx="2" /><path d="M7 7h6" /><path d="M7 11h10" /><path d="M7 15h10" /><path d="M8 20.5v1.5M12 20.5v1.5M16 20.5v1.5M8 1.5V3M16 1.5V3" /></Glyph>,
  dcs: <Glyph><rect x="2.5" y="4" width="19" height="12" rx="2" /><path d="M8 20h8M12 16v4" /><path d="M6 11.5l2.5-3 2.5 3 2.5-4.5 2.5 4.5" /></Glyph>,
  scada: <Glyph><circle cx="12" cy="12" r="8.5" /><path d="M12 12l4-3.5" /><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" /><path d="M12 3.5v1.6M20.5 12h-1.6M12 20.5v-1.6M3.5 12h1.6" /></Glyph>,
  instrumentation: <Glyph><path d="M4.5 17a7.5 7.5 0 1 1 15 0" /><path d="M12 17l3.5-5" /><path d="M3 20.5h18" /><circle cx="12" cy="17" r="1.2" fill="currentColor" stroke="none" /></Glyph>,
  automation: <Glyph><circle cx="5" cy="7" r="2" /><circle cx="5" cy="17" r="2" /><circle cx="19" cy="12" r="2.4" /><path d="M7 7h4l3.2 4.2M7 17h4l3.2-4" /></Glyph>,
  robotics: <Glyph><rect x="6" y="9.5" width="12" height="9" rx="2" /><path d="M12 9.5V6" /><circle cx="12" cy="4.4" r="1.6" /><path d="M9.5 13.5h.01M14.5 13.5h.01" /><path d="M3.5 13v3M20.5 13v3" /></Glyph>,
  ai: <Glyph><path d="M12 3.2a3 3 0 0 0-3 3v.4a2.7 2.7 0 0 0-2.3 4.1A2.8 2.8 0 0 0 7.4 16a3 3 0 0 0 4.6 2.5" /><path d="M12 3.2a3 3 0 0 1 3 3v.4a2.7 2.7 0 0 1 2.3 4.1A2.8 2.8 0 0 1 16.6 16a3 3 0 0 1-4.6 2.5" /><path d="M12 3.2v15.3" /><path d="M12 21v-2.5" /></Glyph>,
  electrical: <Glyph><path d="M13.5 2.5 5 13.5h5.5L9.5 21.5 18.5 10h-5.5z" /></Glyph>,
};

/** One stack tile icon: a real brand mark when the slug is a product, a line glyph otherwise. */
export default function TechIcon({ slug }) {
  const brand = BRANDS[slug];
  return <span className="tech-icon">{brand ? <BrandMark icon={brand} /> : GLYPHS[slug] ?? GLYPHS.automation}</span>;
}
