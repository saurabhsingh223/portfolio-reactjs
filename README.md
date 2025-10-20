# 🚀 Saurabh Kumar Singh - Portfolio Website

A modern, elegant, and fully responsive personal portfolio website built with React.js, showcasing my skills, projects, and experience as a Full Stack Developer.

## ✨ Features

- **Modern Dark Theme** - Professional and elegant design with smooth animations
- **Fully Responsive** - Optimized for all devices (mobile, tablet, desktop)
- **Smooth Scrolling** - Seamless navigation between sections
- **Interactive UI** - Engaging animations and hover effects
- **SEO Optimized** - Meta tags and semantic HTML for better search visibility

## 🛠️ Tech Stack

- **Frontend:** React.js 19
- **Build Tool:** Vite
- **Styling:** Pure CSS3 (No frameworks for maximum performance)
- **Fonts:** Google Fonts (Inter)

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## 📸 Adding Your Profile Photo

To add your profile picture to the Hero section:

### Method 1: Using the public folder (Recommended)

1. **Add your photo** to the `public` folder in the root directory
   - Name it `profile.jpg` (or any name you prefer)
   - Recommended size: 400x400px or larger (square aspect ratio)
   - Supported formats: JPG, PNG, WebP

2. **Update Hero.jsx**
   - Open `src/components/Hero.jsx`
   - Find line ~37-40 (the commented img tag)
   - Uncomment the `<img>` tag and comment out the placeholder div:

   ```jsx
   {/* Comment out or remove the placeholder */}
   {/* <div className="image-placeholder">...</div> */}
   
   {/* Uncomment this line */}
   <img src="/profile.jpg" alt="Saurabh Kumar Singh" className="profile-image" />
   ```

### Method 2: Using the src/assets folder

1. **Add your photo** to `src/assets` folder
2. **Import it in Hero.jsx**:
   ```jsx
   import profileImage from '../assets/profile.jpg';
   ```
3. **Use the imported image**:
   ```jsx
   <img src={profileImage} alt="Saurabh Kumar Singh" className="profile-image" />
   ```

## 🎨 Customization

### Colors
The portfolio uses a purple gradient theme. To change colors, update the CSS variables in the component CSS files:
- Primary: `#667eea`
- Secondary: `#764ba2`
- Background: `#0a0a14`

### Content
Update your personal information in these files:
- **Hero Section:** `src/components/Hero.jsx`
- **About Section:** `src/components/About.jsx`
- **Skills:** `src/components/Skills.jsx`
- **Projects:** `src/components/Projects.jsx`
- **Experience:** `src/components/Experience.jsx`
- **Contact:** `src/components/Contact.jsx`

### Project Links
Update GitHub and demo links in `src/components/Projects.jsx`:
```jsx
github: 'https://github.com/yourusername/project-name',
demo: 'https://your-live-demo-url.com',
```

## 📱 Sections

1. **Home/Hero** - Introduction with call-to-action buttons
2. **About** - Personal bio and key information
3. **Skills** - Technical skills organized by category
4. **Projects** - Featured projects with descriptions
5. **Experience** - Work experience and education
6. **Contact** - Contact information and social links

## 🚀 Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

## 📤 Deployment

You can deploy this portfolio to various platforms:

### Netlify
```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

### Vercel
```bash
npm run build
# Connect your GitHub repo to Vercel
```

### GitHub Pages
```bash
npm run build
# Deploy the 'dist' folder to gh-pages branch
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 📧 Contact

- **Email:** sksinghs318@gmail.com
- **GitHub:** [@saurabhsingh223](https://github.com/saurabhsingh223)
- **LinkedIn:** [sksinghs318](https://www.linkedin.com/in/sksinghs318)

## 📄 License

This project is open source and available under the MIT License.

---

**Built with ❤️ by Saurabh Kumar Singh**
