# Contributing to InsureChime

Thank you for your interest in contributing to InsureChime! We appreciate your effort to make this project better.

## How to Contribute

### Reporting Bugs
- Check if the bug has already been reported in [Issues](../../issues)
- Use the [Bug Report](./ISSUE_TEMPLATE/bug_report.md) template
- Include detailed steps to reproduce
- Add screenshots/error logs when possible

### Suggesting Features
- Check existing [Feature Requests](../../issues?q=label%3Afeature-request)
- Use the [Feature Request](./ISSUE_TEMPLATE/feature_request.md) template
- Describe the problem and proposed solution
- Provide real-world use cases

### Submitting Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/Insurechime--app.git
   cd Insurechime--app
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the code style guidelines
   - Write clear, descriptive commit messages
   - Keep commits atomic and logical

4. **Test your changes**
   ```bash
   npm run lint      # Check code style
   npm run build     # Build the project
   npm run test      # Run unit tests
   npm run test:e2e  # Run E2E tests
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Use the [Pull Request](./ISSUE_TEMPLATE/pull_request.md) template
   - Link related issues
   - Describe your changes clearly
   - Wait for review and address feedback

## Development Setup

### Prerequisites
- Node.js 18+ and npm
- Git
- Firebase account
- Stripe account

### Installation
```bash
# Install dependencies
npm install

# Create .env file with your configuration
cp .env.example .env

# Start development server
npm run dev
```

### Available Scripts
- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run unit tests
- `npm run test:ui` - Run tests with UI
- `npm run test:e2e` - Run E2E tests
- `npm run lint` - Check code style
- `npm run format` - Format code

## Code Style Guidelines

### General
- Use TypeScript for all new code
- Follow existing code patterns
- Write meaningful variable/function names
- Add comments for complex logic

### Components
- Use functional components with hooks
- Keep components focused and reusable
- Add PropTypes or TypeScript interfaces
- Use CSS Modules for styling

### Services
- Keep business logic in services
- Use consistent error handling
- Document API calls
- Handle loading and error states

### Testing
- Write unit tests for utility functions
- Test components with React Testing Library
- Write E2E tests for critical user flows
- Aim for >80% code coverage

## Commit Messages

Use clear, descriptive commit messages:

```
feat: Add Stripe payment integration
fix: Resolve payment method loading issue
docs: Update installation instructions
style: Format payment components
refactor: Simplify payment service
test: Add tests for payment validation
```

Format: `type: brief description`

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Code style/formatting
- `refactor` - Code refactoring
- `test` - Tests
- `chore` - Build/dependencies

## Security

### Sensitive Information
- Never commit API keys, passwords, or secrets
- Use environment variables for configuration
- Review code for hardcoded sensitive data
- Report security issues privately

### Dependencies
- Keep dependencies updated
- Check for vulnerabilities with `npm audit`
- Review dependency changes in PRs

## Code Review Process

1. **Automated Checks**
   - CI/CD pipeline must pass
   - All tests must pass
   - Linter must pass

2. **Manual Review**
   - Code review by maintainers
   - Feedback and suggestions
   - Approval before merge

3. **Merge**
   - After approval, PR is merged
   - Automated deployment may follow

## Questions?

- Check [Documentation](../../docs)
- Read [Architecture Guide](../../docs/ARCHITECTURE.md)
- Join discussions or create issues

## License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

**Thank you for contributing to InsureChime!** 🎉
