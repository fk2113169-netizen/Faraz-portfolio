# Faraz Ahmed, portfolio

Live: https://faraz-portfolio-chi.vercel.app

Built with React and Vite. The statue, column, knight and posters are drawn in code with WebGL and canvas.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes the production site in `dist`. `npx vite build --mode single` makes one HTML file in `single` that opens without a server.

## Where things are

- `src/Intro.jsx`: the opening
- `src/Cosmos.jsx`: the statue and its hover
- `src/Golden.jsx`: the golden ratio spiral, with its squares in `sign.js` (intj), `sisyphus.js` and `chess.js`
- `src/Library.jsx`: the bookshelf, with the books, covers and lines in `books.js`
- `src/data.js`: projects and links
- `src/Lead.jsx`: leadership posters, work and study
- `src/Extras.jsx`: skills, hobbies, languages
- `src/End.jsx`: contact section
- `api/send-email.js`: sends the contact form through Resend (needs `RESEND_API_KEY` in Vercel)

Every push to `main` goes live on Vercel.
