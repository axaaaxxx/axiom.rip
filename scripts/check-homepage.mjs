import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile('dist/index.html', 'utf8');
const source = await readFile('src/pages/index.astro', 'utf8');
const favicon = await readFile('public/favicon.svg', 'utf8');
const normalizedSource = source.replace(/\s+/g, ' ');
const expectedBase = process.env.GITHUB_PAGES === 'true' ? '/axiom.rip' : '';

function check(name, condition) {
  assert.ok(condition, `Homepage check failed: ${name}`);
  console.log(`PASS ${name}`);
}

function luminance(hex) {
  const channels = hex.slice(1).match(/.{2}/g).map((channel) => {
    const value = Number.parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

check('HTML5 document and English language', /<!doctype html>/i.test(html) && /<html\b[^>]*\blang="en"/i.test(html));
check('responsive viewport metadata', /<meta\s+name="viewport"\s+content="width=device-width, initial-scale=1"/i.test(html));
check('page title', html.includes('<title>ax — axiom.rip</title>'));
check('description metadata', html.includes('name="description"'));
check('canonical URL metadata', html.includes('rel="canonical"') && html.includes('href="https://axiom.rip/"'));
check('one semantic heading with a stable accessible name', (html.match(/<h1\b/g) ?? []).length === 1 && /<h1\b(?=[^>]*\baria-label="axiom")[^>]*>/.test(html));
check('animated suffix is hidden from assistive technology', /<span\b(?=[^>]*\bclass="suffix")(?=[^>]*\baria-hidden="true")[^>]*>iom<\/span>/.test(html));
check('base letters remain a separate stable element', /<span\b(?=[^>]*\bclass="base")[^>]*>ax<\/span>/.test(html));
check('homepage writing navigation links to the blog using the active base path', /<nav\b[^>]*aria-label="Primary navigation"[^>]*>[\s\S]*?<a\b[^>]*>writing<\/a>[\s\S]*?<\/nav>/i.test(html) && html.includes(`href="${expectedBase}/blog/"`));
check('homepage has no client-side scripts', !/<script\b/i.test(html));
check('favicon URL matches the active hosting base path', html.includes(`href="${expectedBase}/favicon.svg"`));
check('SVG favicon is present and uses the site palette', /<svg\b/.test(favicon) && /fill="#0a0a0a"/i.test(favicon) && /fill="#f2f0ed"/i.test(favicon));

check('the complete visible wordmark remains centred as its suffix expands', /\.wordmark\s*\{[^}]*display:\s*flex;[^}]*width:\s*max-content;/s.test(normalizedSource) && /\.base\s*\{\s*flex:\s*0\s+0\s+auto;\s*\}/.test(normalizedSource) && /\.suffix\s*\{[^}]*flex:\s*0\s+0\s+auto;[^}]*width:\s*0;/s.test(normalizedSource) && /30%,\s*70%\s*\{\s*width:\s*2\.1em;/s.test(normalizedSource));
check('wordmark animation loops with native CSS', /@keyframes reveal/.test(normalizedSource) && /animation:\s*reveal\s+4\.8s\s+ease-in-out\s+infinite/.test(normalizedSource));
check('reduced-motion users receive a static full wordmark', /@media\s*\(prefers-reduced-motion:\s*reduce\)/.test(normalizedSource) && /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{\s*\.suffix\s*\{\s*animation:\s*none;\s*width:\s*2\.1em;\s*opacity:\s*1;\s*transform:\s*none;/s.test(normalizedSource));
check('fluid type, viewport-height fallback and page padding are present', /font-size:\s*clamp\(/.test(normalizedSource) && /min-height:\s*100vh;\s*min-height:\s*100svh/.test(normalizedSource) && /padding:\s*1rem/.test(normalizedSource));

const foreground = source.match(/\bcolor:\s*(#[\da-f]{6})/i)?.[1];
const background = source.match(/\bbackground:\s*(#[\da-f]{6})/i)?.[1];
assert.ok(foreground && background, 'Homepage check failed: foreground/background colors are missing');
const lighter = Math.max(luminance(foreground), luminance(background));
const darker = Math.min(luminance(foreground), luminance(background));
const contrast = (lighter + 0.05) / (darker + 0.05);
check(`text contrast is WCAG AAA for normal text (${contrast.toFixed(2)}:1)`, contrast >= 7);
