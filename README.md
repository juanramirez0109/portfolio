# Juan Daniel Ramirez — Portfolio

Personal portfolio site: React 19, TypeScript, Vite, Tailwind CSS, and Three.js.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Edit content

- Name, email, phone, LinkedIn, photo, resume link: `src/data/profile.ts`
- Sections: `src/sections/` (About, Services, Experience, Projects, Skills, Contact)
- Images and resume PDF: `public/`

## Deploy

Pushing to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`.
