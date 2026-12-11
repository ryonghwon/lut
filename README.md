<h1 align="center">LUT</h1>
<p align="center">A local photo color workspace for creating PNG lookup tables. Windows and macOS.</p>
<p align="center"><a href="https://github.com/ryonghwon/lut/releases">Download</a> · <a href="docs/USAGE.md">User guide</a> · <a href="docs/BUILD.md">Build</a></p>

LUT lets you adjust a photograph, compare the original and edited result, and save the color transformation as a lookup table. A LUT maps original colors to new colors, so compatible photo and video software can apply the same color treatment to other images.

Choose a starting look, fine-tune the light and color, and export a 1024 × 32 PNG. The file stores the color mapping rather than the photograph. Your favorite adjustments can be saved as local presets for the next session.

![Original and edited photo in LUT](docs/images/comparison.png)

## Features

- Exposure, contrast, highlights, shadows, saturation, temperature, tint, and fade controls.
- Seven starting looks: Original, Soft Pastel, Peach, Cool Night, Teal Orange, Mono, and Warm Film.
- Adjustable preset strength, original/edited views, and a movable split comparison.
- Named local presets and undo/redo.
- 1024 × 32 LUT PNG export and JPEG preview export.
- Local image import and drag and drop, plus optional Unsplash sample photos.

The app retains its Korean interface. This repository's documentation uses English.

## Install

Download a package from [Releases](https://github.com/ryonghwon/lut/releases).

| System | Package |
| --- | --- |
| Windows x64 | `LUT-1.0.0-Windows-x64.zip` |
| Mac with Apple Silicon | `LUT_macOS_AppleSilicon.zip` |
| Mac with Intel processor | `LUT_macOS_Intel.zip` |

On Windows, extract the entire archive and run **LUT.exe** inside the extracted folder. Keep its resource files together. On Mac, extract the archive and move **LUT.app** to Applications. Node.js and a separate browser are not required.

Mac downloads are the original archives, distributed without rebuilding or modifying the app. The maintainer reports successful use on their Mac; separate testing of both processor variants and Apple notarization have not been confirmed. Windows packages are unsigned. `SHA256SUMS.txt` provides checksums for the downloads.

## Create a LUT

1. Choose **내 이미지 열기** to open a local photo, or use an Unsplash sample.
2. Choose a preset and adjust the sliders.
3. Choose **비교** to compare the original on the left with the edit on the right.
4. Enter a LUT name and choose **LUT 내보내기**.

The output uses a 32³ horizontal-strip layout, with 32 blue slices arranged side by side. It is an 8-bit PNG, not a `.cube` file. Import orientation, color-space handling, and interpolation must match the receiving application. A [neutral identity LUT](examples/Identity_1024x32.png) is included as a starting point.

## Local storage and network use

Photo adjustment and export run locally. Opening local files does not upload them. The app requests Unsplash photos at startup and when the sample-photo button is used. Local editing remains available without a network connection.

Saved looks stay in the app's local browser storage. An optional Unsplash Access Key is encrypted with Electron `safeStorage` in the app's per-user data directory (`look-studio`). No key is included in this repository or release.

## Documentation

| Guide | Contents |
| --- | --- |
| [Usage](docs/USAGE.md) | Photo import, adjustments, comparison, presets, export, and local storage |
| [Build](docs/BUILD.md) | Source setup, tests, packaging, and release provenance |

## Development

Use Node.js 22.12 or newer and npm:

```sh
npm ci
npm test
npm start
```

See [BUILD.md](docs/BUILD.md) for packaging. This repository does not currently grant an open-source license to the application code. Bundled dependencies retain their respective licenses.
