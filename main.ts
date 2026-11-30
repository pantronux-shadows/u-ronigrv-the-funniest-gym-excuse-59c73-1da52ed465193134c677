const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, 'entry.txt'),
  "Can't make the gym today. I sneezed tying my shoes and now I can only look west.",
  'utf8',
);
