# Nuxt Content Starter

Look at the [Nuxt Content documentation](https://content.nuxt.com) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Opskrifter i Storyblok

Opskrifterne ligger i mappen "Opskrifter" i Storyblok-spacet Almaskoekken. Sitet viser de publicerede.

Kopiér `.env.example` til `.env`, og indsæt spacets Preview-nøgle som `NUXT_STORYBLOK_TOKEN`. Samme variabel skal sættes i Netlify.

### Se rettelser i Storybloks editor

Editoren kræver https, også lokalt. Lav certifikatet én gang:

```bash
mkdir -p .certs && mkcert -cert-file .certs/localhost.pem -key-file .certs/localhost-key.pem localhost
```

Start derefter sitet med `npm run dev:storyblok`. Preview-adressen i Storyblok er `https://localhost:3020/`.
