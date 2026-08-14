# Skill: Quality Assurance

## Description
Comprehensive quality assurance automation for the EduConsult Next.js application, covering testing, code quality, security, accessibility, and deployment verification.

## Instructions

### Automated Testing:

1. **Unit Testing:**
   - Run Jest tests with `npm test`
   - Write tests for new functions and components
   - Ensure test coverage > 80%
   - Mock Firebase and external dependencies
   - Test both success and error scenarios
   - Use React Testing Library for components

2. **Integration Testing:**
   - Test component interactions
   - Verify API endpoint functionality
   - Test form submissions and validations
   - Verify routing and navigation
   - Test authentication flows
   - Validate data persistence

3. **End-to-End Testing:**
   - Test complete user workflows
   - Verify critical user paths:
     - User registration/login
     - Service browsing
     - Contact form submission
     - Admin portal access
   - Test cross-browser compatibility
   - Verify mobile responsiveness

### Code Quality Checks:

1. **Linting and Formatting:**
   ```bash
   # Run ESLint
   npm run lint
   
   # Fix linting issues automatically
   npx eslint . --fix
   
   # Check TypeScript types
   npx tsc --noEmit
   ```

2. **Code Review Checklist:**
   - TypeScript types properly defined
   - No 'any' types unless justified
   - Props validation implemented
   - Error handling in place
   - Loading states implemented
   - Accessibility standards met
   - No console.logs in production code
   - Environment variables not exposed

3. **Security Analysis:**
   - Check for exposed API keys
   - Validate input sanitization
   - Review authentication implementation
   - Check for XSS vulnerabilities
   - Verify CSRF protection
   - Review Firebase security rules
   - Check dependency vulnerabilities:
     ```bash
     npm audit
     npm audit fix
     ```

### Accessibility Testing:

1. **WCAG Compliance:**
   - Check color contrast ratios (4.5:1 for normal text)
   - Verify keyboard navigation
   - Test with screen readers
   - Ensure proper ARIA labels
   - Validate heading hierarchy
   - Check focus indicators
   - Test without JavaScript
   - Verify alt text for images

2. **Accessibility Checklist:**
   - All interactive elements keyboard accessible
   - Form inputs have labels
   - Error messages clearly associated
   - Skip navigation links present
   - Proper semantic HTML used
   - Video/audio have captions/transcripts

### Performance Testing:

1. **Load Testing:**
   - Test page load times
   - Check Time to First Byte (TTFB)
   - Verify Core Web Vitals
   - Test under slow network conditions
   - Check bundle sizes

2. **Stress Testing:**
   - Test with multiple concurrent users
   - Verify database query performance
   - Check memory leaks
   - Test error recovery
   - Validate rate limiting

### Cross-Browser Testing:

1. **Browsers to Test:**
   - Chrome (latest 2 versions)
   - Firefox (latest 2 versions)
   - Safari (latest 2 versions)
   - Edge (latest 2 versions)
   - Mobile Safari (iOS)
   - Chrome Mobile (Android)

2. **Testing Areas:**
   - Layout consistency
   - JavaScript functionality
   - CSS rendering
   - Form behavior
   - Animation performance

### Pre-Deployment Checklist:

1. **Code Validation:**
   - [ ] All tests passing
   - [ ] No TypeScript errors
   - [ ] ESLint warnings resolved
   - [ ] Build successful: `npm run build`
   - [ ] No console errors
   - [ ] Dependencies up to date

2. **Functionality Verification:**
   - [ ] All features working as expected
   - [ ] Forms submitting correctly
   - [ ] Authentication working
   - [ ] API endpoints responding
   - [ ] Error pages configured
   - [ ] 404 page implemented

3. **Performance Checks:**
   - [ ] Lighthouse score > 90
   - [ ] Images optimized
   - [ ] Code splitting implemented
   - [ ] Caching configured
   - [ ] Minification enabled

4. **Security Validation:**
   - [ ] Environment variables secured
   - [ ] API keys not exposed
   - [ ] HTTPS enforced
   - [ ] Security headers configured
   - [ ] Input validation implemented

### Bug Tracking:

1. **Bug Report Template:**
   ```markdown
   ## Bug Description
   [Clear description of the issue]
   
   ## Steps to Reproduce
   1. [Step 1]
   2. [Step 2]
   3. [Step 3]
   
   ## Expected Behavior
   [What should happen]
   
   ## Actual Behavior
   [What actually happens]
   
   ## Environment
   - Browser: [Chrome 120]
   - OS: [macOS 14]
   - Node version: [20.x]
   
   ## Screenshots
   [If applicable]
   
   ## Priority
   - [ ] Critical (app breaking)
   - [ ] High (major feature broken)
   - [ ] Medium (minor feature issue)
   - [ ] Low (cosmetic/enhancement)
   ```

### Testing Commands:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# Run specific test file
npm test -- components/Navbar.test.tsx

# Run tests matching pattern
npm test -- --testNamePattern="should render"

# Build for production
npm run build

# Run production build locally
npm run start

# Check for vulnerabilities
npm audit

# Type check
npx tsc --noEmit

# Lint check
npm run lint
```

### Quality Metrics to Track:

1. **Code Metrics:**
   - Test coverage percentage
   - Code complexity scores
   - Technical debt ratio
   - Duplicate code percentage

2. **Bug Metrics:**
   - Defect density
   - Mean time to detect (MTTD)
   - Mean time to repair (MTTR)
   - Escaped defects to production

3. **Performance Metrics:**
   - Page load times
   - API response times
   - Error rates
   - User satisfaction scores

## Allowed Tools
- Read
- Edit
- Write
- Bash
- Grep
- Glob
- MultiEdit
- LS

## Best Practices
- Test early and often (shift-left testing)
- Automate repetitive tests
- Maintain test documentation
- Keep test data separate from production
- Regular security audits
- Continuous monitoring in production
- User feedback integration
- Regular dependency updates
- Performance baseline tracking
- Accessibility-first approach