# SALÉ — Mémoire d'une ville

A responsive trilingual (English / French / Arabic) static documentary website about the history, heritage, contemporary life and memory of Salé, Morocco.

## What is included

- `index.html` — Home: hero, opening story, Bab Lamrissa / Mohammed VI Tower pairing, tower gallery, airport gateway, Oulja pottery district, path chooser, about, sources and credits
- `history.html`, `timeline.html`, `monuments.html`, `culture.html`, `modern.html`, `sports.html`, `personalities.html`, `archive.html`, `guide.html` — nine topic pages; each has its own title, description, canonical URL and JSON-LD
- `assets/css/style.css` — cinematic responsive styling, Arabic RTL support, French typography, print styles, animations and shared page-navigation components
- `assets/js/main.js` — three-language dropdown with screen-reader announcement, mobile menu, static site finder, searchable/filterable media archive, local favourites, reveal animations and gallery lightbox
- `assets/js/search-index.json` — small static index for the site finder; no external search service
- `assets/images/` — locally stored, source-verified Wikimedia Commons photographs; captions state the exact place (Salé, the Rabat–Salé network or Rabat)
- `sitemap.xml` — ten-URL sitemap for the canonical GitHub Pages address
- `robots.txt` — crawler file with a sitemap directive
- `contribution-template.txt` — local-only draft template for the proposed community-memory concept; not a submission form
- `press-kit.txt` — minimal media kit with no invented logo, contact, permission or blanket licence
- `PROGRESS.txt` and `QA-REPORT.txt` — stage tracker and final local test report

There is no build step, no backend, no paid API, no visitor tracking and no contribution upload.

## Pages and sections

The documentary content is split across ten clear pages. Every original section is preserved; citations link back to the full source list on Home.

- Home: story, two-symbol diptych (heritage and modernity), dedicated Mohammed VI Tower gallery, Rabat–Salé Airport gateway, Oulja pottery district, path chooser, about the project, numbered sources and photograph credits
- History: foundations, dynasties, a focused Bouregreg corsairs section with a short timeline and dated historical images, encyclopedia and Salé/Rabat context
- Timeline: dated sequence with disputed dates and traditions labelled
- Monuments: medina, monuments, river and sea, neighbourhoods and living heritage
- Culture: Oulja pottery and its temporary artisans, traditions, glossary and press kit
- Modern Salé: Mohammed VI Tower with its official website and dated photograph, Rabat–Salé Airport with official status wording and ONDA link, Technopolis with a clearly labelled photo gap, and economic development
- Sports: ASS football and basketball, Mohammed VI Football Academy, local facilities and a dated stadium photograph
- Personalities: writers, scholars, navigators and artists
- Archive: gallery, film, searchable media archive and contribution concept
- Visitor Guide: map, walking route, official transport and access information

Detailed content includes:

- story, history, timeline, medina, monuments and maritime history
- culture and traditions, including the Mawlid candle procession, labelled as tradition where sources disagree
- modern Salé, with the official Mohammed VI Tower name, scale and uses, Rabat–Salé Airport expansion figures and cautious status wording, Technopolis figures, new industrial investment and clearly labelled unavailable visitor details
- people and crafts, including Ibn Tumart, Yaqub al-Mansur, Abu al-Hasan, Sidi Abdallah ibn Hassun, Morisco merchants/artisans, living crafts and the Oulja pottery district with its temporary and planned new locations clearly distinguished
- encyclopedia with evidence labels for confirmed, traditional and disputed claims
- neighbourhood sketches for the medina, Bab Lamrissa, Sidi Moussa, Tabriquet, Bettana, Hay Salam, Laayayda, Hay Al Qaria and Salé Al Jadida
- living-heritage cards for workshops, pottery, clothing, food, weddings, music, festivals and oral memory
- a searchable media archive with category filters, local favourites and source/date/licence metadata
- glossary, press/media kit, contribution concept and about-the-project sections
- Salé and Rabat: two distinct cities sharing one estuary
- visual archive and documentary film
- visitor guide with an OpenStreetMap embed, landmark locations, a suggested medina walk and official transport/access information
- sport kept as separate ASS football and AS Salé basketball records, with source labels for club-published claims, FIBA records, academy date differences and municipal facilities
- operator cards that replace all transport prices, timetables, ticket-office hours and pass prices with clear "unavailable" labels and direct official website/app links; last verified 2026-11-29
- short trilingual "Official Website" / "Official App" links for the Rabat–Salé tramway and Tram Mobile, ALSA Rabat–Salé–Témara and Mobi4U, ONCF, ONCF Voyages and its official app; links use verified operator/app-store pages
- a discreet "Created and developed by Amine" credit in the Home About section and in every page footer
- sources [1]–[103] and complete image/photograph credits

## New interactions

- The magnifying-glass button in the header opens a static site finder. It searches page titles, descriptions and topic terms in the current language and links straight to the matching page. It does not search the full body text and does not send anything to a server. If its local index cannot be loaded, the dialog says so and points to the menu.
- The archive search accepts Arabic, French and English terms. It ignores case, many accents and common Arabic alef/ta-marbuta variants. Every term must match somewhere in the record.
- Filters are Gates & walls, Religious, River & coast, Daily life, Favourites and All. The screen-reader live region reports the number of visible records.
- Favourites are stored only in `localStorage` on the visitor's own browser. Nothing is uploaded and no account is created. If storage is blocked, favourites still work for the current page view.
- The header and footer language buttons open a dropdown listing العربية, English and Français. The current language is shown on the button; selecting another option translates the page immediately, marks the chosen option, announces the change in a polite live region and saves it for later pages.
- Print styles hide navigation and interactive controls and produce a readable two-column handout; map tiles, gallery images and the lightbox are not printed.

## Preview locally

1. Keep the folder structure intact (`index.html` beside `assets/` and the linked text files).
2. Prefer serving the folder with a static file server; opening `index.html` directly works for reading, but browsers may block the site finder's local JSON fetch on `file://`. In that case the finder honestly reports that the index is unavailable and the menu remains fully usable.
3. All site photographs load from the local `assets/images` folder.
4. An internet connection is needed only for Google Fonts, the OpenStreetMap embed and the embedded YouTube documentary. The pages still work without them; system fonts are used as fallbacks and direct links are provided.

## Language behaviour

- All three languages must be updated together when text changes: `data-en`, `data-fr` and `data-ar`.
- Interface-only attributes include `data-alt-*`, `data-aria-*`, `data-title-*`, `data-caption-*` and `data-placeholder-*`.
- The chosen language is saved in browser storage. If no choice is saved, the browser language list is checked for English, French or Arabic.
- Arabic uses `dir="rtl"` and the Noto Naskh Arabic font; English and French use LTR.
- Only `hreflang="x-default"` is published because all languages share one JS-driven URL; language-specific `hreflang` links would be misleading.

## Documentary film

The film section embeds the real Le360 documentary **«Au cœur de l'Histoire millénaire de Salé»** and provides a direct YouTube fallback. It is not a placeholder for an unfinished production.

To replace it, change the iframe `src`, its `data-title-en` / `data-title-fr` / `data-title-ar` values, the `.video-meta` text and the fallback links in all three languages. Keep a direct watch link as a fallback in case embedding is blocked.

## Historical accuracy

The text is conservative and source-linked. Inline numbered references on every page point to the numbered source list in **Sources & credits** on Home. Sources include Encyclopaedia Britannica, Wikimedia projects, Morocco's Haut-Commissariat au Plan (both the 2024 key-figures PDF and the detailed RGPH 2024 workbook), the municipality of Salé, UNESCO World Heritage and Intangible Cultural Heritage pages, the official Bouregreg agency, Visit Morocco, Visit Rabat, the official Rabat–Salé tram operator, the official Mohammed VI Tower site, MAP and MAP Express, CDG Development, CDG and MEDZ, FIBA, the Basketball Africa League, Morocco's Niya and maroc.ma government portals, the Royal Moroccan Football Federation partner site, Museum With No Frontiers, regional heritage documentation, peer-reviewed studies, the verified ONCF/ALSA/tram app-store records, Commons photo records [74]–[88], the official ONDA operator link, the Ministry of Transport airport project page and the AfDB PEMARS status record [89]–[93], the dated Le360 report on Oulja's temporary artisans and new complex [94], the 2025 Commons record of the temporary Oulja exhibition space [95], The National Archives' Rabat–Salé corsair-state article, Leïla Maziane's peer-reviewed Salé study, Hassan AmlI's two-banks article and the Rabat heritage foundation's Salé medina page [96]–[99], and four verified Commons image records [100]–[103]. HCP's separate “population municipale” column is not equated with the municipality's Moroccan/foreigner breakdown.

Where sources disagree — the 10th/11th-century foundation, Bab Lamrissa, the Great Mosque's original foundation versus its 1196 restoration, the madrasa's 1333/1342 date, the end date of the corsair republic and several Alaouite fortification dates — the site states the disagreement. Traditional accounts, including the candle procession story, are labelled as such rather than presented as established fact. UNESCO ICH inscriptions for caftan, zaffa, Gnawa and Malhun are described as Moroccan-wide, not exclusively Salé traditions.

Transport copy no longer publishes prices, timetables, ticket-office hours or pass prices. The official tramway, ALSA Rabat, ONCF and ONCF Voyages websites and the verified Tram Mobile, Mobi4U and ONCF Voyages app-store pages were checked on 2026-11-29 and linked directly. No separate ONCF TRAFIC app listing could be verified, so current traffic information is directed to the verified ONCF website and app rather than linked to an unconfirmed destination. All current fares, schedules, service details and Salé-station figures are labelled unavailable on this static page. Monument closing days, admission fees and sports or tower booking details are labelled unavailable rather than guessed.

Airport copy distinguishes published project figures from current operational status. The Ministry page describes the new terminal and its capacity target; the AfDB record was updated on 2026-11-24 and still says "Ongoing". ONDA is linked as the official place to check terminal and flight information. Direct ONDA access was blocked by Cloudflare during the check, and no official source checked confirms that the new terminal has opened to passengers, so the site does not say it is open.

Oulja copy separates long-documented pottery heritage from a dated news report about redevelopment. The temporary artisans' space is placed at the northern exit of Salé on the Kénitra road, and the early-2027 handover of the new complex is described as a reported target rather than a confirmed opening. The photograph is captioned as the temporary exhibition space, not as the completed complex.

## Photograph credits and licences

Every image is a real, source-verified image stored locally, with author, date, source page and licence listed in **Sources & credits** and in the matching caption or lightbox. Captions state the exact place: Salé landmarks, the Rabat–Salé tram network, a Rabat city bus where the source does not identify a Salé route, the existing Rabat–Salé Airport, the temporary Oulja exhibition space on the Kénitra road, or the Kasbah of the Udayas in Rabat with the tower across the river. Airport captions identify the old existing airport and do not claim that the new terminal is open; the Oulja caption identifies the temporary space, not the new complex. Map data is attributed to OpenStreetMap contributors.

The final set adds the Rabat–Salé tramway (2026, CC0), Mohammed VI Tower (2025, CC BY-SA 4.0), Stade Boubker Ammar (2019, CC BY-SA 4.0), Salé Tabriquet station (2019, CC BY-SA 4.0), a Rabat bus (2023, CC BY-SA 4.0) and Assalam Mosque in the Salam neighbourhood (2022, CC BY-SA 4.0). The Home-page tower feature and gallery also use a 2023 Bouregreg view (RG TLV, CC BY 2.0) and a 2024 view from the Kasbah of the Udayas in Rabat (Petar Milošević, CC BY-SA 4.0); the Rabat-side caption says the tower is across the river. The airport sections now use a clear entrance photograph of the existing Rabat–Salé Airport taken 28 July 2019 (Anass Sedrati, CC BY-SA 4.0) and an existing-airport facade photograph taken in October 2012 (Frenchinmorocco, CC BY-SA 3.0); both Commons records identify Rabat–Salé Airport, and neither is used as evidence of a new-terminal opening. The Oulja section uses the temporary exhibition space photographed on 31 October 2025 (Anass Sedrati, CC BY-SA 4.0); it is not presented as the completed new complex. No freely licensed image verified as showing Technopolis was found, so the page says so rather than using an unrelated building.

The History corsairs section adds four source-verified images: a c. 1660s Rijksmuseum painting of Salé by Reinier Nooms (public domain), Richard Simson's 1637 chart of Sallee from the British Library (public domain), a 1916 Salé–Rabat–Bouregreg panorama by Paul Queste (CC BY-SA 4.0) and Bab al-Mrisa photographed in 2014 by R Prazeres (CC BY-SA 4.0). The first two are correctly labelled as a painting and a map, not photographs; the Bab Lamrissa gate is identified as medieval heritage, not a corsair-republic building.

If you replace or modify an image, update its credit, date and licence entry in **Sources & credits** on `index.html` and the matching caption/lightbox records at the same time. Do not add copyrighted material without a verified source and permission.

## Contribution concept

`contribution-template.txt` is a download/local drafting aid only. The site has no submission form, no backend and no editorial inbox. No contribution is published automatically. A future programme would need a named editorial owner, a privacy notice, explicit consent for images and personal stories, rights verification and a defined review route. Contact details were not supplied and have not been invented.

## Press kit

`press-kit.txt` contains trilingual boilerplate, key facts, credit guidance and explicit notes about what is not supplied. The page icon is a simple site mark, not an approved institutional logo. No press contact, media package or blanket reuse licence is claimed.

## Accessibility and performance notes

- Semantic landmarks, skip link, labelled navigation, keyboard-accessible gallery and archive controls, high-contrast text and translated ARIA labels.
- A polite live region announces language changes; another reports archive filter results.
- Favourite buttons expose `aria-pressed` and translated labels that change when saved.
- `loading="lazy"` and `decoding="async"` are used below the fold; the hero image is prioritised.
- Animations respect `prefers-reduced-motion`.
- Images were resized and recompressed for fast loading.

## Publishing note

GitHub Pages serves the repository root directly; keep relative paths such as `assets/css/style.css` unchanged. The owner authorised publishing this Salé project to `Amvn49/salethroughhistory` on branch `main`; commit `e92c551` was pushed and the live site was verified at `https://amvn49.github.io/salethroughhistory/` on 2026-11-29. All ten pages, styles, scripts, the finder index and the new photographs returned HTTP 200. Only Salé site files are published; `radio100/` and `raja-legacy/` are excluded.
