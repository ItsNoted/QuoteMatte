# Architecture

QuoteMatte uses a static HTML entry point and TypeScript ES modules built with Vite.

- `src/app.ts`: coordinates the editor and canvas.
- `src/controls.ts`: reads input and dispatches design changes.
- `src/types.ts`: shared design state and dimensions.
- `src/typography.ts`: text wrapping and fit calculation with an injectable measurement function.
- `src/canvas.ts`: draws the graphic using the Canvas API.
- `src/export.ts`: PNG download and clipboard support.
- `src/palettes.ts`: curated color definitions.
- `src/storage.ts`: validates and persists appearance preferences, never quote text.
- `src/styles/`: global, editor and responsive styles.

The production build is static. No backend, accounts or API keys are required. Fonts use local system fonts, so typography may vary by device.
