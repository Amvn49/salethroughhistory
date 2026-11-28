# SALÉ — Mémoire d'une ville

A responsive bilingual (Arabic / English) static documentary website about the history, heritage and memory of Salé, Morocco.

## What is included

- `index.html` — the complete single-page site
- `assets/css/style.css` — cinematic responsive styling, RTL support and animations
- `assets/js/main.js` — language switcher, mobile menu, reveal animations and gallery lightbox
- `assets/images/` — locally stored, verified photographs of Salé from Wikimedia Commons
- `robots.txt` — permits search-engine crawling on GitHub Pages

There is no build step, no backend, no paid API and no visitor tracking.

## Preview locally

1. Keep the folder structure intact (`index.html` beside `assets/`).
2. Open `index.html` in Chrome, Edge or Firefox.
3. All site photographs load from the local `assets/images` folder.
4. An internet connection is needed only for Google Fonts and the embedded YouTube documentary. The page still works without them; system fonts are used as fallbacks and a direct YouTube link is provided.

## Publish for free with GitHub Pages

1. Create a free account at https://github.com/ if needed.
2. Create a new **public** repository, for example `sale-memoire`.
3. Upload the whole project: `index.html` **and** the `assets` folder.
4. Open **Settings → Pages** in the repository.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then Save.
7. GitHub will provide a public URL similar to `https://YOUR-USERNAME.github.io/sale-memoire/`.

If you publish from a subfolder, keep relative paths such as `assets/css/style.css`; do not change them to absolute local paths.

## Language behaviour

- The switcher translates all page text, alt text, ARIA labels, metadata and image captions.
- Arabic uses `dir="rtl"` and the Noto Naskh Arabic font.
- The chosen language is saved in the browser so it is remembered on the next visit.
- If no choice is saved, the browser language is used (Arabic or English).

## Replace the documentary film

The film section currently embeds the real YouTube documentary **«Au cœur de l'Histoire millénaire de Salé» — Le360**.

To replace it with the original SALÉ — Mémoire d'une ville film:

1. Open `index.html` and find the comment `Replace the iframe src below`.
2. Replace the iframe `src` with the new YouTube/Vimeo embed URL.
3. Update the iframe `title`.
4. Update the text in `.video-meta` and the two links in `.video-links` (both languages must be edited).
5. Keep a direct watch link as a fallback in case embedding is blocked.

## Historical accuracy

The text is conservative and source-linked. Historical sources are listed in the **Sources & credits** section of the page, including Encyclopaedia Britannica, English/French Wikipedia, the Republic of Salé article and Wikimedia Commons categories. Where sources disagree (notably the 10th/11th-century foundation period), the site presents a range rather than a single definitive date; legend is not presented as established fact.

## Photograph credits and licences

Every photograph is a real photograph of Salé, stored locally, with the author, source page and Creative Commons licence listed in the page's **Sources & credits** table and in each gallery caption/lightbox.

Main contributors:

- Aemazy — Wikimedia Commons — CC BY-SA 4.0 (medina, gates, Great Mosque, madrasa, Borj Adoumoue, Kasbah of Gnaouas)
- Anass Sedrati — Wikimedia Commons — CC BY-SA 4.0 / CC BY-SA 3.0 (Bab Lamrissa, coast, Chelira beach, souk)
- Ismael Zniber — Wikimedia Commons — CC BY-SA 3.0 (candle procession)
- Jorge Láscar — Wikimedia Commons — CC BY 2.0 (Salé from the Kasbah of the Udayas)
- Nedia photographie — Wikimedia Commons — CC BY-SA 4.0 (sunset at Salé)

ShareAlike terms apply to adaptations of the images. If you replace or modify an image, update its credit and licence entry in `index.html` at the same time.

## Accessibility and performance notes

- Semantic landmarks, skip link, labelled navigation, keyboard-accessible gallery and high-contrast text.
- `loading="lazy"` and `decoding="async"` are used below the fold; the hero image is prioritised.
- Images were resized and recompressed for fast loading.
- Animations respect `prefers-reduced-motion`.
