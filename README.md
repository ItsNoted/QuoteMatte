# QuoteMatte

Words worth framing.

A lightweight, browser-based quote graphic designer. Write or paste a quote, choose a color palette and typography, then copy or save the finished image. All image processing happens locally.

## Features

- 16:9 landscape (1920 × 1080) and 1:1 square (1080 × 1080)
- Five system fonts and an adjustable text size slider
- Twelve coordinated palettes and custom colors
- Optional attribution and decorative quotation mark
- Live preview, automatic wrapping and text fitting
- PNG export and image clipboard copying
- Responsive layout and locally saved appearance preferences

## Development

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

Run `npm test` for unit tests and `npm run build` for type checking and the production bundle in `dist/`. Serve that directory with any static web server, or use `npm run preview` locally.

## Docker

```sh
git clone https://github.com/ItsNoted/QuoteMatte.git
cd QuoteMatte
docker compose up -d --build
```

Visit http://localhost:8080. Image clipboard access generally requires HTTPS or localhost and a compatible browser.

## Architecture

TypeScript, Vite, modular CSS and the native Canvas API. No runtime packages, backend or paid APIs. See [architecture notes](docs/architecture.md) and [contributing](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).
