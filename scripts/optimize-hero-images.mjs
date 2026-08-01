import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const sourceDirectory = path.join(root, 'assets', 'hero-sources');
const outputDirectory = path.join(root, 'public', 'images', 'heroes');
const pages = ['home', 'platform', 'about', 'contact'];

await mkdir(outputDirectory, { recursive: true });

for (const page of pages) {
  const source = path.join(sourceDirectory, `${page}.png`);

  await sharp(source)
    .resize(1440, 900, { fit: 'cover', position: 'centre', withoutEnlargement: true })
    .webp({ quality: 82, effort: 6, smartSubsample: true })
    .toFile(path.join(outputDirectory, `${page}-desktop.webp`));

  await sharp(source)
    .resize(800, 960, { fit: 'cover', position: 'right', withoutEnlargement: true })
    .webp({ quality: 82, effort: 6, smartSubsample: true })
    .toFile(path.join(outputDirectory, `${page}-mobile.webp`));
}

console.log(`Optimized ${pages.length * 2} responsive hero images.`);
