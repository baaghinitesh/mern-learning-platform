# LearningHub - Advanced MERN Learning Platform

A scalable, maintainable, and feature-rich learning management system built with the MERN stack, inspired by Physics Wallah, Unacademy, and Byju's.

## 🚀 Features

### Multi-Role System
- **Students**: Browse courses, enroll, track progress, access learning resources
- **Teachers**: Create and manage courses, track student enrollments
- **Admins**: Full platform management, user management, analytics dashboard

### Course Management
- Complete course creation and management system
- Video lectures with structured curriculum
- Course reviews and ratings
- Featured courses system
- Advanced filtering and search

### Learning Resources
- Hierarchical resource organization (Class → Subject → Topic → Resources)
- PDF/Document management
- Notes and study materials
- Download tracking

### Modern UI/UX
- Responsive design (Mobile, Tablet, Desktop)
- Modern gradient-based design
- Clean and intuitive interface
- Professional educational platform aesthetics

## 🏗️ Architecture

### Backend Structure
```
backend/
├── config/          # Database and configuration files
├── controllers/     # Request handlers
├── models/          # MongoDB schemas
├── routes/          # API endpoints
├── middleware/      # Authentication & authorization
└── server.js        # Entry point
```

### Frontend Structure
```
frontend/
├── src/
│   ├── components/  # Reusable UI components
│   │   └── ui/      # Base UI components (Button, Card, Modal)
│   ├── context/     # React Context (Auth)
│   ├── hooks/       # Custom React hooks
│   ├── pages/       # Page components
│   ├── services/    # API service layers
│   ├── types/       # TypeScript definitions
│   └── utils/       # Helper functions & validators
```

## 🛠️ Technology Stack

### Backend
- **Node.js** & **Express.js** - Server framework
- **MongoDB** & **Mongoose** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router v6** - Routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP client

## 🔧 Setup & Installation

### Prerequisites
- Node.js (v16+)
- MongoDB (v5+)
- npm or yarn

### Environment Variables

**Backend (.env)**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/learning_platform
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
NODE_ENV=development
```

**Frontend (.env)**
```env
VITE_API_URL=http://localhost:5000/api
```

### Installation

1. **Install Backend Dependencies**
```bash
cd backend
npm install
```

2. **Install Frontend Dependencies**
```bash
cd frontend
npm install
```

3. **Start Development Servers**

Backend:
```bash
cd backend
npm start
```

Frontend:
```bash
cd frontend
npm run dev
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/updateprofile` - Update profile
- `PUT /api/auth/updatepassword` - Update password

### Course Endpoints
- `GET /api/courses` - Get all courses (with filters)
- `GET /api/courses/featured` - Get featured courses
- `GET /api/courses/:id` - Get single course
- `POST /api/courses` - Create course (Teacher/Admin)
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course
- `GET /api/courses/instructor/mycourses` - Get instructor's courses

### Resource Endpoints
- `GET /api/resources` - Get all resources (with filters)
- `GET /api/resources/hierarchy` - Get resource hierarchy
- `GET /api/resources/:id` - Get single resource
- `POST /api/resources` - Create resource (Teacher/Admin)
- `PUT /api/resources/:id` - Update resource
- `DELETE /api/resources/:id` - Delete resource

### Enrollment Endpoints
- `POST /api/enrollments/:courseId` - Enroll in course
- `GET /api/enrollments/my-courses` - Get student's enrollments
- `PUT /api/enrollments/:id/progress` - Update progress

### Admin Endpoints
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/courses` - Get all courses

## 🎨 Design Principles

### Scalability
- **Service Layer Pattern**: Separation of API calls from components
- **Custom Hooks**: Reusable business logic
- **Type Safety**: Comprehensive TypeScript definitions
- **Modular Components**: Reusable UI components

### Maintainability
- **Clear File Structure**: Organized by feature/functionality
- **Consistent Naming**: Following best practices
- **Code Documentation**: Inline comments and JSDoc
- **Error Handling**: Centralized error management

### Best Practices
- **DRY Principle**: Avoid code duplication
- **Single Responsibility**: Each module has one purpose
- **Dependency Injection**: Loose coupling between modules
- **Environment Configuration**: Externalized configuration

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control (RBAC)
- Input validation
- SQL injection prevention (MongoDB)
- XSS protection
- CORS configuration

## 📱 Responsive Design

- Mobile-first approach
- Tailwind CSS breakpoints
- Responsive navigation
- Touch-friendly UI elements
- Optimized for all screen sizes

## 🚀 Deployment

### Backend Deployment
1. Set production environment variables
2. Update CORS origins
3. Deploy to service (Heroku, AWS, DigitalOcean)

### Frontend Deployment
1. Build production bundle: `npm run build`
2. Deploy to hosting (Vercel, Netlify, AWS S3)
3. Update API URL in environment

## 🤝 Contributing

This is a learning platform built for educational purposes. Feel free to extend and customize based on your needs.

## 📄 License

MIT License - Feel free to use this project for learning and development.

## 👥 Support

For issues and questions, please create an issue in the repository.

---

**Built with ❤️ using MERN Stack**


Register/Login

Click "Get Started" or "Login"
Demo credentials are shown on login page:
Admin: admin@test.com / admin123
Teacher: teacher@test.com / teacher123
Student: student@test.com / student123
