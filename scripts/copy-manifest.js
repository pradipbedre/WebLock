import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// __dirname workaround in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Copy manifest.json
fs.copyFileSync(
  path.join(__dirname, "..", "manifest.json"),
  path.join(__dirname, "..", "dist", "manifest.json")
);

// Copy icons folder
const iconsSrc = path.join(__dirname, "..", "icons");
const iconsDst = path.join(__dirname, "..", "dist", "icons");

if (fs.existsSync(iconsSrc)) {
  fs.mkdirSync(iconsDst, { recursive: true });
  fs.readdirSync(iconsSrc).forEach((f) =>
    fs.copyFileSync(path.join(iconsSrc, f), path.join(iconsDst, f))
  );
}

// Copy content.js
const contentSrc = path.join(__dirname, "..", "content.js");
const contentDst = path.join(__dirname, "..", "dist", "content.js");
fs.copyFileSync(contentSrc, contentDst);

// Copy background.js
const bgSrc = path.join(__dirname, "..", "background.js");
const bgDst = path.join(__dirname, "..", "dist", "background.js");
fs.copyFileSync(bgSrc, bgDst);
