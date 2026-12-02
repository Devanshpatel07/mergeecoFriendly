const fs = require('fs');
const path = require('path');

const mode = process.argv[2] || 'dev';
const nextDir = path.join(process.cwd(), '.next');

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

if (!fs.existsSync(nextDir)) {
  process.exit(0);
}

if (mode === 'build') {
  safeRemove(nextDir);
} else if (mode === 'dev') {
  const buildId = path.join(nextDir, 'BUILD_ID');
  const prodChunks = path.join(nextDir, 'server', 'chunks', '886.js');
  if (fs.existsSync(buildId) || fs.existsSync(prodChunks)) {
    safeRemove(nextDir);
  } else {
    // Clear stale dev server chunks/manifests/webpack cache so Next dev never boots
    // with missing _error / _not-found components.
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
      safeRemove(path.join(nextDir, rel));
    }
  }
}
