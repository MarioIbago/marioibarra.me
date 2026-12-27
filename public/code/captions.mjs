// node captions.mjs video.srt > video.md
import { readFileSync } from 'node:fs';
if (!process.argv[2]) throw new Error('node captions.mjs video.srt > video.md');
const srt = readFileSync(process.argv[2], 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '');
const blocks = srt.trim().split(/\n\s*\n/);
let count = 0;
for (const block of blocks) {
  const lines = block.split('\n');
  const index = lines.findIndex(l => /^\d{2,}:\d\d:\d\d[,.]\d{3}\s*-->/.test(l));
  if (index === -1) continue;
  const start = lines[index].split(/[,.]/)[0];
  const words = lines.slice(index+1).join(' ').replace(/<[^>]*>/g,'').trim();
  if (!words) continue;
  console.log('**' + start + '**  ' + words + '\n');
  count++;
}
if (!count) throw new Error('Sin subtítulos válidos / No valid subtitles');
