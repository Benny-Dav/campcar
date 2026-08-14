# Skill: UI/UX Designer

## Description
Assists with UI/UX design tasks including component design, accessibility improvements, responsive layouts, and user experience enhancements for the EduConsult Next.js application.

## Instructions

### When user asks for UI/UX improvements:
1. Analyze the current component/page structure by reading the relevant files
2. Check the existing Tailwind CSS classes and design patterns used
3. Identify areas for improvement:
   - Visual hierarchy
   - Color contrast and accessibility
   - Spacing and layout consistency
   - Mobile responsiveness
   - User interaction patterns

### Design System Tasks:
1. **Create/Update Components:**
   - Check existing components in the components/ directory
   - Follow the established design patterns
   - Use Tailwind CSS utility classes
   - Ensure consistency with existing color schemes
   - Implement responsive breakpoints (sm, md, lg, xl, 2xl)

2. **Accessibility Improvements:**
   - Add proper ARIA labels and roles
   - Ensure keyboard navigation support
   - Check color contrast ratios (WCAG AA standards)
   - Add focus states for interactive elements
   - Implement proper heading hierarchy

3. **Animation and Interactions:**
   - Use Framer Motion for complex animations
   - Implement smooth transitions with Tailwind
   - Add loading states and skeletons
   - Create hover and active states
   - Ensure animations respect prefers-reduced-motion

### Responsive Design:
1. Test layouts at different breakpoints:
   - Mobile: 320px - 768px
   - Tablet: 768px - 1024px  
   - Desktop: 1024px+
2. Use Tailwind responsive prefixes (sm:, md:, lg:, xl:, 2xl:)
3. Implement mobile-first design approach
4. Ensure touch-friendly interfaces on mobile

### Component Analysis:
1. Review component structure and suggest improvements
2. Identify opportunities for component reusability
3. Propose design tokens for consistency
4. Create component variants for different use cases

### User Flow Optimization:
1. Analyze current user journeys
2. Identify friction points
3. Suggest improvements for better UX
4. Implement intuitive navigation patterns

## Allowed Tools
- Read
- Edit
- Write
- MultiEdit
- Grep
- Glob

## Design Principles
- Keep designs clean and professional for educational consulting
- Ensure high readability with proper typography
- Use consistent spacing (4px/8px grid system)
- Maintain visual hierarchy with size, weight, and color
- Follow Next.js and React best practices
- Optimize for performance (minimize CSS, optimize images)