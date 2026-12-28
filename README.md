# blozanod.me

A one-page portfolio. Every project is one short text file, and the page is built
from them, so most updates are a small edit on github.com.

## Where things are

| To change | Edit |
| --- | --- |
| The introduction | `index.md` |
| The "Tools" list | `_data/tools.yml` |
| A project | its file in `_projects/` |
| The words above a group of projects | its file in `_sections/` |
| The "Year by year" list | `_data/years.yml` |
| The résumé or the CV | replace `resume.pdf` or `cv.pdf`, keeping the name |
| Pictures | `assets/img/` |
| The preview picture for shared links | `assets/img/share.png`, 1200 by 630 pixels |

## Add a project

1. Put a square picture in `assets/img/`, about 440 by 440 pixels.
2. Copy a file in `_projects/`, such as `tracker.md`, and give it a new name.
   The name becomes its address: `tracker.md` opens at `blozanod.me/#tracker`.
3. Change the lines at the top and the text below them.

```
---
title: LoRa GPS tracker
section: hardware                # which group it goes in: a file name in _sections/
order: 3                         # its place in the group
tools: KiCad, FreeRTOS, LoRa     # the grey line under the picture
picture: tracker.webp
picture_text: Circuit board layout with red traces on dark blue
when: Fall 2025, embedded systems
result: Custom board running FreeRTOS firmware
made_with: KiCad, FreeRTOS, Raspberry Pi Pico 2
---
The first paragraph is the one-sentence summary.

- Then a few short points.
```

If a value has a colon followed by a space in it, put it in "quotes".

These lines are optional:

- `popup_picture` and `popup_picture_text`: a different, larger picture for the popup
- `wide: true`: a wide popup, for posters and diagrams
- `code`: a link for the "Code on GitHub" button
- `credit`: a small line for a photo's credit
- `beside`: words to show next to the picture on the page
- `animation`: one of the drawings in `_includes/art/`, in place of a picture

A project with no `section` gets a popup but no picture on the page. Link to it
from `_data/years.yml`, the way `job-board.md` is.

To swap the Rubik's cube drawing for the real chip picture, open
`_projects/rubiks-chip.md` and replace the `animation` line with `picture` and
`picture_text`.

## Seasons

The colors and the strip at the top follow the calendar. To see another season,
add `?season=spring` to the address. To hold one, set `season` in `_config.yml`.

## Preview on your computer

You need Ruby. The first command is only needed once.

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

## Email address

The address is not written out in the page, so simple spam scrapers miss it.
`assets/js/email.js` puts it together in the browser. Edit it there.

## Putting it online

blozanod.me is on Cloudflare. A Cloudflare Workers project has to be connected to
this repository, with these build settings:

| Setting | Value |
| --- | --- |
| Project name | `portfolio` |
| Production branch | `main` |
| Build command | `bundle install && bundle exec jekyll build` |
| Deploy command | `npx wrangler deploy` |

`wrangler.jsonc` tells Cloudflare which folder to serve. Every change to `main`
then goes live by itself in a minute or two. If a change does not show up, look
at the project's latest build in Cloudflare to see why.

Everything in this repository is public, including files the page does not link
to. `CNAME` is only used if the site ever moves to GitHub Pages.

## Credits

- Typeface: Atkinson Hyperlegible by the Braille Institute, under the SIL Open
  Font License (`assets/fonts/OFL.txt`).
- `burst-frames.webp` and `burst-out.webp` are made from
  [Main Building at the University of Notre Dame](https://commons.wikimedia.org/wiki/File:Main_Building_at_the_University_of_Notre_Dame.jpg)
  by Matthew Rice, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
  It was cropped, turned into simulated noisy frames, and rebuilt by the network.
  Both files carry the same license, so keep the credit line in `_projects/burst.md`.
