import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const srcDir = 'C:\\Users\\kashi\\.gemini\\antigravity\\scratch\\wellsync';
const destZip = 'C:\\Users\\kashi\\.gemini\\antigravity\\brain\\091ff32f-8ffe-475e-9ef4-bb9ffa11aeb6\\wellsync_project.zip';
const tempDir = 'C:\\Users\\kashi\\AppData\\Local\\Temp\\wellsync_repack_temp';

if (fs.existsSync(tempDir)) {
  fs.rmSync(tempDir, { recursive: true, force: true });
}

function copyFiltered(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    if (['node_modules', '.git', 'dist'].includes(entry.name)) {
      continue;
    }
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyFiltered(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

copyFiltered(srcDir, tempDir);

const psCommand = `powershell -Command "Compress-Archive -Path '${tempDir}\\*' -DestinationPath '${destZip}' -Force"`;
execSync(psCommand, { stdio: 'inherit' });

fs.rmSync(tempDir, { recursive: true, force: true });
console.log('✅ Updated ZIP created at: ' + destZip);
