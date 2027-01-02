# SDB Plantation website

React 19 source with an esbuild production pipeline and static prerendering. English and Kannada content lives in `src/lib/i18n.js`. Contact details live in `src/lib/site.js`. Existing photographs are in `public/assets`.

## Local development

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run build
npm test
npm run preview
```

Open `http://127.0.0.1:4173`. Set `PORT` to use another port. Rebuild after source changes. The preview server serves the generated `dist` directory.

## Cloudflare Pages settings

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Root directory | Directory containing package.json |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | Set `NODE_VERSION` to `22` |

The project produces static files and needs no server-side runtime. A deployment ZIP contains the **contents** of `dist` at its root. No deployment is performed by the build.

## Content and styling

The recovered `styles/site.css` is compiled CSS. Put new rules in `styles/overrides.css` or `styles/accessibility.css`, which are included after it. Images and fonts are served locally. The enquiry and review forms prepare WhatsApp messages for the visitor to send. There is no backend or automatic submission service.
