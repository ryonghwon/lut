const path = require('node:path');

async function main() {
  if (process.platform !== 'win32') {
    throw new Error('The verified release target is Windows. Run this package command on Windows.');
  }
  const { default: packager } = await import('@electron/packager');
  const roots = await packager({
    dir: path.resolve(__dirname, '..'),
    name: 'LUT',
    platform: 'win32',
    arch: 'x64',
    out: path.resolve(__dirname, '../dist'),
    asar: true,
    overwrite: true,
    prune: true,
    ignore: [/^\/(?:dist|test|docs|examples|scripts|\.github|\.git)(?:\/|$)/]
  });
  console.log(roots.join('\n'));
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
