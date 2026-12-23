# Contributing

## Development Workflow

1. Create a focused branch for each feature or content addition.
2. Keep personal data centralized inside `src/data/` and never invent unverified claims.
3. Prefer Server Components by default and isolate client-side motion or Three.js logic.
4. Before opening a pull request, run:

```bash
npm run check
```

## Coding Standards

- Follow strict TypeScript typing (avoid `any`; prefer `readonly` interfaces in `src/types/`).
- Use SCSS Modules with `@use 'abstracts' as *;` rather than global selectors.
- Ensure every interactive element is keyboard accessible with visible focus indicators.
- Test motion changes with `prefers-reduced-motion: reduce`.
