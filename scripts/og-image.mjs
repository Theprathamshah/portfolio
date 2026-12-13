// Generates the 1200×630 link-preview image (Open Graph / Twitter card) for one route.
// satori lays out the card and returns SVG; sharp turns it into PNG. Used by prerender.mjs.
//
// satori reads .woff but not .woff2, so the fonts come from @fontsource's .woff files.

import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const font = (weight) => readFile(require.resolve(`@fontsource/inter/files/inter-latin-${weight}-normal.woff`));
const fonts = [
  { name: 'Inter', data: await font(400), weight: 400, style: 'normal' },
  { name: 'Inter', data: await font(700), weight: 700, style: 'normal' },
  { name: 'Inter', data: await font(800), weight: 800, style: 'normal' },
];

// Site palette (tailwind.config.js: retro.orange; dark-mode background and text).
const ORANGE = '#ff6b35';
const BG = '#0d0d0f';
const TEXT = '#ffffff';
const MUTED = 'rgba(255,255,255,0.68)';

/** Minimal element helper, so the layout reads like JSX without a JSX build step. */
const h = (type, style, ...children) => ({ type, props: { style, children: children.flat().filter(Boolean) } });

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const formatDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

/**
 * @param {object} opts
 * @param {object} opts.meta RouteMeta from src/data/seo.ts
 * @param {string} opts.siteName
 * @param {string} opts.jobTitle
 * @param {string} opts.host e.g. prathamshah.netlify.app
 * @returns {Promise<Buffer>} PNG bytes
 */
export async function ogImage({ meta, siteName, jobTitle, host }) {
  const isHome = meta.path === '/';
  const pageName = meta.title.replace(/ \| .*$/, '');

  let eyebrow;
  let heading;
  if (isHome) {
    eyebrow = jobTitle;
    heading = siteName;
  } else if (meta.article) {
    eyebrow = `Writing · ${formatDate(meta.article.published)} · ${meta.article.readingMinutes} min read`;
    heading = pageName;
  } else {
    eyebrow = siteName;
    heading = pageName;
  }
  const headingSize = heading.length > 60 ? 56 : heading.length > 32 ? 68 : 88;

  const card = h(
    'div',
    {
      // satori adds padding outside width/height, so the content box is the card minus padding.
      width: 1200 - 2 * 80,
      height: 630 - 2 * 72,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px 80px',
      background: BG,
      backgroundImage: 'radial-gradient(circle at 0% 0%, rgba(255,107,53,0.22), rgba(255,107,53,0) 55%)',
      fontFamily: 'Inter',
      color: TEXT,
    },
    h(
      'div',
      { display: 'flex', flexDirection: 'column' },
      h('div', { display: 'flex', fontSize: 30, fontWeight: 700, color: ORANGE, marginBottom: 28 }, eyebrow),
      h('div', { display: 'flex', fontSize: headingSize, fontWeight: 800, lineHeight: 1.08, letterSpacing: '-0.02em' }, heading),
      h(
        'div',
        { display: 'block', fontSize: 30, lineHeight: 1.45, color: MUTED, marginTop: 32, maxWidth: 1000, lineClamp: 3 },
        meta.description,
      ),
    ),
    h(
      'div',
      { display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 26, color: MUTED },
      h(
        'div',
        { display: 'flex', alignItems: 'center' },
        h('div', { display: 'flex', width: 14, height: 14, borderRadius: 7, background: ORANGE, marginRight: 14 }),
        isHome ? 'Java · Spring Boot · AWS · Event-driven systems' : siteName,
      ),
      h('div', { display: 'flex' }, host),
    ),
  );

  const svg = await satori(card, { width: 1200, height: 630, fonts });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
