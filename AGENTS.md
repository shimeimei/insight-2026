# Agent Guidelines for insight-2026

## Project Overview

This is a Node.js project using CommonJS modules. The project is in its early stages with minimal configuration.

## Commands

### Running the Project
```bash
npm start        # Start the application
npm run dev      # Start in development mode with hot reload
```

### Building
```bash
npm run build    # Build for production
```

### Testing
```bash
npm test         # Run all tests
npm test -- --single-run    # Run tests once (for CI)
npx jest --testNamePattern="specific test"    # Run a single test
npx vitest run -t "test name"    # Run single test with Vitest
```

### Linting & Type Checking
```bash
npm run lint     # Run ESLint
npm run lintfix  # Run ESLint with auto-fix
npm run format   # Run Prettier formatting check
npm run formatfix # Fix formatting with Prettier
npm run typecheck # Run TypeScript type checking
```

### Code Style

#### General Principles
- Write clean, readable, and maintainable code
- Keep functions small and focused (single responsibility)
- Use meaningful variable and function names
- Prefer explicit over implicit

#### Formatting
- Use 2 spaces for indentation
- Use single quotes for strings (except when string contains single quotes)
- Always use semicolons
- Maximum line length: 100 characters
- Add trailing commas where appropriate

#### Imports
- Order imports as: built-in modules → external packages → local modules
- Group imports by type with blank lines between groups
- Use absolute imports when possible
- Avoid barrel exports (* from index files) unless necessary

```javascript
// Correct import order
const fs = require('fs');
const path = require('path');

const express = require('express');

const { AppError } = require('./errors');
const logger = require('./utils/logger');
```

#### Naming Conventions
- **Variables/functions**: camelCase (e.g., `userName`, `getData`)
- **Classes**: PascalCase (e.g., `UserService`, `DataParser`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_RETRIES`, `API_BASE_URL`)
- **Files**: kebab-case for utilities, PascalCase for components/classes
- **Booleans**: Use `is`, `has`, `should` prefixes (e.g., `isActive`, `hasPermission`)

#### Types
- Use TypeScript for new code
- Avoid `any` type - use `unknown` if type is truly unknown
- Use explicit return types for functions
- Prefer interfaces over types for object shapes
- Use strict null checking

```typescript
// Good type examples
interface User {
  id: string;
  name: string;
  email: string;
  isActive: boolean;
}

function getUserById(id: string): User | null {
  // ...
}

function processData(data: unknown): string {
  if (typeof data !== 'string') {
    throw new Error('Invalid data');
  }
  return data.toUpperCase();
}
```

#### Error Handling
- Use custom error classes extending Error or AppError
- Handle errors at the appropriate level (don't swallow errors)
- Log errors with appropriate context
- Return meaningful error messages to users (don't expose internals)

```javascript
// Custom error example
class AppError extends Error {
  constructor(message, statusCode, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }
}

// Usage
if (!user) {
  throw new AppError('User not found', 404);
}
```

#### Async Code
- Always handle promise rejections
- Use async/await over raw promises
- Use try/catch for async operations that may throw
- Prefer Promise.all over sequential awaits when possible

```javascript
// Good async patterns
async function fetchData() {
  try {
    const [users, posts] = await Promise.all([
      getUsers(),
      getPosts()
    ]);
    return { users, posts };
  } catch (error) {
    logger.error('Failed to fetch data', { error });
    throw new AppError('Failed to fetch data', 500);
  }
}
```

#### Testing
- Write tests for all business logic
- Use descriptive test names that explain what is being tested
- Follow AAA pattern: Arrange, Act, Assert
- Mock external dependencies
- Aim for meaningful test coverage (focus on critical paths)

```javascript
describe('UserService', () => {
  describe('getUserById', () => {
    it('should return user when user exists', async () => {
      // Arrange
      const mockUser = { id: '1', name: 'Test User' };
      jest.spyOn(userRepo, 'findById').mockResolvedValue(mockUser);

      // Act
      const result = await userService.getUserById('1');

      // Assert
      expect(result).toEqual(mockUser);
    });

    it('should throw error when user not found', async () => {
      // Arrange
      jest.spyOn(userRepo, 'findById').mockResolvedValue(null);

      // Act & Assert
      await expect(userService.getUserById('999'))
        .rejects.toThrow(AppError);
    });
  });
});
```

## Git Workflow

1. Create a new branch for each feature/fix: `feature/add-user-auth` or `fix/login-error`
2. Write clear commit messages: `add user authentication` not `fix stuff`
3. Run lint and tests before committing
4. Create pull requests for review before merging

## File Structure

```
src/
├── index.js          # Entry point
├── config/           # Configuration files
├── controllers/      # Route handlers
├── services/         # Business logic
├── models/           # Data models
├── utils/            # Utility functions
├── middleware/      # Express middleware
├── errors/          # Custom error classes
└── routes/          # Route definitions
tests/
├── unit/             # Unit tests
└── integration/     # Integration tests
```

## Additional Notes

- Keep dependencies minimal - avoid adding packages unless necessary
- Document complex business logic with comments
- Use environment variables for configuration (create .env.example)
- Never commit secrets or credentials
