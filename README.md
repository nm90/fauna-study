# 🌿 Belize Flora

A static, dependency-free study app (plain HTML, CSS and JavaScript) for learning to recognise the plants of Belize: national symbols, rainforest trees, palms, orchids, mangroves and the plants used for food and bush medicine.

## Features

- **Field guide**: 62 species. Search them and filter by group, habitat or how well you know them. Each species page has field-ID tips, facts, local names (Kriol / Spanish / Maya), a photo gallery and links to Wikipedia and iNaturalist.
- **Flashcards**: spaced repetition with a 5-box Leitner system. The front of a card can be a photo, a field description, or the plant's name. Cards that are due come first, then new ones.
- **Quiz**: three modes (photo → name, name → photo, description → name), with streaks and scores. Wrong answers can be sent straight to a flashcard session.
- **Progress**: saved in `localStorage`, so it needs no account or backend.
- Keyboard shortcuts, light/dark theme, mobile layout. The description quiz still works when photos can't load.

### Where the photos come from

The repo contains no photos. The browser loads them at runtime:

1. The lead image and summary of the **Wikipedia** article (REST summary API), and
2. Extra community photos from **iNaturalist**, each with its own credit and license.

Every photo links to its source. Responses are cached in `localStorage` for 30 days, and requests are rate-limited so the app stays polite to both APIs.

Flashcards, quizzes and species pages show each plant's **set of photos** (swipe, or use the arrows). Any image that fails to load is skipped: the app first tries backup sizes, then moves on to the next photo. If none load, flashcards and quizzes show the plant's field description instead.

## Run locally

ES modules need an HTTP server (opening `file://` won't work):

```sh
python3 -m http.server 8000   # or: npm start
# open http://localhost:8000
```

Check the species data:

```sh
node scripts/validate-data.mjs   # or: npm run validate
```

## Project layout

```
index.html               app shell
css/styles.css           all styles (light + dark themes)
js/data.js               species data (edit this to add plants)
js/media.js              Wikipedia / iNaturalist lookup and caching
js/store.js              spaced-repetition progress and preferences
js/app.js                hash router and views
scripts/validate-data.mjs  data checks (run in CI)
.github/workflows/deploy.yml
```

### Adding a plant

Add an entry to `SPECIES` in `js/data.js`. Use the scientific name as `sci`; photos are looked up by it. If the Wikipedia article title is different, set `wiki`. Then run the validator.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` does the following:

- **On every PR to `main`**: validates the data and assembles the site, without deploying.
- **On push / merge to `main`**: validates, then deploys to GitHub Pages.
- Can also be started by hand from the Actions tab.

One-time setup: in the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

The site will be served at `https://<owner>.github.io/<repo>/`. All paths are relative, so it works from a sub-path.

## Disclaimer

The field notes are for learning. Never eat, handle or use a wild plant on the strength of an app. Some plants here (for example chechem / black poisonwood) are dangerous to touch.
