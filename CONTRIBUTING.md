# Contributing to OpenBooking

Thank you for your interest in contributing! 🎉

## 🚀 Quick Start

```bash
git clone https://github.com/zametkikostik/OpenBooking.git
cd OpenBooking
npm install
npm run dev
```

## 📋 Guidelines

### Code Style
- Use TypeScript for all new code
- Follow ESLint configuration
- Use Prettier for formatting
- Write meaningful commit messages

### Commit Messages
```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Format code
refactor: Refactor code
test: Add tests
chore: Update dependencies
```

### Pull Requests
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run E2E tests
npm run test:e2e

# Type check
npm run typecheck
```

## 📁 Project Structure

- `/src/app` - Next.js App Router pages
- `/src/components` - Reusable components
- `/src/lib` - Utilities and clients
- `/src/i18n` - Translations
- `/src/types` - TypeScript types
- `/supabase` - Database migrations

## 🌐 i18n

We support 9 languages. When adding new text:
1. Add to all language files in `/src/i18n/`
2. Use translation keys in components
3. Test all languages

## 📝 Documentation

- Update README.md for new features
- Add JSDoc comments for functions
- Document API endpoints

## 🔒 Security

- Never commit secrets
- Use environment variables
- Review security-sensitive code

## 💬 Questions?

Open an issue or contact us at press@openbooking.com
