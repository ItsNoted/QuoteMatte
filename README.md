# QuoteMatte

[![FOSSFEED Verified Maintainer](https://fossfeed.com/embed/966/badge-maintainer.svg?style=flat)](https://fossfeed.com/p/966)

Words worth framing.

A lightweight, browser-based quote graphic designer. Write or paste a quote, choose a color palette and typography, then copy or save the finished image. All image processing happens locally.

[![QuoteMatte demo: edit a quote, switch from landscape to square, resize the text, try dark gradients, and save a PNG](docs/quotematte-walkthrough.webp)](https://itsnoted.github.io/QuoteMatte/demo.html)

[Watch the silent MP4](https://itsnoted.github.io/QuoteMatte/demo.html)

## Features

- 16:9 landscape (1920 × 1080) and 1:1 square (1080 × 1080)
- Five system fonts and an adjustable text size slider
- Twelve coordinated palettes and custom colors, with optional gradient backgrounds
- Optional attribution and decorative quotation mark
- Live preview, automatic wrapping and text fitting
- PNG export, image clipboard copying and native mobile image sharing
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

Visit http://localhost:8080. Image clipboard access and native mobile sharing generally require HTTPS or localhost and a compatible browser. On supported phones and tablets, Share opens the system share sheet with the generated PNG; other devices retain Save PNG.

## Architecture

TypeScript, Vite, modular CSS and the native Canvas API. No runtime packages, backend or paid APIs. See [architecture notes](docs/architecture.md) and [contributing](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).
