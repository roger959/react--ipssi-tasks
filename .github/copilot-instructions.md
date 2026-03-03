# GitHub Copilot Instructions

This repository contains a full-stack application with a React frontend and Symfony API backend.

## Project Structure

### Frontend (`/react`)
- **Framework**: React 19.2.0 with Vite
- **Routing**: React Router 7.13.0
- **Build Tool**: Vite 7.3.1
- **Code Style**: ESLint with React hooks and React refresh plugins
- **File Extensions**: `.jsx` for React components
- **Key Directories**:
  - `src/components/` - Reusable React components
  - `src/pages/` - Page components
  - `src/contexts/` - React contexts (e.g., JwtContext for authentication)

### Backend (`/api/api_demo_ipssi`)
- **Framework**: Symfony (PHP)
- **Database**: Uses Doctrine ORM
- **Testing**: PHPUnit
- **Key Directories**:
  - `src/` - Application source code
  - `config/` - Configuration files
  - `migrations/` - Database migrations
  - `tests/` - Test files

## Coding Guidelines

### React Frontend
- Use functional components with hooks
- Follow the existing ESLint configuration
- Use JSX syntax for components
- Organize components by feature in appropriate directories
- Use the JwtContext for authentication-related functionality
- Component files should use PascalCase naming (e.g., `PageAccueil.jsx`)

### Symfony Backend
- Follow Symfony best practices
- Use dependency injection
- Organize code following Symfony's directory structure
- Write tests for new features using PHPUnit
- Use environment variables for configuration

## Development Commands

### Frontend
```bash
cd react
npm install          # Install dependencies
npm run dev         # Start development server
npm run build       # Build for production
npm run lint        # Run ESLint
```

### Backend
```bash
cd api/api_demo_ipssi
composer install    # Install dependencies
symfony server:start # Start development server (if Symfony CLI is installed)
```

## Authentication
The application uses JWT (JSON Web Tokens) for authentication. The frontend stores and manages JWT tokens through the JwtContext.

## When Suggesting Code
- Respect the existing code style and patterns
- For React components, use the same structure as existing components
- For Symfony code, follow the framework's conventions
- Consider security implications, especially for authentication and API endpoints
- Suggest appropriate error handling
- Include comments only when the code complexity requires explanation
