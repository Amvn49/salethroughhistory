# SALÉ — Mémoire d'une ville

A responsive trilingual (English / French / Arabic) static documentary website about the history, heritage, contemporary life and memory of Salé, Morocco.

## What is included

- `index.html` — the complete single-page site
- `assets/css/style.css` — cinematic responsive styling, Arabic RTL support, French typography and animations
- `assets/js/main.js` — three-language switcher, mobile menu, reveal animations and gallery lightbox
- `assets/images/` — locally stored, verified photographs of Salé from Wikimedia Commons
- `robots.txt` — crawler file for GitHub Pages

There is no build step, no backend, no paid API and no visitor tracking.

## Sections

The page preserves the original documentary structure and adds researched sections:

- story, history, timeline, medina, monuments and maritime history
- culture and traditions, including the Mawlid candle procession
- modern Salé, with official 2024 population and Bouregreg Marina information
- people and crafts: Ibn Tumart, Yaqub al-Mansur, Abu al-Hasan, Sidi Abdallah ibn Hassun, Morisco merchants/artisans and living crafts
- Salé and Rabat: two distinct cities sharing one estuary
- visual archive and documentary film
- visitor guide with an OpenStreetMap embed, landmark locations, a suggested medina walk and official transport/access information
- sources and complete photograph credits

## Preview locally

1. Keep the folder structure intact (`index.html` beside `assets/`).
2. Open `index.html` in Chrome, Edge or Firefox, or serve the folder with any static file server.
3. All site photographs load from the local `assets/images` folder.
4. An internet connection is needed only for Google Fonts, the OpenStreetMap embed and the embedded YouTube documentary. The page still works without them; system fonts are used as fallbacks and direct links are provided.

## Language behaviour

- The switcher cycles English → French → Arabic → English.
- It translates page text, browser title, metadata, alt text, ARIA labels, iframe titles, image captions, navigation and lightbox labels.
- Arabic uses `dir="rtl"` and the Noto Naskh Arabic font; English and French use LTR.
- The chosen language is saved in browser storage. If no choice is saved, the browser language list is checked for English, French or Arabic.
- All three languages must be updated together when text changes: `data-en`, `data-fr` and `data-ar`.

## Documentary film

The film section embeds the real Le360 documentary **«Au cœur de l'Histoire millénaire de Salé»** and provides a direct YouTube fallback. It is not a placeholder for an unfinished production.

To replace it, change the iframe `src`, its `data-title-en` / `data-title-fr` / `data-title-ar` values, the `.video-meta` text and the fallback links in all three languages. Keep a direct watch link as a fallback in case embedding is blocked.

## Historical accuracy

The text is conservative and source-linked. Inline numbered references point to the **Sources & credits** section. Sources include Encyclopaedia Britannica, Wikimedia projects, Morocco's Haut-Commissariat au Plan (both the 2024 key-figures PDF and the detailed RGPH 2024 workbook), the municipality of Salé, UNESCO, the official Bouregreg agency, Visit Rabat, the official Rabat–Salé tram operator, Museum With No Frontiers, regional heritage documentation and peer-reviewed studies. HCP's separate “population municipale” column is not equated with the municipality's Moroccan/foreigner breakdown.

Where sources disagree — the 10th/11th-century foundation, Bab Lamrissa, the Great Mosque's original foundation versus its 1196 restoration, the madrasa's 1333/1342 date and the end date of the corsair republic — the site states the disagreement. Traditional accounts, including the candle procession story, are labelled as such rather than presented as established fact. Current opening times in the visitor guide are quoted from official tourism pages and are explicitly marked as changeable.

## Photograph credits and licences

Every photograph is a real photograph of Salé, stored locally, with author, source page and Creative Commons licence listed in the page's **Sources & credits** table and in each gallery caption/lightbox. Map data is attributed to OpenStreetMap contributors.

If you replace or modify an image, update its credit and licence entry in `index.html` at the same time.

## Accessibility and performance notes

- Semantic landmarks, skip link, labelled navigation, keyboard-accessible gallery, high-contrast text and translated ARIA labels.
- `loading="lazy"` and `decoding="async"` are used below the fold; the hero image is prioritised.
- Animations respect `prefers-reduced-motion`.
- Images were resized and recompressed for fast loading.

## Publishing note

GitHub Pages serves the repository root directly; keep relative paths such as `assets/css/style.css` unchanged. After publishing, confirm deployment at `https://amvn49.github.io/salethroughhistory/` before treating the live site as updated.
