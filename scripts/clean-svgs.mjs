import { readFileSync, writeFileSync, copyFileSync, mkdirSync, existsSync } from "node:fs";

for (const name of ["aios.svg", "aetherx.svg"]) {
  const path = `public/diagrams/${name}`;
  let s = readFileSync(path, "utf8");
  // Strip non-ASCII (keep tab/LF/CR + printable ASCII)
  s = s.replace(/[^\x09\x0A\x0D\x20-\x7E]/g, "/");
  // Collapse accidental "//" from replacements in labels, but never touch URLs
  s = s.replace(/(?<!:)\/\s*\//g, "/");
  // Repair xmlns if a prior clean collapsed http://
  s = s.replace(/xmlns="http:\/www\.w3\.org\/2000\/svg"/g, 'xmlns="http://www.w3.org/2000/svg"');
  writeFileSync(path, s);
  if (existsSync("dist")) {
    mkdirSync("dist/diagrams", { recursive: true });
    copyFileSync(path, `dist/diagrams/${name}`);
  }
  console.log("cleaned", name);
}
