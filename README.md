# arakelyantutor.am

The site of three math tutors: Levon, Lilit and Varuzhan Arakelyan. One page in Armenian, made with React and Vite.

```
npm install
npm run dev
```

## Before publishing

1. `src/config/site.js`: the phone number, and the names in Telegram and Instagram. Now they are invented.
2. `src/content/prices.js`: the prices and the length of the lessons. Now they are invented.
3. `public/photos/`: add the photos, and write their names in `photo` in `src/content/teachers.js` (`'levon.jpg'`).
   Until then the first letter of the name is shown.
4. Set `IS_DRAFT` in `src/config/site.js` to `false`, and remove the `robots` line in `index.html`, so that search
   engines can find the site.

## Where things are

| Path | Contents |
|---|---|
| `src/content/` | All texts: teachers, programs, platform, prices, questions |
| `src/config/` | Contacts, addresses, icons, the puzzles at the top |
| `src/components/` | One component for each part of the page |
| `src/styles/tokens.css` | Colors, fonts, sizes |
| `public/platform/` | Pictures of the learning platform |
| `public/og.png` | The picture that is shown with a shared link |
