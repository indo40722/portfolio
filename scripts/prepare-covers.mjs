import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

// Reconstruct the original image from the two transport-safe base64 chunks.
const folder = new URL('../src/assets/', import.meta.url);
const data = ['cover-hoppy.part1.b64','cover-hoppy.part2.b64']
  .map(name => readFileSync(new URL(name, folder), 'utf8').trim()).join('');
const buffer = Buffer.from(data, 'base64');
const hash = createHash('sha1').update('blob ' + buffer.length + '\0').update(buffer).digest('hex');
if (hash !== 'b1ce1fff2312248cc93800f21b333f0788ff2304') throw new Error('Hoppy cover checksum mismatch');
writeFileSync(new URL('cover-hoppy.png', folder), buffer);
