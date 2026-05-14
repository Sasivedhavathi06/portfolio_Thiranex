# Full-Stack Personal Portfolio Website

A professional portfolio website built with React, Node.js/Express, and MySQL.

## Project Overview

This full-stack portfolio showcases projects and skills with a modern, responsive design. It demonstrates integration of frontend, backend, and database technologies.

## Tech Stack

- **Frontend**: React.js, CSS3, Axios
- **Backend**: Node.js, Express.js, JWT for authentication
- **Database**: MySQL
- **Deployment**: Netlify (Frontend), Heroku/Custom Server (Backend)
- **Tools**: Git, npm, Docker (optional)

## Project Structure

```
portfolio/
├── client/              # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env.example
├── server/              # Express backend
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── docker-compose.yml   # Docker setup
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v8 or higher)
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   cp .env.example .env
   # Update .env with your MySQL credentials
   npm run dev
   ```

3. **Setup Frontend**
   ```bash
   cd ../client
   npm install
   cp .env.example .env
   # Update .env with backend API URL
   npm start
   ```

## Features

### Frontend
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Project showcase with filtering
- ✅ Skills section
- ✅ Contact form
- ✅ Blog/Articles section (optional)
- ✅ Dark mode toggle

### Backend
- ✅ RESTful API endpoints
- ✅ Project CRUD operations
- ✅ Contact form submission
- ✅ JWT authentication (for admin panel)
- ✅ Error handling middleware
- ✅ CORS enabled

### Database
- ✅ Projects table
- ✅ Skills table
- ✅ Contact messages table
- ✅ Users table (for admin)

## Database Setup

### Create Database and Tables

```sql
-- Create database
CREATE DATABASE portfolio_db;
USE portfolio_db;

-- Users table
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Projects table
CREATE TABLE projects (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image_url VARCHAR(500),
  project_url VARCHAR(500),
  github_url VARCHAR(500),
  technologies VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Skills table
CREATE TABLE skills (
  id INT PRIMARY KEY AUTO_INCREMENT,
  category VARCHAR(100) NOT NULL,
  skill_name VARCHAR(100) NOT NULL,
  proficiency VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact Messages table
CREATE TABLE contact_messages (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create new project (admin)
- `PUT /api/projects/:id` - Update project (admin)
- `DELETE /api/projects/:id` - Delete project (admin)

### Skills
- `GET /api/skills` - Get all skills
- `POST /api/skills` - Add skill (admin)
- `DELETE /api/skills/:id` - Delete skill (admin)

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (admin)

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

## Deployment

### Frontend Deployment (Netlify)

1. Build the React app:
   ```bash
   cd client
   npm run build
   ```

2. Deploy to Netlify:
   - Connect your GitHub repository to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `build`
   - Add environment variables in Netlify dashboard

3. Or use Netlify CLI:
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod
   ```

### Backend Deployment (Heroku)

1. Install Heroku CLI and login:
   ```bash
   heroku login
   ```

2. Create a new Heroku app:
   ```bash
   heroku create your-portfolio-api
   ```

3. Add MySQL database:
   ```bash
   heroku addons:create cleardb:ignite
   ```

4. Set environment variables:
   ```bash
   heroku config:set DB_HOST=your_db_host
   heroku config:set DB_USER=your_db_user
   heroku config:set DB_PASSWORD=your_db_password
   heroku config:set JWT_SECRET=your_jwt_secret
   ```

5. Deploy:
   ```bash
   git push heroku main
   ```

## Environment Variables

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_API_URL_PROD=https://your-api.herokuapp.com
```

### Backend (.env)
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=portfolio_db
DB_PORT=3306
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=development
```

## Development

### Running Both Frontend and Backend

Terminal 1 (Backend):
```bash
cd server
npm run dev
```

Terminal 2 (Frontend):
```bash
cd client
npm start
```

Backend runs on `http://localhost:5000`
Frontend runs on `http://localhost:3000`

## Docker Setup (Optional)

Run the entire stack using Docker:
```bash
docker-compose up
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to the branch
5. Create a Pull Request

## Future Enhancements

- [ ] Add blog/articles section
- [ ] Implement comments on projects
- [ ] Add analytics
- [ ] SEO optimization
- [ ] Performance optimization
- [ ] Add GitHub API integration
- [ ] Email notifications
- [ ] Admin dashboard

## License

MIT License - feel free to use this for your portfolio!

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ to showcase your projects and skills
