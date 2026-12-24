# Neewick — Holiday Wish Card Maker

A static landing page for **Neewick**, a free Android app for creating and sharing personalized Christmas and New Year greeting cards. The repository contains the marketing site together with the Android APK for download.

## What's inside

```text
.
├── index.html          # Single-page landing site (hero, features, how-it-works, download, FAQ)
├── styles.css          # Responsive styles, theme variables, animations
├── script.js           # Mobile navigation toggle + optional interactive card preview logic
├── ASSETS/
│   ├── ICON.png        # Neewick app/brand icon (41×41 PNG)
│   └── PROTOTYPE.png   # App prototype screenshot shown in the hero (512×540 PNG)
└── NEEWICK.apk         # Android app package (~21 MB, version 1.0, com.wishcards.app)
```

## The app

- **10 seasonal card designs** for **2 occasions** (Christmas and New Year)
- Editable wish text with type style, size, alignment, and color controls
- Save finished cards to the device's `Pictures/WishCards` folder or share via Android's share menu
- Free to download, no account required; Android only (no iOS build in this release)

## Preview the landing page

No build step or dependencies are required — it's plain HTML, CSS, and JavaScript.

```bash
# Option 1: open index.html directly in a browser

# Option 2: serve locally
python3 -m http.server 8000
# then visit http://localhost:8000
```

The page loads Google Fonts (`DM Sans` and `Playfair Display`), so an internet connection is needed for the intended typography; it falls back to system fonts offline.

## Install the Android app

1. Download `NEEWICK.apk` onto your Android device.
2. Open the file to install. Your device may ask you to allow installation from unknown sources (browser or file manager).
3. Launch Neewick, pick a design, write your wish, and save or share the card.

The APK is a debug build of `com.wishcards.app` (version 1.0).

## Known issues / setup notes

- **Download links are inconsistent.** The header "Download" button points to `NEEWICK.apk`, which exists here, but the hero, pricing, and footer buttons point to `app/build/outputs/apk/debug/app-debug.apk`, which is not included in this directory. Fix by either updating those links to `NEEWICK.apk` or placing the debug APK at that path.
- **Dormant preview code.** `script.js` includes handlers for a live card customizer (`#wishInput`, `.theme-chip`, `.card-preview`) that are not currently rendered in `index.html`. The "Try the card preview" / "Make a preview" links currently scroll to the static prototype image (`#demo`).

## Support

The site lists support as "contact the person who shared this APK." There is no backend, analytics, or account system — everything runs locally in the browser and on the device.
