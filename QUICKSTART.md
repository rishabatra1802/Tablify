# Tablify - Quick Start Guide

## 🚀 Installation (5 minutes)

### Step 1: Prepare the Icons
The extension needs 4 PNG icon files. You have two options:

**Option A - Quick icons (Online Tool)**
1. Go to [favicon-generator.org](https://www.favicon-generator.org/)
2. Upload a simple logo image
3. Generate PNG icons in sizes: 16, 32, 48, 128
4. Download and place them in the `icons/` folder:
   - `icons/icon16.png`
   - `icons/icon32.png`
   - `icons/icon48.png`
   - `icons/icon128.png`

**Option B - Skip for now (Use placeholder)**
- If you want to test without custom icons, Chrome will use a default icon

### Step 2: Load into Chrome

1. **Open Chrome Extensions**
   - Type `chrome://extensions/` in the address bar or
   - Menu → More tools → Extensions

2. **Enable Developer Mode**
   - Toggle the switch in the top-right corner

3. **Load Unpacked**
   - Click the "Load unpacked" button
   - Navigate to the `Tablify` folder
   - Click "Open"

4. **Verify Installation**
   - You should see the Tablify extension in your extensions list
   - The extension icon appears in your toolbar

## 🎯 Using Tablify

### Auto-Group Tabs
1. Click the **Tablify** icon in your toolbar
2. Click **Auto Group** button
3. All your tabs are now organized by domain!

### Search Tabs
1. In the popup, type in the search box
2. Results filter in real-time

### Cleanup Duplicates
1. Click the **Cleanup** button
2. Duplicate tabs are removed automatically

### View Statistics
The popup shows:
- Total number of open tabs
- Number of groups created

## 📋 Project Structure

```
Tablify/
├── manifest.json          ← Extension configuration (Manifest V3)
├── README.md              ← Full documentation
├── CHANGELOG.md           ← Version history
├── CONTRIBUTING.md        ← Contribution guide
│
├── popup/                 ← Extension popup UI
│   ├── popup.html         ← UI markup
│   ├── popup.css          ← Styling
│   └── popup.js           ← Logic & interactions
│
├── background/            ← Service worker
│   └── background.js      ← Background tasks & API handlers
│
├── icons/                 ← Extension icons
│   ├── icon16.png         ← 16x16 (toolbar)
│   ├── icon32.png         ← 32x32 (menu)
│   ├── icon48.png         ← 48x48 (dialogs)
│   └── icon128.png        ← 128x128 (Chrome Web Store)
│
├── assets/ui/             ← UI components (future)
│
└── storage/               ← Local data
    └── tabGroups.json     ← Saved sessions
```

## 🔧 Features

✅ **Auto-Group by Domain**  
Groups tabs by website domain (github.com, youtube.com, etc.)

✅ **Alphabetic Sorting**  
Tabs are sorted A-Z within each group

✅ **One-Click Cleanup**  
Removes duplicate and inactive tabs instantly

✅ **Search & Filter**  
Find specific tabs or groups quickly

✅ **Save Sessions**  
Persist your grouping configuration

✅ **Modern UI**  
Clean, minimalist design inspired by Tabby

✅ **No Tracking**  
100% local storage, no external data collection

## ⚙️ Configuration

Settings are stored locally and currently include:
- **Group Threshold**: Minimum 2 tabs needed to form a group
- **Auto-Cleanup**: Disabled by default (enable in settings panel - coming soon)
- **Excluded Domains**: chrome://, about:, newtab

To modify, edit the `CONFIG` object in `popup/popup.js`

## 🐛 Troubleshooting

### Extension doesn't appear
- Make sure Developer Mode is enabled
- Try refreshing (`chrome://extensions/`)

### Auto-Group not working
- Check you have multiple tabs open
- Ensure tabs are from different domains
- Open DevTools (F12) and check console for errors

### Cleanup doesn't find duplicates
- Must have exact same URL (not just similar)
- Check if tabs are from different windows

### Icons don't show
- Add the 4 PNG files to the `icons/` folder
- Refresh the extension on chrome://extensions/

## 📚 Next Steps

1. **Customize**: Modify `popup.css` for your color scheme
2. **Features**: Check `CHANGELOG.md` for planned features
3. **Contribute**: See `CONTRIBUTING.md` if you want to help
4. **Icons**: Replace placeholder icons with custom ones
5. **Settings**: Implement the settings panel (currently a stub)

## 📞 Support

- Check [README.md](README.md) for detailed documentation
- Review [CHANGELOG.md](CHANGELOG.md) for version history
- See [CONTRIBUTING.md](CONTRIBUTING.md) for development info

## 🎨 Customization Tips

### Change Colors
Open `popup/popup.css` and modify the `:root` variables:
```css
:root {
    --primary-color: #5c6ac4;      /* Main brand color */
    --secondary-color: #f0f2f5;    /* Light background */
    /* ... more colors ... */
}
```

### Change App Name
Edit `manifest.json`:
```json
"name": "Your Custom Name",
"description": "Your custom description"
```

### Add More Buttons
Edit `popup/popup.html` and add new buttons, then add handlers in `popup/popup.js`

---

**Enjoy using Tablify! Happy organizing! 🎉**

*Questions? Check the README.md for comprehensive documentation.*
