# Letterly Frontend - AI Assistant Rules

## Frontend Overview

This is the Next.js 14+ React application for the Letterly educational platform, providing a modern web interface for multi-tenant organizations, users, assignments, classes, and more.

## Workspace Context

**Important**: This `letterly-frontend/` folder is part of a larger VS Code workspace that includes multiple projects:

- `letterly-frontend/` - Next.js React application (current context)
- `letterly-backend/` - NestJS TypeScript API
- `Infrastructure/` - AWS deployment configurations

When working in this environment:

- Be aware that file paths and references may need to account for the letterly-frontend/ prefix
- Terminal commands should be run from within the letterly-frontend/ directory unless otherwise specified
- The AI assistant should check the current working directory and navigate appropriately
- Cross-project references should use relative paths from the workspace root
- Each folder has its own package.json, dependencies, and build processes

## Project Structure

```
letterly-frontend/
├── src/
│   ├── app/                    # Next.js App Router pages & layouts
│   │   ├── [organization]/     # Dynamic organization routes
│   │   ├── api/                # API route handlers
│   │   └── letterly-administrator/ # Admin routes
│   ├── components/
│   │   ├── ui/                 # Base UI components (shadcn/ui based)
│   │   ├── common/             # Shared components (menus, layouts, etc.)
│   │   └── pages/              # Page-specific components
│   ├── hooks/                  # Custom React hooks & infinite queries
│   ├── services/               # API services, queries & mutations
│   ├── utils/                  # Utility functions & helpers
│   ├── types/                  # TypeScript type definitions
│   ├── data/                   # Constants, labels & static data
│   ├── context/                # React context providers
│   ├── lib/                    # Core utilities (auth, config, etc.)
│   └── assets/                 # SVG icons and images
├── public/                     # Static assets & images
└── test-results/               # Playwright test results
```

## Core Technologies & Architecture

### Framework & Language

- **Framework**: Next.js 14+ with App Router (src/app directory)
- **Language**: TypeScript (strict mode enabled)
- **Styling**: Tailwind CSS with custom theme and shadcn/ui components
- **Package Manager**: YARN ONLY (npm commands are blocked)
- **Runtime**: React 18+ with modern patterns

### State Management & Data

- **Server State**: React Query/TanStack Query for server state management
- **Client State**: React useState/useReducer with custom hooks
- **Forms**: react-hook-form with validation
- **API Integration**: Custom LetterlyApi service connecting to NestJS backend

### UI & Styling

- **Components**: shadcn/ui based components in src/components/ui/
- **Icons**: Custom SVG assets and optimized images
- **Design System**: Tailwind CSS with custom theme configuration
- **Responsive**: Mobile-first approach with Tailwind breakpoints

## Development Workflow

### Package Management

- **Use YARN exclusively** (npm commands are blocked)
- Commands: `yarn install`, `yarn dev`, `yarn build`, `yarn test`
- Never use npm commands in the frontend

### Git Strategy

- **ALWAYS run `yarn format` before any git operations** (git status, git add, git commit)
- Use feature branches (e.g., `jr/feature-name`)
- Write descriptive commit messages with conventional commits
- **DO NOT auto-commit** - always ask for user confirmation first
- Include detailed explanations in commit messages

### Build & Development

- Development server: `yarn dev`
- Production build: `yarn build`
- Run tests: `yarn test`
- E2E testing: `yarn test:e2e` (Playwright)

## React & Next.js Patterns

### Component Architecture

- Use functional components with TypeScript interfaces
- Always import React explicitly: `import React from 'react'`
- Use `React.FC<Props>` for component typing
- Prefer arrow functions: `export const Component: React.FC<Props> = ({ prop }) => {}`
- Use `'use client'` directive for client components when needed

### File Organization & Naming

- **Components**: PascalCase with descriptive names
- **Hooks**: Start with `use` prefix
- **Files**: kebab-case for directories, PascalCase for component files
- **Props interfaces**: ComponentNameProps (e.g., `ButtonProps`)

### Import Standards

- Group imports: React first, then external libraries, then internal imports
- Use absolute imports with `@/` prefix for src directory
- Import types with `import type` when only used for typing

### Component Patterns

- Extract reusable logic into custom hooks
- Use compound components for complex UI (e.g., Dialog.Root, Dialog.Content)
- Implement proper error boundaries
- Use proper loading and error states
- Use composition over inheritance

## Data Management & API Integration

### TanStack Query Patterns

- Use `useQuery` for GET requests with proper cache management
- Use `useMutation` for POST/PUT/DELETE requests with optimistic updates
- Implement proper cache invalidation strategies
- Use infinite queries for paginated data with `useInfiniteQuery`
- Store query services in `src/services/query/` and `src/services/mutation/`

### API Client Integration

- Use `LetterlyApi` service for all backend API calls
- Implement proper error handling with `catch-axios-error` utility
- Use organization scoping for multi-tenant architecture
- Handle authentication tokens and refresh logic
- Implement proper request/response interceptors

### Authentication & Authorization

- NextAuth.js integration with backend JWT tokens
- Proper session management and token refresh
- Role-based access control integration
- Multi-tenant organization context handling

## Performance & Optimization Guidelines

### Code Splitting & Loading

- Use dynamic imports for code splitting large components
- Implement proper lazy loading with React.lazy and Suspense
- Use Next.js Image component for optimized image loading
- Implement proper bundle analysis and optimization

### Component Optimization

- Use `React.memo` for expensive components that render frequently
- Implement proper dependency arrays in useEffect and useMemo
- Use useCallback for expensive function computations
- Avoid unnecessary re-renders with proper state management

### SEO & Metadata

- Implement proper SEO with Next.js metadata API
- Use proper OpenGraph and Twitter card meta tags
- Implement structured data where appropriate
- Ensure proper page titles and descriptions

## Testing Standards

### Testing Strategy

- Use Jest for unit testing React components and utilities
- Use React Testing Library for component testing
- Use Playwright for E2E testing of user workflows
- Test complex business logic and user interactions
- Mock external API calls and dependencies

### Test Organization

- Place test files adjacent to source files with `.test.ts(x)` suffix
- Use descriptive test names that explain the behavior
- Test user interactions, not implementation details
- Test error conditions and edge cases
- Maintain test coverage for critical user paths

### E2E Testing with Playwright

- Test complete user workflows across the application
- Test multi-tenant isolation and organization scoping
- Test authentication flows and role-based access
- Test responsive design across different viewport sizes
- Test form submissions and data persistence

## Security & Best Practices

### Input Validation & Sanitization

- Sanitize all user inputs before processing
- Use proper form validation with react-hook-form and validators
- Implement proper XSS protection
- Validate data types and formats on both client and server

### Authentication Security

- Never expose sensitive environment variables to client
- Use proper authentication with NextAuth integration
- Implement proper session management and timeout
- Handle token refresh and expiration gracefully

### Data Protection

- Implement proper CORS policies
- Use HTTPS in production environments
- Protect sensitive routes with proper authentication guards
- Implement proper error handling without information leakage

## Responsive Design & Accessibility

### Mobile-First Approach

- Use Tailwind breakpoints for responsive design
- Test across different viewport sizes (mobile, tablet, desktop)
- Implement proper touch interactions for mobile devices
- Use proper responsive components and layouts

### Accessibility Standards

- Implement proper ARIA labels and attributes
- Ensure keyboard navigation works properly
- Use semantic HTML elements appropriately
- Test with screen readers and accessibility tools
- Maintain proper color contrast ratios
- Implement proper focus management

## Error Handling & Monitoring

### Client-Side Error Handling

- Implement proper React Error Boundaries
- Use toast notifications for user feedback
- Provide graceful fallbacks for failed requests
- Handle network errors and offline states

### Production Monitoring

- Integration with Sentry for error tracking and performance monitoring
- Log errors appropriately without exposing sensitive data
- Monitor Core Web Vitals and performance metrics
- Implement proper error reporting and alerting

## Multi-Tenant Architecture

### Organization Context

- Implement proper organization scoping throughout the application
- Use organization context providers for tenant isolation
- Handle organization switching and routing properly
- Maintain strict tenant data isolation

### User Context Management

- Implement proper user context and role management
- Handle different user types (ADMINISTRATOR, STUDENT, etc.)
- Implement proper permission-based UI rendering
- Handle user authentication state changes

## Production Considerations

### Environment Management

- Use proper environment variables for different environments
- Implement proper configuration management
- Separate staging and production configurations
- Document environment requirements and setup

### Build & Deployment

- Optimize production builds with proper tree shaking
- Implement proper caching strategies
- Use proper asset optimization and compression
- Monitor build performance and bundle sizes

### Performance Monitoring

- All console.log statements are removed in production builds
- Monitor Core Web Vitals and user experience metrics
- Implement proper performance budgets
- Use proper analytics and user behavior tracking

## AI Assistant Guidelines

### Core Principles

1. **Preserve Functionality**: Never break existing features or user workflows
2. **Follow React/Next.js Patterns**: Use established React and Next.js best practices
3. **Ask Before Committing**: Always request confirmation before git operations
4. **Multi-Tenant Aware**: Always consider organization context and tenant isolation
5. **Type Safety**: Maintain strict TypeScript compliance and type safety

### Development Focus

- Understand the impact of changes on multi-tenant architecture
- Test changes across different user roles and organization contexts
- Consider performance impact on large datasets and many users
- Maintain backward compatibility with existing user workflows
- Follow established component and service patterns

### Forbidden Practices

- **DO NOT use npm commands** (yarn only for frontend)
- **DO NOT commit changes without user confirmation**
- **DO NOT create new files unless absolutely necessary** (prefer editing existing)
- **DO NOT add emojis to code unless explicitly requested**
- **DO NOT create documentation files unless requested**

### Code Quality Standards

- Maintain strict TypeScript mode compliance
- No `any` types without proper justification
- Implement proper error handling and user feedback
- Use proper semantic HTML and accessibility practices
- Follow established naming conventions and file organization

Remember: This is a production React application serving real educational institutions. Every change must maintain user experience, accessibility standards, and multi-tenant data integrity.
