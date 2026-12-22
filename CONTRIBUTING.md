# Contributing to VoyageAI

Thank you for your interest in contributing to VoyageAI! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/your-username/roamai.git
   cd roamai
   ```
3. Add upstream remote:
   ```bash
   git remote add upstream https://github.com/original-owner/roamai.git
   ```
4. Install dependencies:
   ```bash
   pnpm install
   ```

## Development Workflow

### Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
```

Branch naming convention:
- `feature/` - for new features
- `fix/` - for bug fixes
- `docs/` - for documentation
- `refactor/` - for refactoring
- `test/` - for tests

### Making Changes

1. Make your changes in the appropriate package/app
2. Run tests and type checking:
   ```bash
   pnpm type-check
   pnpm lint
   pnpm build
   ```
3. Test locally:
   ```bash
   pnpm dev
   ```

### Commit Guidelines

Write clear, descriptive commit messages:

```
feat(ui): add new Button component variant

- Add outline variant to Button component
- Update component documentation
- Add unit tests for new variant

Closes #123
```

Commit types:
- `feat` - A new feature
- `fix` - A bug fix
- `docs` - Documentation changes
- `style` - Code style changes
- `refactor` - Code refactoring
- `perf` - Performance improvements
- `test` - Test additions/changes
- `chore` - Build, CI, or dependency changes

### Push and Create Pull Request

1. Push your branch:
   ```bash
   git push origin feature/your-feature-name
   ```

2. Create a pull request on GitHub with:
   - Clear title describing the change
   - Description of what and why
   - Link to related issues
   - Screenshots for UI changes

## Code Standards

### TypeScript

- Always use TypeScript for `.ts` and `.tsx` files
- Enable strict mode
- Avoid `any` types
- Use meaningful type names

### React

- Use functional components with hooks
- Avoid prop drilling, use context when needed
- Memoize expensive components
- Keep components focused and small

### Styling

- Use Tailwind CSS utilities
- Follow the established color palette
- Ensure responsive design
- Test on mobile and desktop

### File Organization

- Keep related files together
- Use index files for clean imports
- Organize by feature when possible
- Keep configuration separate

## Testing

- Write tests for new features
- Ensure all tests pass: `pnpm test`
- Aim for >80% code coverage
- Test edge cases

## Documentation

- Update README files for significant changes
- Add JSDoc comments for public APIs
- Include usage examples
- Keep documentation up-to-date

## Pull Request Process

1. Ensure all checks pass
2. Request review from maintainers
3. Address feedback and update PR
4. Once approved, maintainers will merge

## Monorepo Structure

When contributing:

- Keep package dependencies minimal
- Use workspace: prefix for local packages
- Update relevant TypeScript paths
- Test across affected packages

## Questions or Issues?

- Create an issue for bug reports or feature requests
- Join discussions for general questions
- Check existing issues before creating new ones

## Code of Conduct

Please note that this project is released with a Contributor Code of Conduct. By participating in this project you agree to abide by its terms.

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT).

Thank you for contributing to VoyageAI!
