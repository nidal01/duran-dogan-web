import { copyFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "src/data/nav.json");
const destDir = join(root, "wordpress/dd-header");
const dest = join(destDir, "nav.json");

mkdirSync(destDir, { recursive: true });
copyFileSync(src, dest);
console.log("nav.json → wordpress/dd-header/nav.json");
