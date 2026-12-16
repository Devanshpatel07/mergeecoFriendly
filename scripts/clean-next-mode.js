const fs = require('fs');
const path = require('path');

const mode = process.argv[2] || 'dev';
const prodDir = path.join(process.cwd(), '.next');
const devDir = path.join(process.cwd(), '.next-dev');

function safeRemove(targetPath) {
  if (!fs.existsSync(targetPath)) {
    return;
  }
  try {
    fs.rmSync(targetPath, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
  } catch (err) {
    console.warn(`[clean-next-mode] Could not remove ${path.basename(targetPath)}: ${err.message}`);
  }
}

if (mode === 'build') {
  safeRemove(prodDir);
} else if (mode === 'dev') {
  // Dev runs isolated in .next-dev; clear stale chunks so hot reload never
  // boots with missing ./886.js or ./vendor-chunks modules on Windows paths.
  if (fs.existsSync(devDir)) {
    for (const rel of [
      'server',
      'static',
      'types',
      path.join('cache', 'webpack'),
      'app-build-manifest.json',
      'build-manifest.json',
      'react-loadable-manifest.json',
      'package.json',
      'trace',
    ]) {
      safeRemove(path.join(devDir, rel));
    }
  }
} else if (mode === 'postbuild') {
  const standaloneDir = path.join(prodDir, 'standalone');
  if (fs.existsSync(standaloneDir)) {
    const srcStatic = path.join(prodDir, 'static');
    const destStatic = path.join(standaloneDir, '.next', 'static');
    const srcPublic = path.join(process.cwd(), 'public');
    const destPublic = path.join(standaloneDir, 'public');

    if (fs.existsSync(srcStatic)) {
      fs.cpSync(srcStatic, destStatic, { recursive: true, force: true });
    }
    if (fs.existsSync(srcPublic)) {
      fs.cpSync(srcPublic, destPublic, { recursive: true, force: true });
    }
  }
}
