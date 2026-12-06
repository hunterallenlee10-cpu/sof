// Crops the market's photos so no frame on the site can ever show burned-in text.
// Many Facebook exports carry a shop name and "SOF|MARKET" in the bottom ~20%, and some food shots
// carry a logo stamp in a corner. Cropping the file (not just object-position) keeps every layout honest.
//
// In:  assets/originals/*.webp (as converted by scripts/convert-images.mjs)
// Out: assets/photos/*.webp (statically imported by lib/photos.ts, so Next sizes them and makes blur placeholders)
// Run: node scripts/crop-images.mjs
import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import { join, parse } from "node:path";

const IN = "assets/originals";
const OUT = "assets/photos";

// Fractions of the original: [left, top, right, bottom]. Anything not listed is copied as is.
const CROPS = {
  "03-booth-one-of-a-kind-seashore-creations-french-doors": [0, 0, 1, 0.83], // shop name + SOF|MARKET
  "04-bay-leather-hats-belts-wall": [0, 0, 1, 0.79],
  "05-spoiled-pet-wall-brick-floor": [0, 0, 1, 0.8],
  "06-julias-asian-store-snack-shelves": [0, 0, 1, 0.8],
  "07-crab-sea-glass-art-framed": [0, 0, 1, 0.9], // SOF|MARKET only
  "08-comic-books-spinner-racks": [0, 0, 1, 0.9],
  "09-katelyns-custom-creations-fabric-albums": [0, 0, 1, 0.81],
  "10-black-point-chocolate-navy-oreos": [0, 0, 1, 0.9],
  "11-cakes-by-amanda-frankenstein-cookies": [0, 0, 1, 0.8],
  "12-leather-flower-bracelets": [0, 0, 1, 0.9],
  "13-ceramic-chickens-farmhouse-decor": [0, 0, 1, 0.9],
  "14-kids-books-shelf": [0, 0, 1, 0.9],
  // The sign's flip numbers showed "47"; the site shows the live count instead. Keep the hat and lettering only.
  "15-christmas-countdown-sign-47-days": [0.1, 0.02, 0.98, 0.47],
  "21-brudergarten-bavarian-pretzel-beer-cheese": [0, 0, 0.74, 1], // bRü stamp, bottom right
  "22-brudergarten-cocktail-on-bar": [0.14, 0, 0.78, 1], // bRü stamp, bottom right
  "24-botanic-roast-beef-sandwich-chips": [0, 0, 1, 0.8], // Botanic logo, bottom right
  "25-botanic-soup-and-panini": [0, 0, 1, 0.81],
  "31-space-available-vendor-sign": [0, 0, 1, 0.9],
};

// The countdown photo is renamed so no file name carries the stale number either.
const RENAME = { "15-christmas-countdown-sign-47-days": "15-christmas-countdown-sign" };

await mkdir(OUT, { recursive: true });
for (const f of (await readdir(IN)).filter((f) => f.endsWith(".webp")).sort()) {
  const { name } = parse(f);
  const img = sharp(join(IN, f));
  const { width, height } = await img.metadata();
  const c = CROPS[name];
  const region = c
    ? {
        left: Math.round(c[0] * width),
        top: Math.round(c[1] * height),
        width: Math.round((c[2] - c[0]) * width),
        height: Math.round((c[3] - c[1]) * height),
      }
    : null;
  const out = join(OUT, `${RENAME[name] ?? name}.webp`);
  const info = await (region ? img.extract(region) : img).webp({ quality: 84, effort: 6 }).toFile(out);
  console.log(`${parse(out).name}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB${c ? "  cropped" : ""}`);
}
