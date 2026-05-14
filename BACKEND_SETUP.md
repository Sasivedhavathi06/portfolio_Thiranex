# Backend Setup Guide

## Quick Start

### 1. Navigate to Backend Directory
```bash
cd portfolio/server
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create Environment File
```bash
cp .env.example .env
```

Update `.env` with your database credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=portfolio_db
DB_PORT=3306
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

### 4. Create MySQL Database and Tables
```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE portfolio_db;
USE portfolio_db;

# Create tables (see README.md for SQL scripts)
```

### 5. Start Development Server
```bash
npm run dev
```

Server will run on `http://localhost:5000`

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create project (requires auth)
- `PUT /api/projects/:id` - Update project (requires auth)
- `DELETE /api/projects/:id` - Delete project (requires auth)

### Skills
- `GET /api/skills` - Get all skills
- `POST /api/skills` - Add skill (requires auth)
- `DELETE /api/skills/:id` - Delete skill (requires auth)

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get messages (requires auth)
- `PUT /api/contact/:id` - Update message status (requires auth)
- `DELETE /api/contact/:id` - Delete message (requires auth)

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/user/me` - Get current user (requires auth)

## Testing with Postman/cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Project (with token)
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "My Awesome Project",
    "description": "A description of my project",
    "image_url": "https://example.com/image.jpg",
    "project_url": "https://project.com",
    "github_url": "https://github.com/user/repo",
    "technologies": "React, Node.js, MySQL"
  }'
```

## Deployment to Heroku

### 1. Install Heroku CLI
```bash
npm install -g heroku
heroku login
```

### 2. Create Heroku App
```bash
heroku create your-portfolio-api
```

### 3. Add MySQL Database
```bash
heroku addons:create cleardb:ignite
```

### 4. Set Environment Variables
```bash
heroku config:set DB_HOST=your_db_host
heroku config:set DB_USER=your_db_user
heroku config:set DB_PASSWORD=your_db_password
heroku config:set DB_NAME=your_db_name
heroku config:set JWT_SECRET=your_jwt_secret
```

### 5. Deploy
```bash
git push heroku main
```

## Docker Deployment

```bash
docker-compose up
```

This will start MySQL and the backend server together.

## Troubleshooting

### Database Connection Error
- Ensure MySQL is running
- Check database credentials in `.env`
- Verify database exists

### Port Already in Use
```bash
# Change PORT in .env to 5001 or available port
# Or kill process using port 5000
lsof -ti:5000 | xargs kill -9
```

### Module Not Found
```bash
rm -rf node_modules
npm install
```

## Testing

Add these sample projects to test:

```sql
INSERT INTO projects (title, description, technologies) VALUES
('E-Commerce Platform', 'Full-stack e-commerce with React and Node', 'React, Express, MySQL, Stripe'),
('Real-time Chat App', 'WebSocket-based chat application', 'React, Node.js, Socket.io, MongoDB'),
('Task Manager', 'Collaborative task management tool', 'React, Express, PostgreSQL');
```
