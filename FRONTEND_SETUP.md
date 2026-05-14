# Frontend Setup Guide

## Quick Start

### 1. Navigate to Frontend Directory
```bash
cd portfolio/client
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create Environment File
```bash
cp .env.example .env
```

Update `.env` with your backend API URL:
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_API_URL_PROD=https://your-api.herokuapp.com
```

### 4. Start Development Server
```bash
npm start
```

App will open at `http://localhost:3000`

## Project Structure

```
client/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Hero.js
│   │   ├── Projects.js
│   │   ├── Skills.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── About.js
│   │   ├── Projects.js
│   │   └── Contact.js
│   ├── styles/
│   │   └── *.css
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   └── index.js
├── package.json
└── netlify.toml
```

## Features

### Components
- **Navbar**: Navigation with dark mode toggle
- **Hero**: Landing section with call-to-action
- **Projects**: Display projects from backend
- **Skills**: Categorized skills showcase
- **Contact**: Contact form with validation
- **Footer**: Social links and navigation

### Pages
- **Home**: Landing page with hero, projects, and skills
- **About**: Personal bio and statistics
- **Projects**: Dedicated projects showcase page
- **Contact**: Full contact page

### Features
- Dark mode toggle (saved to localStorage)
- Responsive design
- Real-time project and skills loading from API
- Contact form submission
- Dark/light theme support

## Customization

### Update Personal Information
Edit `src/pages/About.js`:
```javascript
<h2>Hi, I'm [Your Name]</h2>
<p>Your bio here...</p>
```

### Update Social Links
Edit `src/components/Footer.js`:
```javascript
<a href="https://github.com/your-username">GitHub</a>
<a href="https://linkedin.com/in/your-profile">LinkedIn</a>
```

### Change Colors
Edit `src/styles/index.css`:
```css
/* Change primary color from #007bff to your color */
```

### Add More Skills via API
```bash
curl -X POST http://localhost:5000/api/skills \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "category": "Frontend",
    "skill_name": "React",
    "proficiency": "Advanced"
  }'
```

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Deployment to Netlify

### Option 1: Connect GitHub Repository

1. Push code to GitHub
2. Go to [Netlify](https://app.netlify.com)
3. Click "New site from Git"
4. Connect your GitHub repo
5. Set build command: `npm run build`
6. Set publish directory: `build`
7. Add environment variables:
   - `REACT_APP_API_URL` = Your backend URL
8. Deploy!

### Option 2: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
npm run build
netlify deploy --prod --dir=build
```

### Option 3: Manual Deploy

```bash
# Build
npm run build

# Drag and drop `build` folder to Netlify
```

## Available Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject (not recommended)
npm eject
```

## API Integration

The `src/services/api.js` file handles all API calls:

```javascript
import { projectAPI, skillAPI, contactAPI, authAPI } from './services/api';

// Get projects
const projects = await projectAPI.getAll();

// Submit contact form
await contactAPI.send(formData);

// Login
const response = await authAPI.login(credentials);
```

## Dark Mode

Automatically implemented with:
- System preference detection
- localStorage persistence
- CSS variable theming
- Toggle button in navbar

## Performance Optimization

- Lazy loading of images
- Optimized CSS and JavaScript
- React.StrictMode for development
- Production build optimization

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Troubleshooting

### API Connection Error
- Ensure backend is running on `http://localhost:5000`
- Check `REACT_APP_API_URL` in `.env`
- Check CORS configuration in backend

### Build Error
```bash
rm -rf node_modules
npm install
npm run build
```

### Port Already in Use
```bash
# Linux/Mac
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## SEO Optimization

To improve SEO, update `public/index.html`:
```html
<meta name="description" content="Your portfolio description">
<meta name="keywords" content="developer, portfolio, web development">
<title>Your Name - Full Stack Developer</title>
```

Or use `react-helmet` package for dynamic meta tags.

## Analytics

Add your analytics code to `public/index.html` or use `react-ga` package:

```bash
npm install react-ga
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| REACT_APP_API_URL | http://localhost:5000 | Backend API URL |
| REACT_APP_API_URL_PROD | https://your-api.herokuapp.com | Production API URL |
| REACT_APP_ENABLE_DARK_MODE | true | Enable dark mode feature |
| REACT_APP_ENABLE_ANIMATIONS | true | Enable CSS animations |
