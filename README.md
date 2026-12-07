# QuoteMatte

Words worth framing.

QuoteMatte is a lightweight, browser-based quote graphic designer. Write or paste a quote, choose a color palette and typography, then copy or save the finished image. Everything runs locally in your browser.

## Features

- 16:9 landscape (1920 × 1080) and 1:1 square (1080 × 1080)
- Five system font options and an adjustable text size slider
- Twelve coordinated palettes plus custom background, text and accent colors
- Optional attribution and decorative quotation mark
- Live preview, automatic wrapping and text fitting
- Full-resolution PNG export and image clipboard copying
- Responsive layout with no external dependencies or accounts

## Run locally

Open `index.html` in a modern browser, or serve the repository with a static web server:

```sh
python3 -m http.server 8080
```

Visit http://localhost:8080.

## Docker

```sh
git clone https://github.com/ItsNoted/QuoteMatte.git
cd QuoteMatte
docker build -t quotematte .
docker run -d --name quotematte --restart unless-stopped -p 8080:80 quotematte
```

Visit http://localhost:8080. Image clipboard access generally requires HTTPS or localhost and a browser that supports the Clipboard API. PNG downloads work without clipboard access.

## License

MIT. See [LICENSE](LICENSE).
