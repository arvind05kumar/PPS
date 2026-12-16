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

function cleanDsStoreRecursive(dirPath) {
  if (!fs.existsSync(dirPath)) return;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      cleanDsStoreRecursive(full);
    } else if (entry.name === ".DS_Store") {
      fs.rmSync(full, { force: true });
    }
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
        NEXT_PUBLIC_STATIC_EXPORT: "1",
        NEXT_DIST_DIR: "out",
      },
    });
  } finally {
    if (movedApi && fs.existsSync(apiBackupDir)) {
      fs.renameSync(apiBackupDir, apiDir);
    }
  }

  // Write Hostinger / Apache .htaccess for clean HTTPS/redirects, security headers, and caching
  const htaccess = [
    "DirectoryIndex index.html",
    "ErrorDocument 404 /404.html",
    "",
    "<IfModule mod_rewrite.c>",
    "  RewriteEngine On",
    "  RewriteCond %{HTTPS} off",
    "  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]",
    "  RewriteCond %{HTTP_HOST} ^www\\.prasadstudios\\.in$ [NC]",
    "  RewriteRule ^ https://prasadstudios.in%{REQUEST_URI} [L,R=301]",
    "</IfModule>",
    "",
    "<IfModule mod_headers.c>",
    '  Header always set X-Content-Type-Options "nosniff"',
    '  Header always set X-Frame-Options "SAMEORIGIN"',
    '  Header always set Referrer-Policy "strict-origin-when-cross-origin"',
    '  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"',
    "</IfModule>",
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

  cleanDsStoreRecursive(outDir);

  if (process.platform === "win32") {
    execSync(
      `powershell -NoProfile -Command "Compress-Archive -Path '${path.join(outDir, "*")}' -DestinationPath '${zipPath}' -Force"`,
      { stdio: "inherit" }
    );
  } else {
    execSync(`cd "${outDir}" && zip -rq "${zipPath}" .`, { stdio: "inherit" });
  }

  console.log("\nHostinger build ready!");
  console.log(`Static folder : ${outDir}`);
  console.log(`Upload zip    : ${zipPath}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
