# Performance Testing & Lighthouse CI

Lighthouse targets (goals to measure and optimize, not guaranteed scores):

- Performance: 95–100
- Accessibility: 100
- Best Practices: 100
- SEO: 100

## Running locally

Build and run Lighthouse CI against the real production server:

```bash
npm run build
npm run lighthouse
```

Configuration lives in `lighthouserc.json` at the repository root. Always measure the production build (`npm run build && npm run start`), never `next dev`.
