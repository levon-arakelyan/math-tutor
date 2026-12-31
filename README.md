# MatExams

The site (matexams.com) of three math tutors: Levon, Lilit and Varuzhan Arakelyan. Made with React and Vite. The first page, the pages
of the exams and the free lessons are in Armenian, and SAT and ACT have English pages too.

```
npm install
npm run dev
```

## Before publishing

1. `src/config/site.js`, `FORM.ACCESS_KEY`: the key of the contact form from https://web3forms.com. Without it the form
   shows an error.
2. When the site is online, add it and `sitemap.xml` to https://search.google.com/search-console.

## Publishing

Each push to `main` publishes the site on GitHub Pages: see `.github/workflows/deploy.yml`. The domain is set in
Settings → Pages of the repository, where the source must be "GitHub Actions".

## Where things are

| Path | Contents |
|---|---|
| `src/content/` | All texts: teachers, programs, platform, formats, questions |
| `src/config/` | Contacts, addresses, icons, the puzzles at the top |
| `src/config/pages.js` | All pages and their addresses. A new page is added here, and the sitemap and the footer get it by themselves |
| `src/content/exams.js`, `lessons.js` | The pages of the exams and the free lessons, with their titles for search results |
| `src/content/legal.js` | The privacy policy. Change it when the form, the map or the hosting changes |
| `src/content/texts-en.js` | The texts of the English pages |
| `src/content/seo.js` | The title and the description of the first page in search results |
| `src/config/seo.js` | The other tags for search engines and shared links |
| `src/components/` | One component for each part of the page |
| `src/styles/tokens.css` | Colors, fonts, sizes |
| `public/og.png`, `public/og-en.png` | The pictures that are shown with shared links, Armenian and English |
| `public/favicon.svg`, `public/favicon.png` | The icon in the browser and in search results |
| `public/platform/` | Pictures of the learning platform |
