# frikit.github.io

Personal card page of Victor Osipov, served by GitHub Pages at <https://frikit.github.io/>.

The site is plain HTML, CSS and JavaScript with no build step and no third-party requests: fonts are
system fonts, icons are inline SVG and the avatar is served from this repository.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | The card page, with description, Open Graph and schema.org `Person` metadata |
| `css/site.css` | Styles, with light and dark colour schemes |
| `js/starfield.js` | Animated background; draws a still frame when reduced motion is preferred |
| `img/` | Avatar, PNG favicon and Apple touch icon |
| `favicon.svg` | SVG favicon |
| `404.html` | Page shown for unknown addresses |
| `robots.txt`, `sitemap.xml` | Crawler hints |
| `.nojekyll` | Serves the files as they are, without a Jekyll build |

## Run locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/>.

## Deploy

GitHub Pages publishes the root of the `main` branch on every push. Check the latest build with:

```sh
gh api repos/frikit/frikit.github.com/pages/builds/latest --jq '{status, commit}'
```
