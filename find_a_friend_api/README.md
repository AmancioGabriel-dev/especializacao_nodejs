# Find A Friend API 🐾

A robust RESTful API for pet adoption management, built with modern Node.js technologies and Clean Architecture principles. This project showcases enterprise-level backend development practices, including comprehensive testing, authentication, and database optimization.

## 🚀 Project Overview

Find A Friend is a backend application designed to connect adoption organizations with people looking to adopt pets. The API allows organizations to register pets available for adoption and enables users to search for pets by location and specific characteristics.

### Key Features

- **Organization Management**: Complete CRUD operations for pet adoption organizations
- **Pet Registration**: Organizations can register pets with detailed characteristics
- **Advanced Search**: Filter pets by city and multiple attributes (age, size, energy level, etc.)
- **Secure Authentication**: JWT-based authentication with access and refresh tokens
- **Database Optimization**: Efficient queries with Prisma ORM and PostgreSQL

## 🛠 Tech Stack

### Core Technologies
- **Node.js** - JavaScript runtime
- **TypeScript** - Type-safe development
- **Fastify** - High-performance web framework
- **Prisma ORM** - Modern database toolkit
- **PostgreSQL** - Relational database
- **Vitest** - Next-generation testing framework
- **Docker** - Containerization

### Key Libraries
- **@fastify/jwt** - JWT authentication
- **@fastify/cookie** - Cookie management
- **bcryptjs** - Password hashing
- **zod** - Schema validation
- **supertest** - HTTP testing

## 🏗 Architecture & Design Patterns

This project demonstrates proficiency in software architecture and design patterns:

### Clean Architecture (Onion Architecture)
```
├── Controllers/          # HTTP request handlers
├── Use Cases/           # Business logic layer
├── Repositories/        # Data access layer
└── Entities/           # Business entities (Prisma models)
```

### Applied Design Patterns
- **Repository Pattern**: Abstraction of data persistence
- **Dependency Injection**: Decoupling and testability
- **Factory Pattern**: Use case instantiation
- **Strategy Pattern**: Different implementations (in-memory vs. database repositories)

### SOLID Principles
- **Single Responsibility**: Each class has one well-defined purpose
- **Open/Closed**: Extensible without modifying existing code
- **Liskov Substitution**: Repository interfaces allow swapping implementations
- **Interface Segregation**: Focused, cohesive interfaces
- **Dependency Inversion**: High-level modules don't depend on low-level modules

## 📋 Features Implemented

### Authentication & Authorization
- User registration with encrypted passwords (bcrypt)
- JWT-based authentication (access tokens)
- Refresh token mechanism for session management
- Route-level authentication middleware

### Organization Management
- Create new adoption organizations
- Unique email validation
- Complete address information (CEP, state, city, neighborhood, street)
- Contact information (WhatsApp)

### Pet Management
- Register pets with comprehensive attributes:
  - Basic info (name, description, type)
  - Physical characteristics (age, size)
  - Behavioral traits (energy level, independence level)
  - Environment requirements
  - Adoption status
- View detailed pet information
- List all available pets by city

### Advanced Search & Filtering
- Search pets by city (required)
- Optional filters:
  - Age (young, adult, old)
  - Size (small, medium, big)
  - Energy level (low, medium, high)
  - Independence level (low, medium, high)
  - Environment size (small, medium, large)
  - Type (dog, cat)
- Database-level filtering for optimal performance

## 🧪 Testing Strategy

### Comprehensive Test Coverage
- **Unit Tests**: Business logic validation with in-memory repositories
- **End-to-End Tests**: Complete API flow testing with real database
- **Test Isolation**: Separate database schemas for test environments
- **36 Tests**: 100% passing with full coverage of critical paths

### Test Scenarios
- Valid and invalid input handling
- Authentication and authorization flows
- Data validation with Zod schemas
- Error handling (404, 400, 401, 409)
- Edge cases (null descriptions, default values)
- Concurrent operations

## 🔧 Technical Highlights

### Database Design
- Normalized relational schema
- Proper foreign key relationships
- Enums for standardized values
- UUID primary keys for distributed systems
- Timestamp tracking (createdAt, updatedAt)

### Performance Optimization
- Database-level filtering instead of application-level
- Prisma query optimization
- Efficient data structures

### Security Best Practices
- Password hashing with bcrypt
- JWT token validation
- Secure cookie handling
- Input validation with Zod
- SQL injection prevention (Prisma ORM)

### Code Quality
- TypeScript strict mode
- Consistent code style
- Error handling patterns
- Separation of concerns
- Meaningful naming conventions

## 📁 Project Structure

```
find_a_friend_api/
├── src/
│   ├── @types/              # TypeScript type definitions
│   ├── controllers/         # HTTP request handlers
│   │   ├── orgs/           # Organization endpoints
│   │   │   └── tests/      # E2E tests
│   │   └── pets/           # Pet endpoints
│   │       └── tests/      # E2E tests
│   ├── use-cases/          # Business logic
│   │   ├── factories/      # Use case factories
│   │   └── tests/          # Unit tests
│   ├── repositories/       # Data access layer
│   │   ├── in-memory/      # Test implementations
│   │   └── prisma/         # Production implementations
│   ├── middlewares/        # Authentication middleware
│   └── lib/                # External services (Prisma)
├── prisma/
│   └── schema.prisma       # Database schema
└── vitest.config.e2e.ts    # Test configuration
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Docker (optional)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/find_a_friend_api.git

# Install dependencies
npm install

# Setup database
docker-compose up -d

# Run database migrations
npx prisma migrate dev

# Generate Prisma Client
npx prisma generate

# Start development server
npm run dev
```

### Running Tests

```bash
# Run unit tests
npm run test

# Run E2E tests
npm run test:e2e

# Run all tests
npm test
```

## 🔌 API Endpoints

### Organizations
- `POST /ogrs` - Register new organization
- `POST /session` - Authenticate organization
- `PATCH /token/refresh` - Refresh access token

### Pets
- `POST /pets` - Register new pet (authenticated)
- `GET /pets` - List pets by city with filters
- `GET /pets/:petId` - Get pet details

## 📊 Skills Demonstrated

### Backend Development
✅ RESTful API design
✅ Authentication & Authorization
✅ Database design & optimization
✅ ORM usage (Prisma)
✅ Input validation
✅ Error handling
✅ Security best practices

### Software Architecture
✅ Clean Architecture
✅ SOLID principles
✅ Design patterns
✅ Dependency Injection
✅ Repository pattern
✅ Layered architecture

### Testing
✅ Unit testing
✅ Integration testing
✅ E2E testing
✅ Test isolation
✅ Mocking strategies

### DevOps & Tools
✅ Docker containerization
✅ Database migrations
✅ Environment configuration
✅ TypeScript configuration
✅ Git version control

## 🎯 Learning Outcomes

Through this project, I gained hands-on experience with:

1. **Clean Architecture Implementation**: Learned to structure applications in layers with clear separation of concerns, making code maintainable and testable.

2. **Advanced TypeScript**: Mastered type definitions, interfaces, generics, and type-safe development practices.

3. **Testing Best Practices**: Implemented comprehensive test coverage using Vitest, including unit tests with in-memory repositories and E2E tests with real database interactions.

4. **Database Optimization**: Learned to optimize queries by filtering at the database level using Prisma's query builder.

5. **Authentication & Security**: Implemented JWT-based authentication with refresh tokens, password hashing, and secure session management.

6. **SOLID Principles**: Applied all five SOLID principles in a real-world application, improving code quality and maintainability.

7. **Repository Pattern**: Abstracted data access layer allowing easy swapping between in-memory (tests) and database (production) implementations.

8. **Error Handling**: Implemented robust error handling with appropriate HTTP status codes and validation errors.

## 📈 Future Enhancements

- [ ] Implement pet image upload
- [ ] Add geolocation-based search
- [ ] Create admin panel
- [ ] Add email notifications
- [ ] Implement rate limiting
- [ ] Add API documentation (Swagger)
- [ ] Deploy to production (AWS/Heroku)

## 👨‍💻 Author

**Gabriel Amancio**

Backend Developer specialized in Node.js, TypeScript, and Clean Architecture

- LinkedIn: [linkedin.com/in/gabriel-am%C3%A2ncio-bb97a6333/]https://www.linkedin.com/in/gabriel-am%C3%A2ncio-bb97a6333/)
- GitHub: [@amanciogabrielDev](https://github.com/AmancioGabriel-dev)
- Email: gabrielamanci555@gmail.com

---

⭐ If you found this project interesting, please consider giving it a star!
