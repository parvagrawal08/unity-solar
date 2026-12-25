# Unity Solar Website

Standalone React + Vite source export for the Unity Solar website. The exported source and public assets are included; generated dependencies and Replit-specific system files are not.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally


```sh
npm install
npm run dev
```

Vite prints the local development URL (normally http://localhost:5173).

## Build for hosting

```sh
npm run build
```

Upload the contents of the generated `dist/` directory to a static web host. To preview the production build locally, run `npm run preview`.

The app is configured for a site hosted at the domain root. Its images and favicon are served from the included `public/` folder.
