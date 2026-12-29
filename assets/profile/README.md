# Optional profile photograph

This folder intentionally contains no photograph. The live page uses the custom S initials mark until you supply your own image.

1. Export a square portrait as `photo.webp` (recommended: 400 × 400 pixels, under 100 KB). Strip location/EXIF metadata before sharing publicly.
2. Place it in this folder.
3. In `index.html`, change `data-photo=""` to `data-photo="assets/profile/photo.webp"`.

JavaScript displays the photo only after it loads successfully. If it is missing, invalid, or JavaScript is disabled, the initials remain visible. To remove the photograph, empty the `data-photo` attribute. Adjust `.avatar-photo` in `styles.css` to change the crop, for example `object-position: 50% 35%`.

The photograph’s alternative text is taken from the page heading automatically.
