#!/usr/bin/env node
/**
 * WordPress anasayfa static export
 * Çıktı: wordpress/dd-homepage/static/embed/
 *
 * Kullanım:
 *   npm run build:wp-home
 *
 * Tema yolunu özelleştirmek için:
 *   NEXT_PUBLIC_BASE_PATH=/wp-content/themes/SIZIN-TEMANIZ/dd-home npm run build:wp-home
 */

import { cpSync, existsSync, mkdirSync, rmSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { spawnSync } from "child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "out-wp");
const destDir = join(root, "wordpress/dd-homepage/static");

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

console.log("→ Next static export (embed, header yok)");
console.log("  BASE_PATH:", basePath || "(kök — tema URI ile eşleştirin)");

const build = spawnSync(
  "npx",
  ["next", "build"],
  {
    cwd: root,
    stdio: "inherit",
    env: {
      ...process.env,
      BUILD_TARGET: "wordpress",
      NEXT_PUBLIC_BASE_PATH: basePath,
      NEXT_PUBLIC_WORDPRESS_URL:
        process.env.NEXT_PUBLIC_WORDPRESS_URL ?? "https://dd.wordpressajansi.tr",
      WORDPRESS_API_URL:
        process.env.WORDPRESS_API_URL ?? "https://dd.wordpressajansi.tr",
    },
  }
);

if (build.status !== 0) {
  process.exit(build.status ?? 1);
}

const embedHtml = join(outDir, "embed.html");
if (!existsSync(embedHtml)) {
  console.error("Hata: out-wp/embed.html bulunamadı. Build çıktısını kontrol edin.");
  process.exit(1);
}

if (existsSync(destDir)) {
  rmSync(destDir, { recursive: true });
}
mkdirSync(join(root, "wordpress/dd-homepage"), { recursive: true });
cpSync(outDir, destDir, { recursive: true });

console.log("\n✓ Kopyalandı:", destDir);
console.log("\nSonraki adımlar:");
console.log("  1. wordpress/dd-homepage/ klasörünü temanıza kopyalayın");
console.log("  2. Görünüm → Sayfalar → Anasayfa → Şablon: DD Anasayfa (Next)");
console.log("  3. Ayarlar → Okuma → Statik sayfa → bu sayfayı seçin");
if (!basePath) {
  console.log(
    "\n  Not: Asset yolları için build öncesi tema yolunu verin:\n" +
      "  NEXT_PUBLIC_BASE_PATH=/wp-content/themes/TEMANIZ/dd-homepage/static npm run build:wp-home"
  );
}
