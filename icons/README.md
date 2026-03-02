# Tablify Icons

This folder should contain the Chrome extension icons in the following sizes:

- **icon16.png** - 16x16 pixels (browser toolbar)
- **icon32.png** - 32x32 pixels (extension menu)
- **icon48.png** - 48x48 pixels (permissions dialog)
- **icon128.png** - 128x128 pixels (Chrome Web Store)

## How to Create Icons

### Option 1: Using an Online Tool
1. Visit [favicon-generator.org](https://www.favicon-generator.org/) or similar
2. Upload your logo/image
3. Generate multiple sizes and download

### Option 2: Using ImageMagick (Command Line)
```bash
convert logo.png -define icon:auto-resize=16,32,48,128 icon.ico
```

### Option 3: Manual Design
Create a simple geometric logo in your design tool (Figma, Photoshop, etc.) and export as PNG in the required sizes.

## Design Tips

- Keep the design simple and bold for small sizes
- Use high contrast colors for visibility
- Avoid text in icons smaller than 48px
- Test visibility at actual sizes
- Use PNG format with transparent background

## File Location

Place all icon files in this directory (`icons/`) with the exact filenames:
- `icons/icon16.png`
- `icons/icon32.png`
- `icons/icon48.png`
- `icons/icon128.png`

The `manifest.json` references these files, so they must be in the correct location.
