# frikit.github.io

Personal card page of Victor Osipov, served by GitHub Pages at <https://frikit.github.io/>.

The site is plain HTML, CSS and JavaScript with no build step and no third-party requests: fonts are
system fonts, icons are inline SVG and the avatar is served from this repository.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | The card page, with description, Open Graph, Twitter card and schema.org metadata |
| `css/site.css` | Styles, with light and dark colour schemes |
| `js/starfield.js` | Animated background; draws a still frame when reduced motion is preferred |
| `img/` | Avatar, PNG favicon and Apple touch icon |
| `favicon.svg` | SVG favicon |
| `404.html` | Page shown for unknown addresses |
| `robots.txt`, `sitemap.xml` | Crawler rules and the page list for search engines |
| `llms.txt` | Plain-text summary for language models and AI assistants ([llms.txt](https://llmstxt.org/)) |
| `.nojekyll` | Serves the files as they are, without a Jekyll build |

## Search engines and AI crawlers

| What | Where | Read by |
| --- | --- | --- |
| Title, description, canonical URL, `robots` meta | `index.html` `<head>` | Every search engine |
| Open Graph and Twitter card tags (avatar as the image) | `index.html` `<head>` | LinkedIn, Slack, WhatsApp, Facebook, X |
| schema.org JSON-LD: `ProfilePage` whose `mainEntity` is the `Person`, plus `WebSite` | `index.html` `<head>` | Google, Bing, AI search and assistants |
| `robots.txt` | root | Every crawler. All are allowed; search, AI search and AI training crawlers are listed in separate groups so one can be opted out with `Disallow: /` |
| `sitemap.xml` | root | Search engines |
| `llms.txt` | root | Language-model crawlers and agents |

Keep them in step with the page:

- State only what the page says. The description, JSON-LD and `llms.txt` repeat the same facts:
  name, title, UK, GitHub and LinkedIn.
- When the page content changes, update `<lastmod>` in `sitemap.xml` and `dateModified` in the
  JSON-LD to the same date.
- A new profile link goes in three places: the page's links (with `rel="me"`), `sameAs` in the
  JSON-LD, and `llms.txt`.
- The `og:image` size tags must match `img/avatar.jpg` (400×400). If the image changes, check
  `sips -g pixelWidth -g pixelHeight img/avatar.jpg`.

Check a change after it is deployed with the
[Rich Results Test](https://search.google.com/test/rich-results?url=https%3A%2F%2Ffrikit.github.io%2F),
the [Schema Markup Validator](https://validator.schema.org/#url=https%3A%2F%2Ffrikit.github.io%2F) and
the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/inspect/https:%2F%2Ffrikit.github.io%2F).

One-off steps outside the repository, which matter most for how fast the page is found:

1. **Google Search Console.** Add a URL-prefix property for `https://frikit.github.io/`. A
   `github.io` subdomain cannot be verified by DNS, so use the *HTML tag* method: add the
   `<meta name="google-site-verification" content="…">` tag it gives you to the `<head>` of
   `index.html`, deploy, then verify. Submit `https://frikit.github.io/sitemap.xml` and use *URL
   inspection* → *Request indexing*.
2. **Bing Webmaster Tools.** *Import from Google Search Console*, or verify with the
   `msvalidate.01` meta tag, then submit the same sitemap. Bing's index also feeds ChatGPT search,
   Microsoft Copilot and DuckDuckGo.
3. **Links in.** Put `https://frikit.github.io/` in the website field of the GitHub and LinkedIn
   profiles. Search engines find a new page fastest through links from pages they already crawl.

## Run locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/>.

## Deploy

GitHub Pages publishes the root of the `main` branch on every push. Check the latest build with:

```sh
gh api repos/frikit/frikit.github.io/pages/builds/latest --jq '{status, commit}'
```
