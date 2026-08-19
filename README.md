# blozanod.me

Personal portfolio — a static site with no build step. Plain HTML, CSS, and a
single small JavaScript file.

## Structure

```
index.html                          Landing page (hero, featured work, more
                                    projects, experience & education)
projects/
  tsfm-pdm-benchmark/index.html     Case study: Foundation Models for
                                    Predictive Maintenance
assets/
  css/
    base.css                        Design tokens (colors, fonts) + global styles
    layout.css                      Page shell, header, footer, section headers
    home.css                        Landing-page sections
    case-study.css                  Case-study pages
  js/
    email.js                        Contact-address obfuscation (see below)
  img/
    favicon.svg
CNAME                               Custom domain for GitHub Pages
```

## Local preview

Links use directory paths (`projects/tsfm-pdm-benchmark/`), so preview through a
local server rather than opening files directly:

```
python3 -m http.server 8000
# then open http://localhost:8000
```

## Contact email

The address never appears in the HTML or JS source. `assets/js/email.js`
assembles it at runtime and attaches a `mailto:` link to every element with a
`data-email` attribute (`data-email="text"` also swaps the element's text for
the address). To change the address, edit the `user`/`host` parts in that file.

## Placeholders still to fill in

- `resume.pdf` at the repo root (the "Resume PDF" button points to it).
- `projects/tsfm-pdm-benchmark/report.pdf` (the "Report" button in the spec sheet).
- Case-study figures 1 and 2 (dashed placeholder boxes) and the placeholder
  metrics/copy throughout the case study.
- Landing-page stats on the three featured cards (18%, +2.3 dB, −41%) are
  placeholder numbers from the design.

## Deploying (GitHub Pages)

Settings → Pages → deploy from the default branch, root folder. The `CNAME`
file points GitHub Pages at `blozanod.me`; DNS for the domain needs an
ALIAS/A record to GitHub Pages and the site enabled with HTTPS. If hosting
somewhere else (Netlify, Cloudflare Pages, …), the `CNAME` file is unused and
can be deleted.
