import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const source = "public/logo/dinisir-head.jpg";
const background = "#1E293B";

await mkdir("public/icons", { recursive: true });

for (const size of [192, 512]) {
  await sharp(source).resize(size, size, { fit: "cover" }).png().toFile(`public/icons/icon-${size}.png`);
}

await sharp(source).resize(180, 180, { fit: "cover" }).png().toFile("public/icons/apple-icon.png");

const inner = await sharp(source).resize(360, 360, { fit: "cover" }).png().toBuffer();

await sharp({ create: { width: 512, height: 512, channels: 4, background } })
  .composite([{ input: inner, gravity: "center" }])
  .png()
  .toFile("public/icons/maskable-512.png");
