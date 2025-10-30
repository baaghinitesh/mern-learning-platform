# Architecture Documentation

## System Overview

LearningHub is built using a modern, scalable, and maintainable architecture that separates concerns and promotes code reusability.

## Architecture Patterns

### 1. **Layered Architecture**

```
┌─────────────────────────────────────┐
│     Presentation Layer (Frontend)   │
│   React + TypeScript + Tailwind     │
└─────────────────────────────────────┘
                  │
                  │ REST API
                  │
┌─────────────────────────────────────┐
│      Application Layer (Backend)    │
│        Express.js + Node.js         │
└─────────────────────────────────────┘
                  │
┌─────────────────────────────────────┐
│       Data Layer (Database)         │
│           MongoDB                   │
└─────────────────────────────────────┘
```

### 2. **Service Layer Pattern**

All API calls are abstracted into service layers:
- `authService` - Authentication operations
- `courseService` - Course operations
- `resourceService` - Learning resource operations
- `enrollmentService` - Enrollment operations
- `adminService` - Admin operations

**Benefits:**
- Centralized API logic
- Easy to test
- Reusable across components
- Easy to modify API endpoints

### 3. **Component-Based Architecture**

```
Components/
├── UI Components (Reusable)
│   ├── Button
│   ├── Card
│   ├── Modal
│   └── LoadingSpinner
├── Feature Components
│   ├── Navbar
│   └── CourseCard
└── Page Components
    ├── Home
    ├── Courses
    └── Dashboards
```

### 4. **Custom Hooks Pattern**

Encapsulates reusable logic:
- `useCourses` - Fetch and manage courses
- `useCourse` - Fetch single course
- `useToast` - Notification system

## Data Flow

### Authentication Flow
```
1. User submits login form
2. Component calls authService.login()
3. Service makes API request with axios
4. Backend validates credentials
5. JWT token generated and returned
6. Token stored in localStorage
7. AuthContext updates user state
8. App redirects to dashboard
```

### Course Enrollment Flow
```
1. Student clicks "Enroll" button
2. enrollmentService.enrollCourse() called
3. Backend validates:
   - User authentication
   - Course availability
   - No duplicate enrollment
4. Enrollment record created
5. Course added to student's enrolled list
6. Frontend updates UI
```

## Security Architecture

### Authentication & Authorization

```
Request → Middleware (auth.js) → Controller
              │
              ├─ Verify JWT token
              ├─ Check user exists
              ├─ Check user active status
              └─ Check role permissions
```

### Role-Based Access Control (RBAC)

| Resource | Student | Teacher | Admin |
|----------|---------|---------|-------|
| View Courses | ✓ | ✓ | ✓ |
| Create Course | ✗ | ✓ | ✓ |
| Delete Any Course | ✗ | ✗ | ✓ |
| View All Users | ✗ | ✗ | ✓ |
| Enroll in Course | ✓ | ✗ | ✗ |

## Database Schema Design

### User Model
```javascript
{
  name: String,
  email: String (unique, indexed),
  password: String (hashed),
  role: Enum['student', 'teacher', 'admin'],
  avatar: String,
  enrolledCourses: [ObjectId] // Ref: Course
}
```

### Course Model
```javascript
{
  title: String,
  description: String,
  instructor: ObjectId, // Ref: User
  category: String,
  level: Enum,
  price: Number,
  curriculum: [{
    title: String,
    lectures: [{
      title: String,
      videoUrl: String,
      resources: []
    }]
  }],
  enrolledStudents: [ObjectId] // Ref: User
}
```

### Resource Model
```javascript
{
  title: String,
  class: String,
  subject: String,
  topic: String,
  resourceType: Enum,
  fileUrl: String,
  uploadedBy: ObjectId // Ref: User
}
```

### Enrollment Model
```javascript
{
  student: ObjectId, // Ref: User
  course: ObjectId, // Ref: Course
  progress: Number (0-100),
  completedLectures: [String],
  purchasePrice: Number,
  status: Enum['active', 'completed', 'cancelled']
}
```

## Scalability Considerations

### 1. **Horizontal Scaling**
- Stateless backend design
- JWT tokens (no session storage)
- Can add multiple backend instances behind load balancer

### 2. **Database Indexing**
```javascript
// Indexes for performance
User: email (unique)
Course: instructor, isPublished, isFeatured
Resource: class, subject, topic (compound index)
Enrollment: student, course (unique compound)
```

### 3. **Caching Strategy** (Future Enhancement)
```
- Redis for session storage
- Cache frequently accessed courses
- Cache user profiles
- Cache resource hierarchy
```

### 4. **API Pagination** (Future Enhancement)
```javascript
GET /api/courses?page=1&limit=10
```

### 5. **File Upload Strategy** (Future Enhancement)
```
- Use cloud storage (AWS S3, Cloudinary)
- Generate signed URLs for secure access
- CDN for faster delivery
```

## Maintainability Features

### 1. **TypeScript Type Safety**
- Comprehensive type definitions in `types/index.ts`
- Compile-time error checking
- Better IDE support

### 2. **Modular Code Organization**
```
Clear separation:
- Services (API calls)
- Utils (Helper functions)
- Hooks (Reusable logic)
- Components (UI)
- Pages (Routes)
```

### 3. **Validation Layer**
- Frontend: validators.ts
- Backend: express-validator
- Consistent error messages

### 4. **Error Handling**
```javascript
// Centralized error handling
api.interceptors.response.use(
  response => response,
  error => {
    // Handle 401, 403, 500, etc.
    return Promise.reject(error);
  }
);
```

## Performance Optimizations

### Frontend
- **Code Splitting**: React.lazy for route-based splitting
- **Memoization**: useMemo, useCallback for expensive operations
- **Image Optimization**: Lazy loading, proper sizing
- **Bundle Size**: Tree shaking with Vite

### Backend
- **Database Queries**: Populate only required fields
- **Middleware**: Compress responses
- **Connection Pooling**: MongoDB connection pool
- **Query Optimization**: Use indexes

## Testing Strategy (Recommended)

### Unit Tests
- Service functions
- Utility functions
- Custom hooks

### Integration Tests
- API endpoints
- Database operations
- Authentication flow

### E2E Tests
- User registration and login
- Course enrollment
- Dashboard navigation

## Deployment Architecture

### Production Setup
```
┌─────────────────┐
│   CDN / Nginx   │ ← Static files (Frontend)
└─────────────────┘
        │
┌─────────────────┐
│  Load Balancer  │
└─────────────────┘
        │
    ┌───┴───┐
    │       │
┌───┴───┐ ┌─┴─────┐
│ API 1 │ │ API 2 │ ← Node.js instances
└───────┘ └───────┘
        │
┌───────────────┐
│  MongoDB      │ ← Replica Set
│  Cluster      │
└───────────────┘
```

## Future Enhancements

### Phase 1: Core Features
- ✓ User management
- ✓ Course management
- ✓ Resource management
- ✓ Enrollment system

### Phase 2: Advanced Features
- [ ] Video streaming integration
- [ ] Real-time chat/discussion forums
- [ ] Assignment submission system
- [ ] Certificate generation

### Phase 3: Analytics
- [ ] Student progress analytics
- [ ] Course performance metrics
- [ ] Revenue analytics
- [ ] Engagement tracking

### Phase 4: AI/ML Features
- [ ] Course recommendations
- [ ] Personalized learning paths
- [ ] AI-powered doubt solving
- [ ] Content suggestions

## Monitoring & Logging (Recommended)

### Application Monitoring
- Use tools like PM2, New Relic, or DataDog
- Track API response times
- Monitor error rates
- Set up alerts

### Logging Strategy
```javascript
// Structured logging
logger.info('User enrolled', {
  userId: user.id,
  courseId: course.id,
  timestamp: Date.now()
});
```

## Conclusion

This architecture is designed to be:
- **Scalable**: Can handle growing user base
- **Maintainable**: Clear structure and separation of concerns
- **Testable**: Modular design enables easy testing
- **Extensible**: Easy to add new features
- **Secure**: Multiple layers of security
- **Performant**: Optimized for speed

The codebase follows industry best practices and modern development patterns, making it suitable for both learning and production use.
