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
└── NEEWICK.apk         # Android app package (~13 MB, version 1.1, com.wishcards.app)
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

The APK is a debug build of `com.wishcards.app` (version 1.1).

## Card management and sharing

- Open a card from **Saved** or **Gallery** and choose **Edit** to restore its message, colors, template, typography, and alignment.
- Choose **Delete** to remove a saved card after confirmation.
- Open **Settings → Share app** to send the APK through Bluetooth, Quick Share, Xender, or another installed sharing handler. The available options depend on the apps installed on the device.

The current Android version is **1.1**.

## Support

The site lists support as "contact the person who shared this APK." There is no backend, analytics, or account system — everything runs locally in the browser and on the device.
