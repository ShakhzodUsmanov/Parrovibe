import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const require = createRequire(import.meta.url);
const sharp = require("sharp");

function walkImages(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkImages(full));
    } else if (/\.(jpe?g|png|webp|avif)$/i.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

const publicRoot = path.join(projectRoot, "public");
const publicImagesRoot = path.join(publicRoot, "images");
const files = walkImages(publicImagesRoot).sort();

const manifest = {};

for (const filePath of files) {
  const buf = fs.readFileSync(filePath);
  const meta = await sharp(buf).metadata();
  const aspect = (meta.width || 16) / (meta.height || 9);
  const thumbW = 20;
  const thumbH = Math.max(10, Math.round(thumbW / aspect));

  const blurBuf = await sharp(buf)
    .resize(thumbW, thumbH, { fit: "cover" })
    .webp({ quality: 28 })
    .toBuffer();

  const publicUrl =
    "/" + path.relative(publicRoot, filePath).replace(/\\/g, "/");
  manifest[publicUrl] = `data:image/webp;base64,${blurBuf.toString("base64")}`;
}

const outputContent = `/**
 * Автоматически генерируется скриптом \`scripts/generate-image-manifest.mjs\` при сборке (\`prebuild\`).
 * Хранит микро-превью \`blurDataURL\` (~180 байт WebP) для всех реальных файлов в \`/public/images/\`,
 * обеспечивая мгновенное отображение фото в SSR HTML без задержек гидрации и без лишних 404-запросов для пустых слотов.
 */
export const IMAGE_BLUR_MANIFEST: Readonly<Record<string, string>> = ${JSON.stringify(
  manifest,
  null,
  2
)};
`;

fs.writeFileSync(
  path.join(projectRoot, "src/data/image-manifest.generated.ts"),
  outputContent,
  "utf8"
);

console.log(
  `[image-manifest] Indexed ${files.length} images in public/images.`
);
