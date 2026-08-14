# Skill: Performance Evaluation

## Description
Analyzes and optimizes the performance of the EduConsult Next.js application, including bundle size, loading times, runtime performance, and Core Web Vitals metrics.

## Instructions

### Performance Analysis:
1. **Initial Assessment:**
   - Run `npm run build` to check bundle sizes
   - Analyze the build output for large chunks
   - Identify performance bottlenecks
   - Check for unused dependencies
   - Review image optimization opportunities

2. **Core Web Vitals Analysis:**
   - **LCP (Largest Contentful Paint):** Target < 2.5s
     - Identify largest content elements
     - Check server response times
     - Optimize critical rendering path
   - **FID (First Input Delay):** Target < 100ms
     - Check JavaScript execution time
     - Identify long tasks blocking main thread
   - **CLS (Cumulative Layout Shift):** Target < 0.1
     - Find elements causing layout shifts
     - Add size attributes to images/videos
     - Ensure font loading doesn't cause shifts

3. **Bundle Size Optimization:**
   - Analyze package.json for unnecessary dependencies
   - Check for duplicate dependencies
   - Implement tree shaking
   - Use dynamic imports for code splitting
   - Analyze with `npm run build` output

### Code Performance Optimization:

1. **React Optimizations:**
   - Identify unnecessary re-renders
   - Implement React.memo for pure components
   - Use useMemo for expensive computations
   - Use useCallback for function props
   - Optimize context providers to prevent cascading updates
   - Split large components into smaller ones

2. **Next.js Optimizations:**
   - Implement proper Image optimization with next/image
   - Use static generation where possible
   - Implement ISR (Incremental Static Regeneration) if needed
   - Optimize font loading with next/font
   - Enable compiler optimizations in next.config.js
   - Use server components for non-interactive content

3. **JavaScript Optimizations:**
   - Minimize main thread work
   - Defer non-critical JavaScript
   - Remove unused code and dead code elimination
   - Optimize loops and iterations
   - Use Web Workers for heavy computations
   - Implement proper error boundaries

### Asset Optimization:

1. **Images:**
   - Convert to WebP/AVIF formats
   - Implement responsive images
   - Use next/image for automatic optimization
   - Lazy load below-the-fold images
   - Optimize image sizes and compression

2. **Fonts:**
   - Use next/font for font optimization
   - Subset fonts to required characters
   - Use font-display: swap
   - Preload critical fonts

3. **CSS:**
   - Remove unused CSS with Tailwind purge
   - Minimize CSS bundle size
   - Inline critical CSS
   - Defer non-critical styles

### Network Performance:

1. **Caching Strategies:**
   - Implement proper HTTP caching headers
   - Use Next.js caching features
   - Cache API responses appropriately
   - Implement service workers if needed

2. **API Optimization:**
   - Reduce API payload sizes
   - Implement pagination for lists
   - Use GraphQL or select specific fields
   - Batch API requests where possible
   - Implement request debouncing

### Performance Monitoring:

1. **Metrics to Track:**
   - Page load time
   - Time to Interactive (TTI)
   - Bundle sizes over time
   - API response times
   - Memory usage
   - CPU usage

2. **Tools to Use:**
   - Chrome DevTools Performance tab
   - Lighthouse audits
   - WebPageTest for real-world testing
   - Bundle analyzer tools
   - React DevTools Profiler

### Performance Testing Commands:

```bash
# Build and analyze bundle
npm run build

# Run production build locally
npm run start

# Analyze bundle size
npx @next/bundle-analyzer

# Check for unused dependencies
npx depcheck

# Find duplicate packages
npx yarn-deduplicate --list
```

### Optimization Checklist:

1. **Before Optimization:**
   - Measure current performance baseline
   - Identify specific bottlenecks
   - Set performance budgets
   - Prioritize optimizations by impact

2. **During Optimization:**
   - Make one change at a time
   - Measure impact of each change
   - Document optimizations made
   - Test on various devices/networks

3. **After Optimization:**
   - Run full performance audit
   - Compare with baseline metrics
   - Monitor for regressions
   - Document improvements achieved

## Allowed Tools
- Read
- Edit
- Bash
- Grep
- Glob
- MultiEdit
- LS

## Performance Targets
- First Contentful Paint: < 1.8s
- Speed Index: < 3.4s
- Time to Interactive: < 3.8s
- Total Blocking Time: < 200ms
- Cumulative Layout Shift: < 0.1
- Bundle size: < 200KB (gzipped) for initial load

## Best Practices
- Always measure before and after optimization
- Focus on user-perceived performance
- Optimize for mobile devices first
- Use performance budgets
- Implement progressive enhancement
- Monitor performance in production
- Regular performance audits
- Keep dependencies updated and minimal