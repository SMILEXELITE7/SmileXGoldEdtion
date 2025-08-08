# SmileX — Netflix Gold Edition (Landing Page)

Dark (black/red) bilingual landing page with purchase modal (Discord or phone).

## Files
- `index.html`: Main page structure
- `styles.css`: Dark theme styles
- `script.js`: i18n (EN/AR), dynamic content, modal, copy-to-clipboard

## Quick start
- Open `index.html` in your browser.
- Switch language with the `AR/EN` button in the navbar.

## Customize contact
Edit the constants at the top of `script.js`:
```js
const CONTACT = {
  discordUrl: 'https://discord.gg/your-server',
  phone: '+000 000 0000'
};
```

## Edit content
- Update features or plan lists inside `script.js` in `featuresData` and `planData` for both `en` and `ar`.

## Deploy
- Any static host works (GitHub Pages, Netlify, Vercel).
- Or on Windows, double-click `index.html` to preview locally.

## Brand
- Site name: `SmileX`
- Product: `Netflix Gold Edition` 