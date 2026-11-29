# Karim El Agamy — Portfolio

A cinematic portfolio site for video editor Karim El Agamy. Six doors lead into the
different chapters: Home (showreel), Work, Commercial, BTS, Info (experience, skills
and CV) and Contact.

Built with React, TypeScript, Vite and Tailwind CSS.

## Running locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
```

## Structure

```
src/
  pages/         Home, Work, Commercial, BTS, Info, Contact, project detail
  components/    Six-door grid, navigation, player, footer, shared UI
  data/          portfolio.ts — profile, projects, videos and all page copy
  context/       door transition state
public/
  assets/        door imagery and portraits
  Karim_El_Agamy_CV.pdf
```

Content is edited in `src/data/portfolio.ts`; imagery lives in `public/assets/`.

## Deployment

Static build, deployable to any host. Production runs on Vercel.
