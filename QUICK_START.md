# Full Stack Portfolio - Quick Start Guide

## Prerequisites

- Node.js (v14+)
- MySQL (v8+)
- Git
- npm or yarn

## Project Structure

```
portfolio/
├── client/                 # React Frontend
├── server/                 # Express Backend
├── docker-compose.yml      # Docker setup
├── README.md              # Main documentation
├── BACKEND_SETUP.md       # Backend setup guide
└── FRONTEND_SETUP.md      # Frontend setup guide
```

## 5-Minute Setup

### Step 1: Backend Setup

```bash
cd server
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run dev
```

### Step 2: Create Database

```bash
mysql -u root -p

CREATE DATABASE portfolio_db;
USE portfolio_db;

# Paste SQL from README.md
```

### Step 3: Frontend Setup

```bash
# In a new terminal
cd client
npm install
cp .env.example .env
npm start
```

### Step 4: Visit Application

Open `http://localhost:3000` in your browser!

## Full Deployment Guide

### Backend (Heroku)

```bash
cd server
heroku create your-portfolio-api
heroku addons:create cleardb:ignite
# Set environment variables in Heroku dashboard
git push heroku main
```

### Frontend (Netlify)

```bash
cd client
npm run build
# Connect GitHub to Netlify or drag & drop build folder
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, CSS3 |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Deployment | Netlify (Frontend), Heroku (Backend) |

## Key Features

✅ Responsive Design
✅ Dark Mode Support
✅ Admin Panel Ready
✅ RESTful API
✅ JWT Authentication
✅ Contact Form
✅ Project Management
✅ Skills Showcase
✅ Docker Ready
✅ Production Ready

## API Endpoints Summary

```
AUTH:
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/user/me

PROJECTS:
GET    /api/projects
GET    /api/projects/:id
POST   /api/projects          (Protected)
PUT    /api/projects/:id      (Protected)
DELETE /api/projects/:id      (Protected)

SKILLS:
GET    /api/skills
GET    /api/skills/category/:category
POST   /api/skills            (Protected)
DELETE /api/skills/:id        (Protected)

CONTACT:
POST   /api/contact
GET    /api/contact           (Protected)
PUT    /api/contact/:id       (Protected)
DELETE /api/contact/:id       (Protected)
```

## Development Commands

### Backend
```bash
cd server
npm install      # Install dependencies
npm run dev      # Start with nodemon
npm start        # Start production server
```

### Frontend
```bash
cd client
npm install      # Install dependencies
npm start        # Start development server
npm run build    # Build for production
npm test         # Run tests
```

### Docker
```bash
docker-compose up        # Start all services
docker-compose down      # Stop all services
docker-compose logs      # View logs
```

## Customization Checklist

- [ ] Update portfolio name in navbar
- [ ] Update personal bio in About page
- [ ] Add your projects via admin panel or API
- [ ] Update skills via admin panel or API
- [ ] Change color scheme in CSS
- [ ] Update social media links in footer
- [ ] Update contact email destination
- [ ] Change favicon and title
- [ ] Add your projects screenshots
- [ ] Update meta tags for SEO

## Database Schema

### Users Table
```sql
id, username, email, password, created_at
```

### Projects Table
```sql
id, title, description, image_url, project_url, github_url, technologies, created_at, updated_at
```

### Skills Table
```sql
id, category, skill_name, proficiency, created_at
```

### Contact Messages Table
```sql
id, name, email, subject, message, status, created_at
```

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Port already in use | Change port in .env or kill process |
| MySQL connection error | Check credentials and database exists |
| CORS error | Update FRONTEND_URL in backend .env |
| API not responding | Ensure backend is running on correct port |
| Build fails | Delete node_modules and reinstall |

## Next Steps

1. **Add Admin Panel**: Create protected admin routes for managing projects/skills
2. **Add Blog**: Implement blog functionality with categories and search
3. **Add Comments**: Allow visitors to comment on projects
4. **SEO**: Add meta tags and sitemap
5. **Analytics**: Integrate Google Analytics
6. **Email**: Setup email notifications for contact forms
7. **Image Upload**: Implement file upload for projects
8. **Performance**: Add caching and optimization

## Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MySQL Documentation](https://dev.mysql.com/doc)
- [Netlify Docs](https://docs.netlify.com)
- [Heroku Docs](https://devcenter.heroku.com)

## Support

For issues or questions:
1. Check the README.md
2. Review BACKEND_SETUP.md or FRONTEND_SETUP.md
3. Check error messages in console/terminal
4. Review browser DevTools

## License

MIT License - Feel free to use for your portfolio!

---

**Happy Building! 🚀**
