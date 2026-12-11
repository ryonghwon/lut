# User guide

## Open a photo

Choose **내 이미지 열기** or press **Ctrl+O** on Windows. The file dialog accepts PNG, JPEG, and WebP files up to 50 MB. You can also drag an image into the preview area.

**Unsplash 사진** loads another online sample. Without an API key, the app chooses from its built-in list of remote Unsplash photos. The photographer/source link opens in your browser.

## Adjust and compare

Select a starting look below the photo and change its strength in **필터 강도**. The other controls adjust exposure, contrast, highlights, shadows, saturation, temperature, tint, and fade.

- **원본** shows the original image.
- **편집** shows the edited image.
- **비교** shows original on the left and edited on the right. Move the comparison slider to change the split.
- **초기화** restores the Original preset and default adjustment values.
- **Ctrl+Z** and **Ctrl+Shift+Z** undo and redo adjustments when a text field is not focused.

## Save a look

Enter a name in **LUT 이름** and choose **+** beside **내 프리셋**. Click a saved name to restore it. The **×** beside a saved look removes that preset.

## Export

**LUT 내보내기** saves a 1024 × 32 RGB color lookup texture in a PNG file. The 32 slices increase in blue from left to right; red increases within each slice from left to right; green increases from bottom to top. The app itself writes opaque PNGs.

**미리보기 이미지 저장** saves a JPEG of the edited preview. The app downsizes imported photos to fit within 1100 × 800 pixels for editing, so this is not a full-resolution photo export.

The export includes only global color transformations. It does not store the source photograph, masks, grain, vignettes, or other spatial effects. There is no LUT import or `.cube` export in this release. LUT support and settings vary by destination application.

## Storage and network

Photo processing occurs on your machine. The app automatically tries to fetch a sample photo on startup. If it fails, choose **내 이미지 열기** to edit locally.

**설정** optionally accepts an Unsplash Access Key to use the wider random-photo API. The key is validated and encrypted via Electron `safeStorage`; the app refuses to save it if encrypted storage is unavailable. The main process can also read `UNSPLASH_ACCESS_KEY` from the environment. Do not commit personal keys.

The application data folder is named `look-studio` below the operating system's application-data directory. On Windows this is normally `%APPDATA%\look-studio`. Saved presets use local browser storage; the encrypted key is `unsplash-key.bin`.

## Known limitations

- The released Windows app is unsigned.
- Mac binaries are withheld until signing and real-device checks are complete.
- The interface is Korean and the existing keyboard shortcuts use Ctrl.
- The output is an 8-bit 32³ strip PNG, not an HDR or `.cube` LUT.
- Preview JPEGs use the downsized working image.
