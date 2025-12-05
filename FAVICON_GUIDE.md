# 🎨 Adding a Favicon to Your Portfolio

A favicon is the small icon that appears in browser tabs, bookmarks, and mobile home screens. It's essential for a professional look!

## 📁 Quick Setup:

### Step 1: Create Your Favicon
Use one of these free tools:
- [Favicon.io](https://favicon.io/) - Generate from text, image, or emoji
- [RealFaviconGenerator](https://realfavicongenerator.net/) - Comprehensive generator

**Recommended:** Use your initials "SKS" or a simple logo

### Step 2: Add Files to Public Folder
Place these files in `public/`:
```
public/
├── favicon.ico          (16x16, 32x32, 48x48)
├── favicon-16x16.png
├── favicon-32x32.png
├── apple-touch-icon.png (180x180)
└── android-chrome-192x192.png
```

### Step 3: Update index.html
Add these lines in the `<head>` section of `index.html`:

```html
<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
```

## ✅ Done!
Your portfolio will now have a professional favicon in browser tabs!
