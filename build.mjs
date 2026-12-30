import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
const source = readFileSync('src/calcul.ts', 'utf8');
const js = stripTypeScriptTypes(source);
mkdirSync('dist', { recursive: true });
writeFileSync('dist/calcul.mjs', js);
await import('./dist/calcul.mjs');
console.log('Build OK : src/calcul.ts -> dist/calcul.mjs');
