# Contributing to Bongo

Thank you for your interest in contributing to Bongo! This document provides guidelines for contributing to the project.

## Development Setup

### Prerequisites
- Node.js 20+
- pnpm 8+
- Go 1.21+
- Python 3.11+
- Docker & Docker Compose
- kubectl (for K8s deployments)

### Quick Start
```bash
# Clone the repository
git clone https://github.com/bongoapp/bongo-superapp.git
cd bongo-superapp

# Install dependencies
pnpm install

# Start infrastructure
docker-compose -f infrastructure/docker-compose.yml up -d

# Run all services in development mode
pnpm dev
```

## Project Structure

```
bongo-superapp/
├── apps/           # Frontend applications
│   ├── web/        # Next.js web app
│   ├── mobile/     # React Native mobile app
│   └── admin/      # Admin dashboard
├── packages/       # Shared packages
│   ├── shared-types/
│   ├── shared-utils/
│   └── ui-components/
├── services/       # Backend microservices
│   ├── api-gateway/
│   ├── auth-service/
│   ├── user-service/
│   ├── feed-service/
│   ├── messaging-service/
│   ├── ai-service/
│   ├── media-service/
│   ├── notification-service/
│   ├── search-service/
│   └── payment-service/
└── infrastructure/ # Docker, K8s, Terraform
```

## Code Standards

### TypeScript/React
- Use TypeScript strict mode
- Follow ESLint and Prettier configurations
- Use functional components with hooks
- Implement proper error boundaries
- Write unit tests for all components

### Go
- Follow Go standard formatting (`gofmt`)
- Use meaningful variable names
- Add comments for exported functions
- Write table-driven tests
- Handle all errors explicitly

### Python
- Follow PEP 8 style guide
- Use type hints
- Write docstrings for all functions
- Use `black` for formatting
- Write pytest tests

## Commit Convention

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Build process or auxiliary tool changes

Examples:
```
feat(auth): add OAuth2 login with Google
fix(feed): resolve infinite scroll loading issue
docs(api): update authentication documentation
```

## Pull Request Process

1. Create a feature branch from `develop`
2. Make your changes with tests
3. Run linting and tests locally
4. Update documentation if needed
5. Submit PR with detailed description
6. Request review from at least 2 team members
7. Address review feedback
8. Merge after approval and CI passes

## Testing

### Unit Tests
```bash
# Frontend
pnpm test

# Go services
cd services/<service> && go test ./...

# Python service
cd services/ai-service && pytest
```

### Integration Tests
```bash
# Start all services
docker-compose -f infrastructure/docker-compose.yml up -d

# Run integration tests
pnpm test:integration
```

## Security

- Never commit secrets or credentials
- Use environment variables for sensitive data
- Follow OWASP guidelines
- Report security issues privately to security@bongo.app

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Respect differing viewpoints

## Questions?

Join our [Discord](https://discord.gg/bongo) or email dev@bongo.app
