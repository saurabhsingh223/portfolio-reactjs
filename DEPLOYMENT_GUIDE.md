# 🚀 Deployment Guide

Deploy your portfolio to the web for free! Here are the easiest methods.

---

## 🌐 Method 1: Netlify (Recommended - Easiest)

### Option A: Drag & Drop (No Git Required)

1. **Build your project**
   ```bash
   npm run build
   ```
   This creates a `dist` folder with your production files.

2. **Go to Netlify**
   - Visit [netlify.com](https://netlify.com)
   - Sign up for free (use GitHub, GitLab, or email)

3. **Deploy**
   - Drag and drop the `dist` folder onto Netlify
   - Wait 30 seconds
   - Your site is live! 🎉

4. **Custom Domain (Optional)**
   - Click "Domain settings"
   - Add your custom domain or use the free `.netlify.app` subdomain

### Option B: Connect to GitHub (Automatic Deployments)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Automatic Updates**
   - Every time you push to GitHub, Netlify automatically rebuilds and deploys!

---

## ⚡ Method 2: Vercel (Great for React)

1. **Install Vercel CLI** (optional)
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```
   - Follow the prompts
   - Your site is live!

### Or use Vercel Dashboard:

1. Visit [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel auto-detects Vite settings
6. Click "Deploy"

---

## 📄 Method 3: GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add these lines:
   ```json
   {
     "homepage": "https://yourusername.github.io/portfolio",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/portfolio/'  // Add this line (your repo name)
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to your repo on GitHub
   - Settings → Pages
   - Source: Deploy from branch
   - Branch: gh-pages
   - Save

Your site will be live at: `https://yourusername.github.io/portfolio`

---

## 🔥 Method 4: Firebase Hosting

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase**
   ```bash
   firebase init hosting
   ```
   - Choose "Use an existing project" or create new
   - Public directory: `dist`
   - Single-page app: Yes
   - GitHub integration: Optional

4. **Build and Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

---

## 🌍 Method 5: Render

1. Visit [render.com](https://render.com)
2. Sign up for free
3. Click "New +" → "Static Site"
4. Connect your GitHub repository
5. Settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Create Static Site"

---

## 📋 Pre-Deployment Checklist

Before deploying, make sure:

- ✅ All project links are updated (not '#')
- ✅ Your profile photo is added
- ✅ Contact information is correct
- ✅ All social media links work
- ✅ Test on mobile devices
- ✅ Check for console errors (F12)
- ✅ Run `npm run build` successfully
- ✅ Test the production build locally:
  ```bash
  npm run preview
  ```

---

## 🎯 Custom Domain Setup

### For Netlify:
1. Buy a domain (Namecheap, GoDaddy, Google Domains)
2. In Netlify: Domain settings → Add custom domain
3. Update your domain's DNS settings:
   - Add CNAME record pointing to your Netlify subdomain

### For Vercel:
1. Project settings → Domains
2. Add your domain
3. Follow DNS configuration instructions

---

## 🔧 Troubleshooting

### Build fails?
- Check for console errors
- Make sure all imports are correct
- Run `npm install` to ensure all dependencies are installed

### Site loads but looks broken?
- Check the base URL in `vite.config.js`
- Clear browser cache (Ctrl+Shift+R)
- Check browser console for errors

### Images not loading?
- Make sure images are in the `public` folder
- Use absolute paths: `/image.jpg` not `./image.jpg`
- Check file names (case-sensitive on servers)

---

## 📊 Analytics (Optional)

Add Google Analytics to track visitors:

1. Get your GA tracking ID from [analytics.google.com](https://analytics.google.com)
2. Add to `index.html` in the `<head>`:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```

---

## 🎉 You're Live!

Once deployed, share your portfolio:
- Add it to your GitHub profile README
- Share on LinkedIn
- Add to your resume
- Include in job applications
- Share with your network!

---

**Congratulations on deploying your portfolio! 🚀**

Need help? Check the documentation for your chosen platform or feel free to reach out!
