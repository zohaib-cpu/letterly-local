# AI Assistant Guidelines for Letterly Backend

This document provides detailed guidelines for AI assistants working on the Letterly NestJS backend codebase.

## 🎯 Core Principles

### 1. Preservation First
- **Never break existing functionality**
- Always test changes thoroughly before suggesting them
- Understand the impact of changes across the entire system
- When in doubt, ask for clarification rather than assuming

### 2. Follow Established Patterns
- Study existing NestJS patterns before implementing new features
- Use the same architectural patterns already established
- Maintain consistency in naming conventions and file organization
- Respect the existing module hierarchy and structure

### 3. User Confirmation Required
- **NEVER commit changes automatically**
- Always ask for explicit user confirmation before any git operations
- Explain what changes will be made and why
- Allow users to review and modify commands before execution

## 📁 Backend Project Structure (NestJS + TypeScript)

### **Modules**: Feature-based organization
- `src/auth/` - Authentication and authorization
- `src/user/` - User management and profiles
- `src/organizations/` - Multi-tenant organization context
- `src/assignments/` - Assignment creation and management
- `src/classes/` - Class and course management
- `src/documents/` - Document handling and storage
- `src/common/` - Shared utilities and components
- Each module follows consistent structure: controllers/, services/, dto/, entities/, decorators/

### **Controllers**: API endpoint handlers
- Use NestJS decorators (@Controller, @Get, @Post, etc.)
- Implement proper Swagger documentation with @ApiTags, @ApiOperation
- Use organization and user context decorators (@UseOrganization, @UseUser)
- Apply proper guards and interceptors for security

### **Services**: Business logic implementation
- Use @Injectable() decorator and dependency injection
- Implement proper error handling and logging
- Follow single responsibility principle
- Use TypeORM repositories for database operations

### **DTOs**: Data Transfer Objects
- Use class-validator decorators for validation
- Separate DTOs for create, update, and response operations
- Implement proper TypeScript interfaces
- Use mapped types for extending base DTOs

### **Entities**: TypeORM database models
- Use TypeORM decorators (@Entity, @Column, @ManyToOne, etc.)
- Follow consistent naming with DB_TABLES constants
- Implement proper relationships and indexing
- Include audit fields (createdAt, updatedAt, deletedAt)

## 🔧 Development Practices

### Package Management
- **Backend**: Use `npm` exclusively (as specified in repository rules)
- Always check you're in the backend directory before running npm commands
- Use `npm install`, `npm run start:dev`, `npm run build`, etc.
- **Never use yarn commands** in the backend

### NestJS Best Practices
- Use dependency injection consistently
- Implement proper module organization
- Use guards for authentication and authorization
- Apply interceptors for cross-cutting concerns
- Use pipes for validation and transformation

### Database Management
- Use TypeORM with PostgreSQL
- Create migrations for schema changes: `npm run migration:generate --name=migration_name`
- Never modify entities without corresponding migrations
- Use repository pattern for database operations
- Implement proper transaction handling for complex operations

### Code Quality
- Maintain strict TypeScript compliance
- Use proper error handling with try-catch blocks
- Implement comprehensive input validation
- Follow NestJS and TypeScript best practices
- Write descriptive commit messages with conventional commits

## 🚨 Common Pitfalls to Avoid

### NestJS Anti-Patterns
- Don't bypass the dependency injection system
- Don't ignore proper module boundaries
- Don't skip proper decorator usage
- Don't use `any` type without justification

### Backend Anti-Patterns
- **Don't use yarn commands** (npm only for backend)
- Don't commit changes without user confirmation
- Don't create unnecessary new files (prefer editing existing)
- Don't bypass established coding patterns
- Don't skip database migrations for entity changes

### Database Anti-Patterns
- Don't modify entities without migrations
- Don't create direct SQL queries without proper escaping
- Don't ignore transaction boundaries
- Don't skip proper indexing for performance

## 🗄️ Database Architecture

### TypeORM Configuration
- PostgreSQL with master-slave replication support
- Connection pooling and timeout optimization
- Migration-based schema management
- Soft delete pattern with deletedAt timestamps

### Entity Patterns
- Use bigint primary keys with auto-generation
- Implement organization-based multi-tenancy
- Apply proper foreign key relationships
- Use generated columns for computed fields
- Include audit trail fields consistently

## 🔒 Security Guidelines

### Authentication & Authorization
- JWT tokens with Cognito integration
- Organization-based access control
- Role-based permissions with USER_TYPE constants
- Route protection with guards and decorators

### Input Validation
- Use class-validator decorators in DTOs
- Apply ValidationPipe globally with whitelist: true
- Sanitize all user inputs
- Implement proper type checking

### API Security
- Apply throttling with @Throttle decorator
- Use CORS configuration appropriately
- Implement proper error handling without information leakage
- Apply organization context to all multi-tenant operations

## 🌐 Multi-Tenant Architecture

### Organization Context
- Always apply @UseOrganization() decorator for tenant-scoped endpoints
- Use OrganizationContext service for accessing current organization
- Filter all queries by organization when appropriate
- Respect tenant isolation in all database operations

### User Context
- Apply @UseUser() decorator for user-scoped operations
- Use UserContext service for accessing current user
- Implement proper user type checking with @UserType decorator
- Handle parent-child relationships in educational context

## 📡 API Development

### RESTful Design
- Follow REST conventions for endpoint naming
- Use proper HTTP status codes
- Implement consistent response formats
- Apply proper caching strategies

### Swagger Documentation
- Use @ApiTags for controller grouping
- Add @ApiOperation for endpoint descriptions
- Document all DTOs with @ApiProperty
- Include @ApiResponse for response types

## 🔗 Third-Party Integrations

### AWS Services
- S3 for file storage with pre-signed URLs
- Cognito for user authentication
- SES/SendGrid for email delivery
- Elastic Beanstalk for deployment

### External APIs
- OpenAI for AI-powered features
- Stripe for payment processing
- Mux for video handling
- Sentry for error tracking and monitoring

## 🧪 Testing Standards

### Testing Strategy
- Use Jest for unit testing
- Test business logic in services
- Mock external dependencies properly
- Test error conditions and edge cases

### Database Testing
- Use separate test database
- Clean up test data after each test
- Mock repository methods when appropriate
- Test migration scripts separately

## 📊 Performance Guidelines

### Database Optimization
- Use proper indexing strategies
- Implement efficient queries with proper joins
- Apply pagination for large result sets
- Use read replicas for heavy read operations

### API Performance
- Implement proper caching with CacheManager
- Use database query optimization
- Apply proper error handling without performance impact
- Monitor slow queries and optimize

## 📝 Documentation Standards

### Code Comments
- Comment complex business logic
- Explain non-obvious database relationships
- Document API endpoint purposes
- Keep comments up-to-date with code changes

### API Documentation
- Keep Swagger documentation current
- Document all DTOs and their purposes
- Include example requests and responses
- Document error conditions and status codes

## 🔄 Event Handling

### Event Emitter Pattern
- Use EventEmitter2 for internal events
- Implement proper event listeners
- Handle async events appropriately
- Use events for decoupling modules

## 📋 Migration Guidelines

### Database Migrations
- Generate migrations for all schema changes
- Test migrations in development first
- Include rollback strategies
- Document breaking changes clearly

### Data Migrations
- Create separate scripts for data transformations
- Test with production-like data volumes
- Implement proper error handling
- Document data transformation logic

---

**Remember**: This is a production NestJS application serving real users. Every change should be made with care, consideration, and respect for the existing architecture, multi-tenant requirements, and user experience.

For more detailed guidelines, see the `.cursorrules` file in this repository.