// Makes smaller WebP copies of every photo in public/images. Runs before `npm run dev` and `npm run build`.
// Photos that have not changed since the last run are skipped.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import sizes from "../src/lib/imageWidths.json" with { type: "json" };

const from = path.resolve(import.meta.dirname, "../public/images");
const to = path.join(from, "sized");
const widths = [...sizes.imageSizes, ...sizes.deviceSizes];

const modified = (file) => stat(file).then((s) => s.mtimeMs, () => 0);

await mkdir(to, { recursive: true });
const photos = (await readdir(from)).filter((f) => /\.(jpe?g|png)$/i.test(f) && f !== "og.jpg");
let made = 0;

for (const photo of photos) {
  const source = path.join(from, photo);
  const changed = await modified(source);
  await Promise.all(
    widths.map(async (width) => {
      const target = path.join(to, `${path.parse(photo).name}-${width}.webp`);
      if ((await modified(target)) > changed) return;
      await sharp(source).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 75 }).toFile(target);
      made++;
    }),
  );
}
console.log(`Photos: ${made} sizes made, ${photos.length * widths.length - made} already up to date.`);
