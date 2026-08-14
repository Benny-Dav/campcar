# Skill: Frontend Development

## Description
Comprehensive frontend development assistance for the EduConsult Next.js application, including React components, TypeScript, state management, API integration, and modern web development best practices.

## Instructions

### Component Development:
1. **Creating New Components:**
   - Check existing component patterns in components/ directory
   - Use TypeScript for type safety
   - Follow React functional component patterns with hooks
   - Implement proper prop types and interfaces
   - Use appropriate file naming (PascalCase for components)
   - Create both the component and its types

2. **React Hooks Implementation:**
   - Use useState for local state
   - Use useEffect for side effects
   - Implement custom hooks for reusable logic
   - Use useContext for global state if needed
   - Implement useMemo and useCallback for optimization

3. **State Management:**
   - Identify if local state or global state is needed
   - Use React Context API for global state
   - Implement proper state updates (immutable)
   - Handle async state with proper loading/error states

### Next.js Specific Tasks:
1. **Page Creation:**
   - Use app directory structure (Next.js 13+)
   - Implement proper metadata for SEO
   - Use server components where appropriate
   - Implement client components with 'use client' directive
   - Handle dynamic routes properly

2. **Data Fetching:**
   - Use server components for server-side data
   - Implement loading.tsx and error.tsx files
   - Use fetch with proper caching strategies
   - Handle API routes in app/api directory
   - Implement proper error boundaries

3. **Routing and Navigation:**
   - Use next/link for client-side navigation
   - Implement dynamic routes with [param]
   - Use useRouter for programmatic navigation
   - Handle route parameters and query strings

### TypeScript Implementation:
1. Define proper interfaces and types
2. Use generics where appropriate
3. Implement proper type guards
4. Avoid using 'any' type
5. Create type definition files when needed
6. Use utility types (Partial, Required, Pick, etc.)

### Form Handling:
1. Implement controlled components
2. Add proper validation with Zod
3. Handle form submission (prevent default)
4. Show validation errors clearly
5. Implement proper accessibility
6. Handle loading states during submission

### API Integration:
1. **Firebase Integration:**
   - Use Firebase SDK properly
   - Handle authentication states
   - Implement Firestore queries
   - Handle real-time updates
   - Manage Firebase Storage uploads

2. **REST API Calls:**
   - Create reusable API functions
   - Handle errors gracefully
   - Implement proper loading states
   - Add retry logic for failed requests
   - Use environment variables for API URLs

### Styling and CSS:
1. Use Tailwind CSS utility classes
2. Create reusable style compositions
3. Implement responsive designs
4. Use CSS modules when needed
5. Implement dark mode support
6. Optimize for performance

### Performance Optimization:
1. Implement code splitting
2. Use dynamic imports for large components
3. Optimize images with next/image
4. Implement lazy loading
5. Memoize expensive computations
6. Use React.memo for pure components

### Development Workflow:
1. **Before making changes:**
   - Read existing code patterns
   - Check for similar components
   - Understand the data flow
   - Review TypeScript interfaces

2. **While developing:**
   - Run dev server with `npm run dev`
   - Check browser console for errors
   - Test responsive behavior
   - Ensure TypeScript compilation

3. **After development:**
   - Run `npm run build` to check for errors
   - Run `npm run lint` to fix linting issues
   - Test the production build
   - Update related documentation

## Allowed Tools
- Read
- Write
- Edit
- MultiEdit
- Bash
- Grep
- Glob
- LS

## Best Practices
- Follow React 18+ patterns and best practices
- Write clean, readable, and maintainable code
- Implement proper error handling
- Add meaningful comments only where necessary
- Use descriptive variable and function names
- Keep components small and focused
- Implement proper separation of concerns
- Follow DRY (Don't Repeat Yourself) principle
- Ensure accessibility standards are met
- Optimize for Core Web Vitals