# 🎨 Customization Guide

This guide will help you customize your portfolio to make it truly yours!

## 🔗 Updating Project Links

### Location: `src/components/Projects.jsx`

Find the projects array (around line 6) and update the GitHub and demo URLs:

```jsx
const projects = [
  {
    title: 'PixScribe',
    // ... other fields ...
    github: 'https://github.com/saurabhsingh223/pixscribe',  // ← Update this
    demo: 'https://pixscribe.netlify.app',  // ← Update this
  },
  {
    title: 'HomeFixora',
    // ... other fields ...
    github: 'https://github.com/saurabhsingh223/homefixora',  // ← Update this
    demo: 'https://homefixora.vercel.app',  // ← Update this
  }
];
```

**Replace `'#'` with your actual URLs!**

---

## 🎨 Changing Colors

The portfolio uses a purple gradient theme. Here's how to change it:

### Primary Colors
The main colors are defined throughout the CSS files:
- **Primary Purple:** `#667eea`
- **Secondary Purple:** `#764ba2`
- **Background Dark:** `#0a0a14`
- **Background Light:** `#0f0f1e`

### To Change the Theme Color:

**Option 1: Find and Replace**
1. Use your editor's "Find in Files" feature
2. Search for `#667eea` and replace with your primary color
3. Search for `#764ba2` and replace with your secondary color

**Option 2: Manual Update**
Update these files with your preferred colors:
- `src/components/Navbar.css`
- `src/components/Hero.css`
- `src/components/About.css`
- `src/components/Skills.css`
- `src/components/Projects.css`
- `src/components/Experience.css`
- `src/components/Contact.css`
- `src/App.css`

### Popular Color Schemes:

**Blue Theme:**
- Primary: `#3b82f6`
- Secondary: `#1e40af`

**Green Theme:**
- Primary: `#10b981`
- Secondary: `#059669`

**Orange Theme:**
- Primary: `#f97316`
- Secondary: `#ea580c`

**Red Theme:**
- Primary: `#ef4444`
- Secondary: `#dc2626`

---

## ✏️ Updating Content

### Hero Section (`src/components/Hero.jsx`)
```jsx
<h2 className="hero-name">Your Name Here</h2>
<h3 className="hero-title">Your Title</h3>
<p className="hero-description">
  Your custom tagline or description
</p>
```

### About Section (`src/components/About.jsx`)
Update the paragraphs (around line 16-35) with your own story:
```jsx
<p className="about-paragraph">
  Write your own bio here...
</p>
```

Update the stats (around line 38-50):
```jsx
<div className="stat-item">
  <h3 className="stat-number">5+</h3>
  <p className="stat-label">Years Experience</p>
</div>
```

### Skills Section (`src/components/Skills.jsx`)
Add, remove, or modify skills (around line 6):
```jsx
{
  title: 'Frontend',
  icon: '🎨',
  skills: [
    { name: 'React.js', level: 90 },
    { name: 'Vue.js', level: 85 },  // Add new skills
    // Remove skills you don't use
  ]
}
```

### Projects Section (`src/components/Projects.jsx`)
Add more projects by copying the project object structure:
```jsx
{
  title: 'Your New Project',
  description: 'Project description...',
  technologies: ['React', 'Node.js', 'MongoDB'],
  features: [
    'Feature 1',
    'Feature 2',
    'Feature 3',
    'Feature 4'
  ],
  github: 'https://github.com/yourusername/project',
  demo: 'https://your-demo-url.com',
  image: '🚀'  // Use any emoji
}
```

### Experience Section (`src/components/Experience.jsx`)
Add more work experiences or update education (around line 6):
```jsx
{
  role: 'Your Job Title',
  company: 'Company Name',
  duration: 'X Months/Years',
  period: '2024 - Present',
  description: 'Brief description...',
  responsibilities: [
    'Responsibility 1',
    'Responsibility 2',
  ],
  technologies: ['Tech1', 'Tech2']
}
```

### Contact Section (`src/components/Contact.jsx`)
Update your contact information (around line 6):
```jsx
const contactInfo = [
  {
    icon: '📧',
    title: 'Email',
    value: 'your.email@example.com',
    link: 'mailto:your.email@example.com'
  },
  // Add more contact methods
];
```

---

## 🖼️ Adding Project Images

Instead of emojis, you can use real project screenshots:

1. **Add images** to `public/projects/` folder:
   ```
   public/
   ├── projects/
   │   ├── pixscribe.png
   │   ├── homefixora.png
   │   └── ...
   ```

2. **Update Projects.jsx**:
   ```jsx
   {
     title: 'PixScribe',
     // ... other fields ...
     image: '/projects/pixscribe.png'  // Instead of emoji
   }
   ```

3. **Update Projects.jsx rendering** (around line 67):
   ```jsx
   <div className="image-placeholder">
     {project.image.startsWith('/') ? (
       <img src={project.image} alt={project.title} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
     ) : (
       <span className="project-emoji">{project.image}</span>
     )}
   </div>
   ```

---

## 📱 Adding More Social Links

In `src/components/Contact.jsx`, add more social platforms (around line 25):

```jsx
{
  name: 'Twitter',
  icon: (/* Twitter SVG icon */),
  url: 'https://twitter.com/yourusername',
  username: '@yourusername'
},
{
  name: 'Instagram',
  icon: (/* Instagram SVG icon */),
  url: 'https://instagram.com/yourusername',
  username: '@yourusername'
}
```

---

## 🎭 Customizing Animations

### Speed up/slow down animations:
In the CSS files, find animation properties and adjust the duration:

```css
/* Slower animation */
animation: fadeInUp 1.2s ease-out;  /* was 0.8s */

/* Faster animation */
animation: fadeInUp 0.4s ease-out;  /* was 0.8s */
```

### Disable animations:
Remove or comment out the animation properties in CSS files.

---

## 📄 Adding a Resume Download Button

In `src/components/Contact.jsx`, add a resume button:

1. Place your resume PDF in `public/resume.pdf`
2. Add this button in the CTA card:

```jsx
<a href="/resume.pdf" download className="cta-button" style={{marginTop: '1rem'}}>
  Download Resume
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
</a>
```

---

## 🌐 SEO Optimization

Update `index.html` meta tags:

```html
<meta name="description" content="Your custom description" />
<meta name="keywords" content="Your, Keywords, Here" />
<meta property="og:title" content="Your Name - Portfolio" />
<meta property="og:description" content="Your description" />
<meta property="og:image" content="/og-image.jpg" />
```

---

## 💡 Pro Tips

1. **Keep it updated** - Regularly add new projects and skills
2. **Test on mobile** - Always check how it looks on different devices
3. **Get feedback** - Ask friends or colleagues for their opinion
4. **Performance** - Keep images optimized (use WebP format)
5. **Accessibility** - Ensure good color contrast and alt texts

---

**Happy customizing! 🎨**
