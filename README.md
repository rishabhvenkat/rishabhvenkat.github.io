# Rishabh — portfolio

Vite + React site (navy/teal theme, animated ASCII portrait, tabbed experience, project carousel).

## Run
```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

## Edit your content
Everything lives in **`src/data.js`** — name, intro, links, about, experience, projects. Search for `TODO`.

- Photo: `public/assets/me.jpeg` (About section)
- ASCII portrait: `public/assets/profile-cutout.png` (needs a transparent background; tweak `asciiCrop` in data.js)
- Project screenshots: drop images in `public/assets/` and point `image:` at them

## Deploy
Push to GitHub and import it on Vercel or Netlify (build: `npm run build`, output: `dist`).
