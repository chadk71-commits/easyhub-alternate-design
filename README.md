# EasyHub alternate design

A light gray and white redesign of the EasyHub login and landing page. Built with Next.js and Tailwind CSS.

This is a design sample. The sign-in form is not connected to any backend, and the text under each of the six sections (Perform, Serve, Retain, Manage, Train, Grow) is placeholder copy.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where things are

- `app/page.tsx`: page content and the six sections
- `components/`: Header, SignIn, PillarSection, Footer, Logo
- `tailwind.config.ts`: brand colors (blue #0080C6, gold #FFC20E, navy #002A5E)

## Deploy

`netlify.toml` is set up for Netlify. Connect the repo there as a new site; do not point it at the live EasyHub site.
