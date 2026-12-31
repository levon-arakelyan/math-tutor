# MatExams

The site (matexams.com) of three math tutors: Levon, Lilit and Varuzhan Arakelyan. One page in Armenian, made with React and Vite.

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
| `src/content/seo.js` | The title and the description in search results |
| `src/config/seo.js` | The other tags for search engines and shared links |
| `src/components/` | One component for each part of the page |
| `src/styles/tokens.css` | Colors, fonts, sizes |
| `public/og.png` | The picture that is shown with a shared link |
| `public/platform/` | Pictures of the learning platform |
