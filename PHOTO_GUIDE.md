# 📸 Quick Guide: Adding Your Profile Photo

## Easiest Method (Recommended)

### Step 1: Prepare Your Photo
- Use a professional photo (headshot or professional picture)
- Recommended size: **400x400 pixels** or larger
- Square aspect ratio works best
- Formats: JPG, PNG, or WebP

### Step 2: Add Photo to Project
1. Save your photo file
2. Rename it to `profile.jpg` (or `profile.png`)
3. Place it in the **`public`** folder at the root of your project

Your folder structure should look like:
```
personal-website/
├── public/
│   ├── profile.jpg  ← Your photo here!
│   └── vite.svg
├── src/
└── ...
```

### Step 3: Update Hero Component

Open the file: **`src/components/Hero.jsx`**

Find this section (around line 35-42):

```jsx
<div className="image-placeholder">
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    ...
  </svg>
  <p className="placeholder-text">Add your photo here</p>
</div>
{/* Uncomment and use this img tag when you add your photo */}
{/* <img src="/profile.jpg" alt="Saurabh Kumar Singh" className="profile-image" /> */}
```

**Change it to:**

```jsx
{/* <div className="image-placeholder">
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    ...
  </svg>
  <p className="placeholder-text">Add your photo here</p>
</div> */}
{/* Uncomment and use this img tag when you add your photo */}
<img src="/profile.jpg" alt="Saurabh Kumar Singh" className="profile-image" />
```

### Step 4: Save and Refresh
- Save the file
- Your browser should automatically refresh
- Your photo will now appear in the Hero section! 🎉

---

## Alternative Method: Using src/assets

If you prefer to keep images in the src folder:

1. Place your photo in `src/assets/profile.jpg`
2. At the top of `Hero.jsx`, add:
   ```jsx
   import profileImage from '../assets/profile.jpg';
   ```
3. Use it in the img tag:
   ```jsx
   <img src={profileImage} alt="Saurabh Kumar Singh" className="profile-image" />
   ```

---

## Tips for Best Results

✅ **DO:**
- Use a high-quality, professional photo
- Ensure good lighting
- Use a clean background or blur it
- Smile and look approachable
- Crop to focus on your face/upper body

❌ **DON'T:**
- Use low-resolution or blurry images
- Use casual/party photos
- Use photos with distracting backgrounds
- Use photos where you're too far away

---

## Need Help?

If your photo doesn't appear:
1. Check the file name matches exactly (case-sensitive)
2. Make sure the file is in the correct folder
3. Clear your browser cache (Ctrl+Shift+R or Cmd+Shift+R)
4. Check the browser console for errors (F12)

---

**Your portfolio looks amazing! 🚀**
