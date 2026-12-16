# front-magasin-offline

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

Configure `API_URL` in `src/.env` (see `src/.env.example`). It must point to the API base
URL, for example `http://localhost:3333/api/v1` for the local backend. The products page
requests `${API_URL}/products`. Restart Vite after changing the file. This URL is embedded
in the frontend and must not contain secrets.

The interface uses Vuetify, registered in `src/main.ts` with its global styles and theme.

### Compile and Hot-Reload for Development

```sh
npm run dev
```

The PWA manifest and service worker are enabled in development on localhost (or HTTPS).
Vite's development service worker does not precache the complete application, so use
`npm run build` followed by `npm run preview` to test a production offline reload.

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
