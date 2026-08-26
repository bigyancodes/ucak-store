#!/usr/bin/env node
// Static checks for the UCAK Store site. No dependencies; run with:
//   node scripts/check-site.mjs
// Fails (exit code 1) when:
//   - a translation key used in index.html is missing from either language
//   - the Indonesian and English dictionaries don't have the same keys
//   - a local file referenced from index.html, 404.html or css/style.css is missing
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(join(root, file), 'utf8');
const problems = [];

// 1. Translations
const script = read('js/script.js');
const match = script.match(/const translations = (\{[\s\S]*?\n {2}\});/);
if (!match) {
  problems.push('Could not find the translations object in js/script.js');
} else {
  const translations = vm.runInNewContext(`(${match[1]})`);
  const html = read('index.html');
  const used = new Set();
  for (const m of html.matchAll(/data-(?:i18n(?:-html|-aria|-alt)?|wa-msg)="([^"]+)"/g)) used.add(m[1]);
  for (const option of html.matchAll(/<option value="([^"]+)"/g)) used.add(option[1]);

  for (const lang of ['id', 'en']) {
    for (const key of used) {
      if (!(key in translations[lang])) problems.push(`Missing "${key}" in translations.${lang}`);
    }
  }
  const idKeys = Object.keys(translations.id);
  const enKeys = Object.keys(translations.en);
  for (const key of idKeys) if (!enKeys.includes(key)) problems.push(`"${key}" exists in id but not en`);
  for (const key of enKeys) if (!idKeys.includes(key)) problems.push(`"${key}" exists in en but not id`);
}

// 2. Local file references
const isLocal = (ref) => ref && !/^(?:[a-z]+:|\/\/|#|data:)/i.test(ref);
const clean = (ref) => ref.split(/[?#]/)[0];
// srcset-style values list several "url width" candidates separated by commas.
const splitCandidates = (attr, value) => (/srcset$/i.test(attr)
  ? value.split(',').map((candidate) => candidate.trim().split(/\s+/)[0])
  : [value.trim()]);
const checkRefs = (file, pattern, base) => {
  const text = read(file);
  for (const m of text.matchAll(pattern)) {
    const [attr, value] = m.length > 2 ? [m[1], m[2]] : ['url', m[1]];
    for (const ref of splitCandidates(attr, value)) {
      if (!isLocal(ref) || clean(ref) === '' || clean(ref) === './') continue;
      if (!existsSync(join(root, base, clean(ref)))) problems.push(`${file}: missing file "${ref}"`);
    }
  }
};
checkRefs('index.html', /\b(src|href|srcset|imagesrcset|poster)="([^"]+)"/g, '.');
checkRefs('404.html', /\b(src|href|srcset)="([^"]+)"/g, '.');
checkRefs('css/style.css', /url\(['"]?([^'")]+)['"]?\)/g, 'css');
const manifest = JSON.parse(read('site.webmanifest'));
for (const icon of manifest.icons || []) {
  if (!existsSync(join(root, icon.src))) problems.push(`site.webmanifest: missing icon "${icon.src}"`);
}

if (problems.length) {
  console.error(`✗ ${problems.length} problem(s) found:`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}
console.log('✓ Translations and file references look good.');
