# Ski Rental & Ski School Reservation App

A modern web application for managing ski rental and ski school reservations with customer-facing booking system and admin dashboard.

## 🏔️ Features

### Customer Features
- Multi-page reservation form for ski rentals and ski school
- Modern UI with animations and effects
- Email notifications for booking confirmations
- Real-time availability checking

### Admin Features
- Protected admin dashboard
- Reservation management (view, edit, approve, cancel)
- Filter between ski rental and ski school reservations
- Email notifications for new bookings
- Standard design components for consistency

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Express.js + TypeScript + TypeORM
- **Database**: MySQL
- **Containerization**: Docker + Docker Compose
- **Production**: Kubernetes ready
- **CI/CD**: GitLab CI

### Project Structure
```
ski-reservation-app/
├── frontend/                 # React + TypeScript frontend
├── backend/                  # Express.js + TypeScript backend
├── docker-compose.yml        # Local development setup
├── .gitlab-ci.yml           # CI/CD pipeline
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local development)
- MySQL 8.0+

### Local Development
1. Clone the repository
2. Run `docker-compose up -d` to start all services
3. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - Admin Dashboard: http://localhost:3000/admin

### Production Deployment
- Kubernetes manifests provided in `k8s/` directory
- GitLab CI/CD pipeline configured for automated deployments

## 📁 Detailed Structure

### Backend Structure
```
backend/
├── src/
│   ├── controllers/         # Request handlers
│   ├── models/             # TypeORM entities
│   ├── routes/             # Express routes
│   ├── middleware/         # Custom middleware
│   ├── services/           # Business logic
│   ├── utils/              # Utility functions
│   └── types/              # TypeScript types
├── tests/                  # Unit and integration tests
└── docker/                 # Docker configuration
```

### Frontend Structure
```
frontend/
├── src/
│   ├── components/         # Reusable components
│   ├── pages/             # Page components
│   ├── hooks/             # Custom React hooks
│   ├── services/          # API services
│   ├── types/             # TypeScript types
│   ├── utils/             # Utility functions
│   └── styles/            # Global styles
├── public/                # Static assets
└── docker/                # Docker configuration
```

## 🔐 Security Features
- JWT-based authentication for admin routes
- Input validation and sanitization
- CORS configuration
- Rate limiting
- Secure password hashing

## 🧪 Testing
- Unit tests with Jest
- Integration tests with Supertest
- E2E tests with Playwright
- Test coverage reporting

## 📊 Monitoring & Logging
- Structured logging with Winston
- Health check endpoints
- Error tracking and monitoring

## 🔄 CI/CD Pipeline
- Automated testing on push
- Docker image building
- Deployment to staging/production
- Security scanning

## 📝 API Documentation
- OpenAPI/Swagger documentation
- Postman collection provided
- API versioning strategy

## 🤝 Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License
MIT License - see LICENSE file for details 