# Ijasydali Thread & Needle

Single-page responsive tailoring portfolio and WhatsApp enquiry website for **Ijasydali Thread & Needle**, a home-based bespoke Baju Kurung tailoring service operated by **Pn. Alijah**.

All customer-facing copy is in Malaysian Bahasa Melayu, styled in the approved **Modern Malay Heritage** editorial direction (Warm Ivory, Warm Linen, Deep Burgundy, Traditional Maroon, Antique Gold, Espresso, and Muted Brown).

## Technology Stack

- Semantic HTML5 (`lang="ms"`)
- Modern CSS3 with custom properties, CSS Grid, Flexbox, and native scroll snap (no Tailwind runtime CDN or build step)
- Vanilla JavaScript (zero runtime dependencies, no frameworks, no tracking or analytics)
- Local PNG/JPG image assets and inline SVG icons
- Native `<dialog>` lightbox modal and native `<details>`/`<summary>` FAQ accordions
- Google Fonts: `Cormorant Garamond` and `DM Sans` with system fallbacks

## Folder Structure

```text
.
├── .gitignore
├── BUILD-BRIEF.md          # Implementation specification (reference only)
├── README.md
├── assets/                 # Original source photographs (kept untouched)
├── references/             # Original Stitch design exports (kept untouched)
└── site/                   # Self-contained deployable static website
    ├── index.html
    ├── styles.css
    ├── main.js
    └── assets/
        ├── images/
        │   ├── apple-touch-icon.png
        │   ├── favicon.png
        │   ├── ijasydali_wordmark_burgundy_transparent.png
        │   └── studio.jpg
        └── garments/
            ├── kain_selisih_depan_green.png
            ├── kain_selisih_depan_yellow_1.png
            ├── kain_selisih_depan_yellow_2.png
            ├── kain_duyung_blue.png
            ├── kain_duyung_green.png
            ├── kain_duyung_red.png
            ├── kain_selisih_depan_brown.png
            └── kain_susun_belakang_red.png
```

Only the contents of `site/` are needed to host the finished website. All paths inside `site/` are relative and case-correct for GitHub Pages repository subdirectories or any static host.

## Local Preview (Windows PowerShell)

Using Python (recommended):

```powershell
cd e:\Tools\projects\ijasydali-thread-needle\site
py -m http.server 8080
```

Then open `http://localhost:8080` in your browser. Press `Ctrl+C` in PowerShell to stop the server.

Alternatively, using Node.js:

```powershell
cd e:\Tools\projects\ijasydali-thread-needle\site
npx serve -l 8080 .
```

## Updating the Website

### 1. Change the WhatsApp number

Open `site/main.js` and edit the `CONFIG` object at the top of the file:

```js
var CONFIG = {
  whatsappNumber: '60199062138',
  whatsappDisplay: '019-906 2138',
  generalMessage:
    'Assalamualaikum Pn. Alijah, saya berminat untuk menempah baju kurung daripada Ijasydali Thread & Needle. Boleh saya tahu lebih lanjut mengenai tempahan?'
};
```

This automatically updates every general WhatsApp button, the displayed phone number in the footer, and the garment-specific enquiry links inside the modal viewer. For instant no-JS accuracy, also update the static `href="https://wa.me/..."` and `019-906 2138` fallback values in `site/index.html`.

### 2. Add a new garment photograph

1. Save the new image (ideally portrait `9:16`, e.g. `1080×1920`, PNG or optimised JPG) into `site/assets/garments/`. Use lowercase filenames with underscores and matching case.
2. Add an entry to the `GARMENTS` array in `site/main.js`:
   ```js
   {
     id: 'kain_example',
     group: 'kurung-pahang',
     src: 'assets/garments/kain_example.png',
     category: 'Kurung Pahang',
     skirtStyle: 'Kain Duyung',
     colour: 'Warna / Perincian',
     alt: 'Deskripsi gambar dalam Bahasa Melayu'
   }
   ```
3. Add a matching `<figure class="garment-card">` inside the corresponding category track in `site/index.html` with the next `data-garment-index` number (e.g. `8`), and update the initial counter text (e.g. `1 / 4`) and slide `aria-label` values.

### 3. Modify garment descriptions

Update the `category`, `skirtStyle`, `colour`, and `alt` fields in the `GARMENTS` array in `site/main.js`. That single source updates the gallery card captions, accessible button labels, lightbox viewer details, and generated WhatsApp enquiry messages. Also mirror the visible caption/alt text in `site/index.html` so it matches before JavaScript runs.

### 4. Update the FAQ

Edit the `<details class="faq-item">` blocks inside `<section id="soalan-lazim">` in `site/index.html`. Put the question inside `<summary><span>...</span>...</summary>` (keep headings out of `<summary>`) and the answer inside `<div class="faq-answer"><p>...</p></div>`. Keep the `open` attribute only on items that should start expanded.

### 5. Replace the introductory studio photograph

Save your replacement photo as `site/assets/images/studio.jpg` (portrait `3:4` works best, around `1080px` wide) or update the `<img src="...">` path, `width`, `height`, and descriptive Bahasa Melayu `alt` text inside `<section id="kenali-pn-alijah">` in `site/index.html`.

Note: The current `site/assets/images/studio.jpg` is a web-optimised (`1080×1620`) copy of the supplied `assets/studio_2.jpg` (sewing machine needle and thread in warm lighting). The original `assets/studio.jpg` and `assets/studio_2.jpg` remain untouched in `assets/`.

## Preparing for Static Deployment

1. Confirm only the contents of `site/` are published (do **not** publish `references/`, source `assets/`, or `BUILD-BRIEF.md`).
2. When deploying to GitHub Pages, either configure the Pages source/artifact to upload the `site/` directory directly, or copy the contents of `site/` into the publishing branch/directory.
3. Because every asset link in `site/index.html`, `site/styles.css`, and `site/main.js` uses relative paths (such as `assets/garments/...`), the site works cleanly both at a root domain and under a repository subdirectory (e.g. `https://username.github.io/repository-name/`).
