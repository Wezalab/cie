# CIE SARL website

Bilingual (English/French) multi-page site built with React, TypeScript and Vite.

```bash
npm install
npm run dev      # local development
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
```

- `src/components/` – one component per page, with its copy in both languages
- `src/router.tsx` – small client-side router; pages and their URLs are listed in `src/App.tsx`
- `src/i18n/` – language state and the `<T en fr />` helper
- `src/assets/` – images and fonts; `public/profile.pdf` is the downloadable company profile
