# Nihat Rzali — Portfolio

A personal portfolio for Nihat Rzali, a first-year Computer Engineering student at ADA University. The site is plain HTML, CSS, and JavaScript so it can be hosted on GitHub Pages without a build step.

This folder is the shared foundation: navigation, footer, visual system, and responsive page shells. Page writing, project details, memories, journal entries, and the Growth Tree are not built yet.

## Pages

- `index.html` — Home
- `about.html` — About, with space reserved for the Growth Tree
- `projects.html` — Project card layout
- `memories.html` — Gallery layout
- `journal.html` — Entry list and reader layout

## Structure

```text
my-portfolio/
├── index.html
├── about.html
├── projects.html
├── memories.html
├── journal.html
├── css/
│   ├── style.css
│   ├── about.css
│   ├── projects.css
│   ├── memories.css
│   └── journal.css
├── js/
│   ├── main.js
│   ├── growth-tree.js
│   └── journal.js
└── images/
    ├── profile/
    ├── projects/
    └── memories/
```

`css/style.css` holds the shared layout, color, navigation, and footer. Page stylesheets only adjust that page’s grid. `js/main.js` opens and closes the mobile menu. `growth-tree.js` and `journal.js` are reserved for later and are not loaded yet.

Profile illustrations are stored as PNG files in `images/profile/`:

- `n2.png` — home hero
- `n3.png` — Growth Tree center
- `nihat.png` — About profile

They are not placed on the pages yet.

## Run it locally

Open `index.html` in a browser, or serve the folder so relative paths behave like GitHub Pages:

```powershell
py -m http.server 5500
```

Then visit `http://127.0.0.1:5500/`.

## GitHub Pages

Publish this folder as the site root. Internal links and assets use relative paths. No framework or install step is required.

Git is initialized locally only. There is no remote repository yet.
