# 🎯 Getting Started with Your Portfolio

Welcome to your new portfolio website! This guide will help you get up and running quickly.

---

## 🚀 Quick Start (5 Minutes)

### 1. View Your Portfolio Locally

The development server should already be running. If not:

```bash
npm run dev
```

Then open: **http://localhost:5173**

### 2. Add Your Profile Photo

**Easiest way:**
1. Save your photo as `profile.jpg` in the `public` folder
2. Open `src/components/Hero.jsx`
3. Uncomment line 40 (the `<img>` tag)
4. Comment out the placeholder div (lines 33-39)

📖 **Detailed instructions:** See `PHOTO_GUIDE.md`

### 3. Update Project Links

Open `src/components/Projects.jsx` and replace the `'#'` with your actual GitHub and demo URLs:

```jsx
github: 'https://github.com/saurabhsingh223/your-project',
demo: 'https://your-project-demo.com',
```

### 4. Deploy to the Web

**Simplest method (Netlify):**
```bash
npm run build
```
Then drag the `dist` folder to [netlify.com](https://netlify.com)

📖 **Full deployment guide:** See `DEPLOYMENT_GUIDE.md`

---

## 📁 Project Structure

```
personal-website/
├── public/                 # Static files (add your photo here!)
│   └── vite.svg
├── src/
│   ├── components/        # All React components
│   │   ├── Navbar.jsx    # Navigation bar
│   │   ├── Hero.jsx      # Home/Landing section
│   │   ├── About.jsx     # About me section
│   │   ├── Skills.jsx    # Skills showcase
│   │   ├── Projects.jsx  # Projects portfolio
│   │   ├── Experience.jsx # Work & education
│   │   ├── Contact.jsx   # Contact info
│   │   └── *.css         # Component styles
│   ├── App.jsx           # Main app component
│   ├── App.css           # Global styles
│   ├── main.jsx          # Entry point
│   └── index.css         # Base styles
├── index.html            # HTML template
├── package.json          # Dependencies
└── vite.config.js        # Vite configuration
```

---

## 🎨 What's Included

### ✅ Sections
- **Hero** - Eye-catching introduction with CTA buttons
- **About** - Your story and background
- **Skills** - Technical skills organized by category
- **Projects** - Showcase of your work (PixScribe & HomeFixora)
- **Experience** - Work experience and education
- **Contact** - Get in touch section with social links

### ✅ Features
- 🌙 Dark theme with purple gradient accents
- 📱 Fully responsive (mobile, tablet, desktop)
- ✨ Smooth animations and transitions
- 🧭 Smooth scrolling navigation
- ⚡ Fast loading with Vite
- 🎯 SEO optimized

### ✅ Your Information Already Added
- Name: Saurabh Kumar Singh
- Title: Full Stack Developer
- Email: sksinghs318@gmail.com
- GitHub: saurabhsingh223
- LinkedIn: sksinghs318
- Location: Ghaziabad, Delhi NCR
- Education: MCA, 2nd Year, KIET Group of Institutions
- Experience: Frontend Developer Intern at CodeAlpha Technologies

---

## 📝 Common Tasks

### Update Your Bio
📄 File: `src/components/About.jsx` (lines 16-35)

### Add/Remove Skills
📄 File: `src/components/Skills.jsx` (lines 6-50)

### Add More Projects
📄 File: `src/components/Projects.jsx` (lines 6-40)
Copy the project object structure and add your new project

### Change Colors
📄 Files: All `.css` files in `src/components/`
Find and replace:
- `#667eea` (primary purple)
- `#764ba2` (secondary purple)

### Update Social Links
📄 File: `src/components/Contact.jsx` (lines 25-50)

📖 **Detailed customization guide:** See `CUSTOMIZATION_GUIDE.md`

---

## 🛠️ Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

---

## 📚 Documentation Files

Your project includes several helpful guides:

1. **README.md** - Main project documentation
2. **PHOTO_GUIDE.md** - How to add your profile photo
3. **CUSTOMIZATION_GUIDE.md** - Customize colors, content, and more
4. **DEPLOYMENT_GUIDE.md** - Deploy to Netlify, Vercel, GitHub Pages, etc.
5. **GETTING_STARTED.md** - This file!

---

## 🎯 Next Steps

### Immediate (Do Now)
- [ ] Add your profile photo
- [ ] Update project GitHub/demo links
- [ ] Test on mobile device
- [ ] Check all sections for accuracy

### Soon (This Week)
- [ ] Add real project screenshots
- [ ] Update skills if needed
- [ ] Add your resume PDF
- [ ] Deploy to Netlify/Vercel

### Later (Optional)
- [ ] Buy a custom domain
- [ ] Add Google Analytics
- [ ] Add a blog section
- [ ] Add more projects as you build them

---

## 💡 Tips for Success

1. **Keep it updated** - Add new projects and skills regularly
2. **Quality over quantity** - Showcase your best work
3. **Mobile-first** - Most visitors will view on mobile
4. **Fast loading** - Optimize images (use WebP format)
5. **Professional** - Proofread all content
6. **Unique** - Customize colors and content to stand out

---

## 🆘 Need Help?

### Common Issues

**Port already in use?**
```bash
# Kill the process and restart
npm run dev -- --port 3000
```

**Build errors?**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**Styles not updating?**
- Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Clear browser cache

### Resources
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [MDN Web Docs](https://developer.mozilla.org)

---

## 🎉 You're All Set!

Your portfolio is ready to impress! Here's what makes it special:

✨ **Professional design** that stands out
🚀 **Fast performance** that loads instantly  
📱 **Mobile-friendly** that works everywhere
🎨 **Customizable** to match your style
🌐 **Deploy-ready** to go live in minutes

**Now go show the world what you can do!** 💪

---

## 📧 Your Contact Info

Remember to share your portfolio:
- LinkedIn: https://www.linkedin.com/in/sksinghs318
- GitHub: https://github.com/saurabhsingh223
- Email: sksinghs318@gmail.com

**Good luck with your job search and projects! 🚀**
