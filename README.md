# Tablify – Automated Tab Manager Chrome Extension

A lightweight Chrome extension that automatically organizes and groups your browser tabs by domain, helping you declutter and manage your browsing more efficiently.

## Features

✨ **Auto-Grouping**: Automatically group open tabs by domain  
✨ **Smart Sorting**: Alphabetically sort tab groups  
✨ **One-Click Cleanup**: Remove duplicate and inactive tabs  
✨ **Save & Restore**: Persist tab group states across browser sessions  
✨ **Modern UI**: Clean, intuitive popup interface  
✨ **No Distractions**: Local storage only, no external services  

## Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer Mode** (toggle in top-right corner)
4. Click **Load unpacked** and select the `Tablify` folder
5. The Tablify icon will appear in your extension bar

## Usage

### Auto-Group Tabs
1. Click the Tablify icon in your extension bar
2. Click **[Auto Group]** to automatically organize all open tabs
3. Tabs are grouped by domain and sorted alphabetically

### Cleanup Tabs
1. Open the Tablify popup
2. Click **[Cleanup]** to:
   - Remove duplicate tabs
   - Close low-usage tabs (if flagged in settings)

### Restore Saved Sessions
1. Click **[Restore Saved]** to view previous tab group configurations
2. Select a saved session to restore

### Settings
1. Click **[Settings]** to customize:
   - Minimum tabs per group threshold
   - Auto-cleanup toggle
   - Domain exclusions

## Folder Structure

```
Tablify/
├── README.md              # Project documentation
├── manifest.json          # Chrome extension manifest (V3)
├── LICENSE                # MIT License
├── icons/                 # Extension icons
│   ├── icon16.png         # 16x16 icon
│   ├── icon32.png         # 32x32 icon
│   ├── icon48.png         # 48x48 icon
│   └── icon128.png        # 128x128 icon
├── popup/                 # Extension popup UI
│   ├── popup.html         # Popup interface
│   ├── popup.css          # Popup styling
│   └── popup.js           # Popup logic
├── background/            # Service worker
│   └── background.js      # Background tasks & API calls
├── assets/                # Static assets
│   └── ui/                # UI components
└── storage/               # Local storage
    └── tabGroups.json     # Saved tab groups data
```

## API Reference

### Chrome APIs Used

| Feature | API |
|---------|-----|
| Query Tabs | `chrome.tabs.query()` |
| Group Tabs | `chrome.tabs.group()` |
| Manage Groups | `chrome.tabGroups.update()` |
| Local Storage | `chrome.storage.local` |

## Development

### Prerequisites
- Chrome Browser (latest version)
- Basic knowledge of JavaScript, HTML, CSS

### Building
No build process required! This is a pure JavaScript/HTML/CSS extension.

### Testing
1. Make changes to the source files
2. Go to `chrome://extensions/`
3. Click the **Refresh** button on the Tablify extension
4. Open the popup to test your changes

## Future Enhancements

- 🤖 AI-suggested groupings
- 📊 Analytics dashboard
- 🌙 Dark mode
- 📱 Cross-device sync
- 🔔 Notifications for duplicate tabs

## Permissions

Tablify requests the following permissions:

- **tabs**: To query and group browser tabs
- **tabGroups**: To manage Chrome native tab groups
- **storage**: To save tab group configurations locally

**No external data is collected or transmitted.**

## License

MIT License – See [LICENSE](LICENSE) for details.

## Support

Found a bug or have a feature request? Feel free to open an issue or submit feedback.

---

**Made with ❤️ for tab organization enthusiasts**
