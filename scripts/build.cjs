const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist");

// dist contains generated files only.
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const entry of ["index.html", "privacy-policy.html", "terms-of-service.html", "assets", "config", "css", "js"]) {
  fs.cpSync(path.join(root, entry), path.join(output, entry), { recursive: true });
}
console.log("Static site built in dist/");
