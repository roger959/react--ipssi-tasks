# React IPSSI Tasks

A full-stack task management application built with React and Symfony.

## Project Structure

This repository contains two main parts:

- **Frontend** (`/react`): React 19 application with Vite
- **Backend** (`/api/api_demo_ipssi`): Symfony API

## Getting Started

### Frontend Setup

```bash
cd react
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173` (or the port shown in the terminal).

### Backend Setup

```bash
cd api/api_demo_ipssi
composer install
# Configure your database in .env file
symfony server:start
```

For more detailed instructions, see the README files in each directory.

## GitHub Copilot

This project is configured to work with GitHub Copilot. To use Copilot with this project:

1. **Install GitHub Copilot**: Make sure you have a GitHub Copilot subscription and the extension installed in your IDE:
   - [VS Code Extension](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot)
   - [JetBrains Plugin](https://plugins.jetbrains.com/plugin/17718-github-copilot)
   - [Other IDEs](https://docs.github.com/en/copilot/using-github-copilot/getting-started-with-github-copilot)

2. **Custom Instructions**: This repository includes custom Copilot instructions in `.github/copilot-instructions.md` that help Copilot understand:
   - The project structure (React frontend + Symfony backend)
   - Coding conventions and best practices
   - Common development commands
   - Authentication patterns (JWT)

3. **Using Copilot**: Once configured, Copilot will:
   - Suggest code completions based on the project context
   - Follow the coding patterns and styles used in the project
   - Understand the React and Symfony frameworks being used
   - Provide context-aware suggestions for both frontend and backend code

## Development

### Frontend Development
- React components are in `/react/src/components` and `/react/src/pages`
- Authentication is managed through `JwtContext`
- Linting: `npm run lint` (in the react directory)

### Backend Development
- Symfony controllers and services are in `/api/api_demo_ipssi/src`
- Tests are in `/api/api_demo_ipssi/tests`
- Run tests: `php bin/phpunit`

## Contributing

When contributing to this project, please:
- Follow the existing code style and patterns
- Run linters before committing
- Write tests for new features
- Use meaningful commit messages

## License

[Add your license information here]
