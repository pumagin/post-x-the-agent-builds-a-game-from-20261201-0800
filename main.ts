import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

// Entry point: copy POST.json (the X post's address) to the output directory.
const botDir = process.env.MAKEFUN_BOT_DIR ?? '.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? 'out';

// Validate POST.json before copying: it must name a real X post address,
// so a placeholder or malformed file never ships silently.
let post;
try {
  post = JSON.parse(readFileSync(join(botDir, 'POST.json'), 'utf8'));
} catch (err) {
  console.error('error: POST.json is not valid JSON:', err.message);
  process.exit(1);
}
const urlRe = /^https:\/\/(?:x\.com|twitter\.com|www\.x\.com|www\.twitter\.com|mobile\.twitter\.com)\/(?:[A-Za-z0-9_]+\/status\/\d+|i\/web\/status\/\d+)$/;
if (!post || typeof post !== 'object' || typeof post.url !== 'string' || !urlRe.test(post.url)) {
  console.error('error: POST.json must be an object with a url like https://x.com/<handle>/status/<digits>, got:', JSON.stringify(post));
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
copyFileSync(join(botDir, 'POST.json'), join(outDir, 'POST.json'));
console.log('copied POST.json to', outDir);
