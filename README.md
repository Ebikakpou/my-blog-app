# 📝 My Personal Blog

A full-stack blog application built with React, Django, PostgreSQL, and Docker.

![Tech Stack](https://img.shields.io/badge/React-18.2-blue)
![Django](https://img.shields.io/badge/Django-4.2-green)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14-blue)
![Docker](https://img.shields.io/badge/Docker-Ready-blue)

## 🚀 Features

- ✍️ Create, read, and delete blog posts
- 👤 Author attribution
- 🕐 Timestamps for posts
- 📱 Responsive design
- 🐳 Fully containerized with Docker
- 🔄 RESTful API
- 💾 PostgreSQL database

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI framework
- **Axios** - HTTP client
- **CSS3** - Styling

### Backend
- **Django 4.2** - Web framework
- **Django REST Framework** - API development
- **PostgreSQL 14** - Database

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Nginx** - Web server (production)

## 📋 Prerequisites

- Docker Desktop (version 20.10+)
- Docker Compose (version 2.0+)
- Git

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/my-blog-app.git
cd my-blog-app
```

### 2. Start with Docker Compose
```bash
# Build and start all services
docker-compose up --build

# Or run in background
docker-compose up -d
```

### 3. Access the application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api/posts/
- **Admin Panel**: http://localhost:8000/admin
  - Username: `admin`
  - Password: `admin123`

## 📁 Project Structure
```
my-blog-app/
├── backend/                 # Django backend
│   ├── blog_project/       # Django project settings
│   ├── posts/              # Blog posts app
│   ├── Dockerfile          # Backend container config
│   ├── requirements.txt    # Python dependencies
│   └── manage.py           # Django management script
│
├── frontend/                # React frontend
│   ├── public/             # Static files
│   ├── src/                # React source code
│   │   ├── components/     # React components
│   │   ├── App.js          # Main App component
│   │   └── index.js        # Entry point
│   ├── Dockerfile          # Frontend container config
│   └── package.json        # Node dependencies
│
├── docker-compose.yml       # Multi-container configuration
├── .gitignore              # Git ignore rules
└── README.md               # This file
```

## 🔧 Development

### Running tests
```bash
# Backend tests
docker-compose exec backend python manage.py test

# Frontend tests
docker-compose exec frontend npm test
```

### Creating database migrations
```bash
# After modifying models.py
docker-compose exec backend python manage.py makemigrations
docker-compose exec backend python manage.py migrate
```

### Creating a superuser
```bash
docker-compose exec backend python manage.py createsuperuser
```

### Viewing logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db
```

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/posts/` | List all posts |
| POST | `/api/posts/` | Create a new post |
| GET | `/api/posts/{id}/` | Get a specific post |
| PUT | `/api/posts/{id}/` | Update a post |
| DELETE | `/api/posts/{id}/` | Delete a post |
| GET | `/api/posts/recent/` | Get 5 most recent posts |

### Example API Request
```bash
# Create a new post
curl -X POST http://localhost:8000/api/posts/ \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Post",
    "content": "Hello Docker!",
    "author": "DevOps Engineer"
  }'
```

## 🛑 Stopping the Application
```bash
# Stop all services
docker-compose down

# Stop and remove volumes (deletes database data)
docker-compose down -v
```

## 🐛 Troubleshooting

### Database connection errors
```bash
# Restart the database service
docker-compose restart db

# Check database logs
docker-compose logs db
```

### Frontend not loading
```bash
# Rebuild frontend
docker-compose build frontend
docker-compose up -d frontend
```

### Port already in use
```bash
# Change ports in docker-compose.yml
# For example, change "3000:80" to "3001:80"
```

## 📚 Learning Resources

- [Docker Documentation](https://docs.docker.com/)
- [Django Documentation](https://docs.djangoproject.com/)
- [React Documentation](https://react.dev/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 👤 Author

**Your Name**
- GitHub: [@Ebikakpou](https://github.com/Ebikakpou



**Built with ❤️ using React, Django, PostgreSQL & Docker**