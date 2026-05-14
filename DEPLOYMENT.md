# Deployment Guide

Complete deployment guide for your full-stack portfolio application.

## Table of Contents

1. [Netlify (Frontend)](#netlify-frontend)
2. [Heroku (Backend)](#heroku-backend)
3. [Alternative Platforms](#alternative-platforms)
4. [Environment Variables](#environment-variables)
5. [Custom Domain](#custom-domain)
6. [SSL Certificate](#ssl-certificate)
7. [Monitoring](#monitoring)
8. [Troubleshooting](#troubleshooting)

---

## Netlify (Frontend)

### Method 1: GitHub Integration (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Visit [netlify.com](https://app.netlify.com)
   - Click "New site from Git"
   - Select GitHub and authorize
   - Choose your repository
   - Select branch: `main`

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `build`
   - Click "Deploy site"

4. **Add Environment Variables**
   - Go to Site settings → Build & deploy → Environment
   - Add `REACT_APP_API_URL`: `https://your-api.herokuapp.com`

5. **Domain Setup**
   - Change site name to desired subdomain
   - Or connect custom domain

### Method 2: Netlify CLI

```bash
# Install CLI
npm install -g netlify-cli

# Login
netlify login

# Navigate to frontend
cd client

# Deploy
npm run build
netlify deploy --prod --dir=build
```

### Method 3: Drag & Drop

1. Build: `npm run build`
2. Go to [app.netlify.com](https://app.netlify.com)
3. Drag and drop the `build` folder
4. Wait for deployment

### Netlify Configuration File

Already included in `client/netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## Heroku (Backend)

### Prerequisites

1. **Create Heroku Account**
   - Visit [heroku.com](https://www.heroku.com)
   - Sign up for free account

2. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   heroku login
   ```

### Deployment Steps

1. **Create Heroku App**
   ```bash
   cd server
   heroku create your-portfolio-api
   ```

2. **Add MySQL Database**
   ```bash
   heroku addons:create cleardb:ignite
   heroku config | grep CLEARDB_DATABASE_URL
   ```

3. **Add Environment Variables**
   ```bash
   # Extract credentials from CLEARDB_DATABASE_URL
   # Format: mysql://username:password@host/database
   
   heroku config:set DB_HOST=host.cleardb.com
   heroku config:set DB_USER=username
   heroku config:set DB_PASSWORD=password
   heroku config:set DB_NAME=database
   heroku config:set JWT_SECRET=your_secure_secret_key
   heroku config:set NODE_ENV=production
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

5. **View Logs**
   ```bash
   heroku logs --tail
   ```

### Connect to Netlify

After deploying backend:

1. Get your Heroku app URL:
   ```bash
   heroku apps:info
   ```

2. Update Netlify environment variable:
   - `REACT_APP_API_URL`: `https://your-portfolio-api.herokuapp.com`

---

## Alternative Platforms

### Railway.app

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Select repository
4. Add MySQL plugin
5. Configure environment variables
6. Deploy

### Render.com

1. Visit [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect GitHub
4. Select repository
5. Fill in deployment details
6. Add MySQL database
7. Deploy

### DigitalOcean

1. Create droplet (Ubuntu 20.04)
2. SSH into server
3. Install Node.js and MySQL
4. Clone repository
5. Install dependencies
6. Set up PM2 for process management
7. Configure Nginx reverse proxy
8. Add SSL with Let's Encrypt

### AWS (EC2 + RDS)

1. Launch EC2 instance
2. Create RDS MySQL instance
3. SSH into EC2
4. Deploy application
5. Use Route 53 for domain

---

## Environment Variables

### Frontend (.env)
```
REACT_APP_API_URL=https://your-api.herokuapp.com
REACT_APP_ENABLE_DARK_MODE=true
```

### Backend (.env)
```
DB_HOST=your-db-host
DB_USER=your-db-user
DB_PASSWORD=your-db-password
DB_NAME=portfolio_db
DB_PORT=3306
JWT_SECRET=secure-random-key
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://your-portfolio.netlify.app
```

---

## Custom Domain

### Netlify Custom Domain

1. In Netlify → Site settings → Domain management
2. Click "Add custom domain"
3. Enter your domain
4. Follow DNS setup instructions
5. Update nameservers at domain registrar

### Heroku Custom Domain

```bash
heroku domains:add www.your-api-domain.com
```

---

## SSL Certificate

### Netlify
- Automatic SSL with Let's Encrypt ✅

### Heroku with Custom Domain
```bash
heroku certs:auto:enable
```

Or upload your own certificate:
```bash
heroku certs:add server.crt server.key
```

---

## Monitoring

### Netlify Analytics
- Site settings → Analytics → Enable

### Heroku Monitoring
```bash
# View metrics
heroku metrics

# View errors
heroku logs --ps web

# Real-time logs
heroku logs --tail
```

### Uptime Monitoring
- Use services like UptimeRobot
- Monitor https://your-portfolio.netlify.app
- Monitor https://your-api.herokuapp.com/api/health

---

## Performance Optimization

### Frontend (Netlify)
- Minified builds ✅
- Asset compression ✅
- CDN included ✅
- Add cache headers in netlify.toml

### Backend (Heroku)
- Enable gzip compression in Express
- Add caching headers
- Optimize database queries
- Use connection pooling

---

## Continuous Integration/Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Netlify
        uses: netlify/actions/cli@master
        with:
          args: deploy --prod
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
      
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
          heroku_app_name: your-portfolio-api
          heroku_email: your-email@gmail.com
          usedocker: false
```

---

## Backup & Maintenance

### Database Backup (Heroku)

```bash
# Create backup
heroku pg:backups:capture -a your-portfolio-api

# List backups
heroku pg:backups -a your-portfolio-api

# Download backup
heroku pg:backups:download -a your-portfolio-api
```

### Monitoring Logs

```bash
# Frontend errors
# Check Netlify Analytics and Function logs

# Backend errors
heroku logs -n 50  # Last 50 lines
heroku logs --tail  # Real-time logs
```

---

## Troubleshooting

### Frontend

| Issue | Solution |
|-------|----------|
| Blank page | Check browser console for errors, verify API URL |
| API not responding | Update REACT_APP_API_URL, verify backend running |
| Build fails | Clear cache, reinstall node_modules |
| Styling issues | Check CSS file paths, verify assets loading |

### Backend

| Issue | Solution |
|-------|----------|
| Port error | Check Heroku port environment, use process.env.PORT |
| Database connection failed | Verify cleardb credentials, check firewall |
| Build fails | npm install works on Heroku, check Procfile |
| Timeout errors | Increase timeout, optimize queries |

### Database

| Issue | Solution |
|-------|----------|
| Connection limit | Use connection pooling |
| Storage limit | Upgrade Heroku plan or optimize data |
| Backup issues | Use Heroku CLI, check backups list |

---

## Useful Commands

```bash
# Heroku
heroku login
heroku create app-name
heroku config
heroku logs --tail
heroku restart
heroku apps:destroy --app=app-name

# Netlify
netlify login
netlify deploy --prod
netlify open:admin
netlify sites:list
```

---

## Security Checklist

- ✅ SSL/HTTPS enabled
- ✅ Environment variables secured
- ✅ JWT_SECRET strong and unique
- ✅ Database credentials not in code
- ✅ CORS configured properly
- ✅ API rate limiting enabled
- ✅ Input validation implemented
- ✅ SQL injection protection (using parameterized queries)
- ✅ XSS protection enabled
- ✅ CSRF tokens for forms

---

## Post-Deployment

1. **Test All Features**
   - Homepage loads correctly
   - Projects display from database
   - Skills showcase works
   - Contact form submits
   - Dark mode toggles
   - Mobile responsive

2. **Performance Testing**
   - Use Lighthouse in Chrome DevTools
   - Check Netlify Analytics
   - Monitor Heroku metrics

3. **Error Monitoring**
   - Set up Sentry for error tracking
   - Monitor Heroku logs
   - Check Netlify function logs

4. **Custom Domain Setup**
   - Point domain DNS to Netlify
   - Configure Heroku custom domain

5. **Promote Your Portfolio**
   - Share on social media
   - Add to resume
   - Submit to portfolio sites

---

## Getting Help

- Netlify Support: [support.netlify.com](https://support.netlify.com)
- Heroku Help: [help.heroku.com](https://help.heroku.com)
- GitHub Discussions: [github.com/discussions](https://github.com)

---

**Your portfolio is now live! 🚀**
