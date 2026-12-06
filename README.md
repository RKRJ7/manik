# Manik

An integrated filmmaking workspace for screenwriting, storyboarding, production
planning, script discovery, interactive learning and 3D set design with AI-assisted
suggestions. Named in tribute to Satyajit Ray.

## Run locally

Requires Node.js 22 or later.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Fill in `.env.local` locally. Open `http://127.0.0.1:4174`.

```sh
npm run build
node --test tests/*.test.js
```

## Features

- Structured screenplay editor, scene registry, drafts, FDX and Fountain exports
- Shot lists, storyboards, breakdowns, scheduling, call sheets and post-production
- Original sample listings and released-film references with credited sources
- Interactive cinematography applications, exercises and sample completion records
- 16 procedural 3D sets and 38 editable assets, cameras, lighting and GLB export
- Offline design proposals and authenticated OpenAI and Gemini suggestions
- Supabase accounts, private cloud workspaces and storage, public listing publication
- Explicit import of a device's guest work into an account

## Database and hosting

Follow [DEPLOYMENT.md](DEPLOYMENT.md). Apply both SQL migrations before using
cloud saves. A Vercel function and SPA route configuration are included. Sign in to open the workspace. Scripts, sets and attachments are saved to Supabase. IndexedDB is read only when importing earlier work.

Payments, legal assignments, institute review and accredited credentials are not
live services. Sample transactions and awards remain clearly labelled demonstrations.

## Credits

Full upstream lab credits and retained licenses are in
[public/labs/NOTICE.txt](public/labs/NOTICE.txt). External tools credit their
creators beside each lesson. Procedural 3D assets are original to this project.
Released-film posters and screenplay links are credited in the catalogue; their
inclusion does not offer film rights for sale. Landing media and other third-party
assets retain their owners' rights. No blanket license is granted for those assets.

See README.txt for earlier implementation notes and artwork provenance.
