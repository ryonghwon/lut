# Build from source

## Requirements

- Node.js 22.12 or newer.
- npm.
- Windows x64 for the documented release build.

```sh
npm ci
npm test
npm start
npm run package:win
```

The package is created in `dist/LUT-win32-x64`. Zip that entire directory for distribution. Keep the Electron license and third-party notices included by the packager.

The current v1.0.0 Windows release uses the previously built and launched package. Its embedded application files are checked against this repository's original application source before publishing. The repository adds documentation, tests, and a portable packaging command; it does not redesign the existing app.

## Architecture

- `main.cjs`: Electron window, validated IPC, local file dialogs, image writes, optional encrypted Unsplash key, and external links.
- `preload.cjs`: narrow context-isolated API exposed to the renderer.
- `src/renderer.js`: adjustments, 32³ LUT generation, trilinear lookup, preview UI, and saved presets.
- `src/index.html` and `src/style.css`: original application interface.

## macOS status

Do not redistribute the earlier experimental Mac ZIPs. App-bundle changes invalidate existing signatures, and the reported damaged-app issue has not been resolved in this release. A future Mac release must be built on macOS, signed consistently after all bundle changes, checked with `codesign --verify --deep --strict`, and tested by opening a photo and exporting a LUT on a real Mac. Ad-hoc signing is not Apple notarization.

## Release procedure

1. Run the source tests and launch the packaged app.
2. Confirm local photo import, comparison, and 1024 × 32 LUT export.
3. Attach the Windows ZIP, neutral LUT example, and SHA-256 checksums to a GitHub release.
4. Keep dependency directories, user preferences, API keys, and application-data folders out of Git.

The CI workflow runs the color/LUT tests and syntax checks on pushes and pull requests. Publishing a release is a separate explicit operation.
