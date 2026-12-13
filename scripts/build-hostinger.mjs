import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const rootDir = process.cwd();
const apiDir = path.join(rootDir, "app", "api");
const apiBackupDir = path.join(rootDir, ".tmp-api-export-backup");
const outDir = path.join(rootDir, "out");
const zipPath = path.join(rootDir, "hostinger-upload.zip");

function removeIfExists(target) {
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
  }
}

async function run() {
  console.log("Preparing static Hostinger build...");

  removeIfExists(outDir);
  removeIfExists(zipPath);

  let movedApi = false;
  if (fs.existsSync(apiDir)) {
    removeIfExists(apiBackupDir);
    fs.renameSync(apiDir, apiBackupDir);
    movedApi = true;
  }

  try {
    // When output: "export" is combined with NEXT_DIST_DIR="out", Next.js emits static HTML/assets directly into out/
    execSync("npx next build", {
      cwd: rootDir,
      stdio: "inherit",
      env: {
        ...process.env,
        HOSTINGER_EXPORT: "1",
        NEXT_DIST_DIR: "out",
      },
    });
  } finally {
    if (movedApi && fs.existsSync(apiBackupDir)) {
      fs.renameSync(apiBackupDir, apiDir);
    }
  }

  // Write Hostinger / Apache .htaccess for clean 404s and caching
  const htaccess = [
    "DirectoryIndex index.html",
    "ErrorDocument 404 /404.html",
    "",
    "<IfModule mod_expires.c>",
    "  ExpiresActive On",
    '  ExpiresByType text/html "access plus 0 seconds"',
    '  ExpiresByType text/css "access plus 1 year"',
    '  ExpiresByType application/javascript "access plus 1 year"',
    '  ExpiresByType image/webp "access plus 1 year"',
    '  ExpiresByType image/png "access plus 1 year"',
    '  ExpiresByType image/jpeg "access plus 1 year"',
    "</IfModule>",
    "",
  ].join("\n");

  fs.writeFileSync(path.join(outDir, ".htaccess"), htaccess, "utf8");

  // Clean .DS_Store inside out/ and zip contents cleanly for public_html extraction
  execSync(`find "${outDir}" -name ".DS_Store" -delete`);
  execSync(`cd "${outDir}" && zip -rq "${zipPath}" .`, { stdio: "inherit" });

  console.log("\nHostinger build ready!");
  console.log(`Static folder : ${outDir}`);
  console.log(`Upload zip    : ${zipPath}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
