# LUT

A local photo color workspace for creating image-based lookup tables.

[Download for Windows](https://github.com/ryonghwon/lut/releases/latest) · [User guide](docs/USAGE.md) · [Build from source](docs/BUILD.md)

LUT lets you adjust a photograph, compare the original and edited result, and export the color transformation as a 1024 × 32 PNG lookup table. The output stores a color mapping, not the photograph itself. It can be used in software that supports this 32³ horizontal-strip LUT layout. It is not a `.cube` file.

![Original and edited photo in LUT](docs/images/comparison.png)

## Features

- Exposure, contrast, highlights, shadows, saturation, temperature, tint, and fade controls.
- Seven starting looks: Original, Soft Pastel, Peach, Cool Night, Teal Orange, Mono, and Warm Film.
- Adjustable preset strength, original/edited views, and a movable split comparison.
- Named local presets, undo/redo, LUT export, and JPEG preview export.
- Local image import and drag and drop, plus optional Unsplash sample photos.

The app retains its Korean interface. The documentation is in English.

## Download and run

Download `LUT-1.0.0-Windows-x64.zip` from [Releases](https://github.com/ryonghwon/lut/releases/latest), extract the entire archive, and run `LUT.exe` inside the extracted `LUT` folder. Keep the executable alongside its resource files. Node.js and a separate browser are not required.

The Windows package is unsigned. `SHA256SUMS.txt` records the release asset checksums.

**macOS:** no verified Mac binary is included in this release. Earlier experimental Mac archives had a reported launch/signature problem and are deliberately excluded. Mac packaging and real-device verification remain pending.

## What is a LUT?

A lookup table maps an input RGB color to an output RGB color. This app samples that mapping on a 32 × 32 × 32 grid and stores its 32 blue slices side by side in a 1024 × 32 image. Compatible editors can apply the mapping to another image or scene.

The [identity LUT](examples/Identity_1024x32.png) is a neutral starting point. Import orientation, color-space handling, and interpolation must match the host application. A 32³ table stored as 8-bit PNG is a sampled approximation of the adjustment.

## Quick start

1. Choose **내 이미지 열기** to open a local photo, or use an Unsplash sample.
2. Choose a preset and adjust the sliders.
3. Choose **비교** to compare the original on the left with the edit on the right.
4. Enter a LUT name and choose **LUT 내보내기**.

## Local storage and network use

Photo adjustment and export run locally. Opening local files does not upload them. The app requests Unsplash photos at startup and when the sample-photo button is used. Local editing remains available without a network connection.

Saved looks stay in the app's local browser storage. An optional Unsplash Access Key is encrypted with Electron `safeStorage` in the app's per-user data directory (`look-studio`). No key is included in this repository or release. See [configuration and limitations](docs/USAGE.md#storage-and-network).

## Development

Use Node.js 22.12 or newer and npm:

```sh
npm ci
npm test
npm start
```

See [BUILD.md](docs/BUILD.md) for packaging. This repository does not currently grant an open-source license to the application code. Bundled dependencies retain their respective licenses.
