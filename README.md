# Wither Archive

Browse community-built Minecraft Wither designs and look up related terms.

## Run locally

```sh
npm ci
npm run dev
```

Open `http://localhost:3000/wither/`.

The first run downloads the archive indexes and builds thumbnails. Run `npm run images`
to refresh them. `SKIP_PREVIEW_DOWNLOAD=1` skips thumbnail generation and still updates
the indexes. `npm run build` exports the site to `out/`.

## Embed in another application

Archive files with a supported format open in Crea in a new tab. Embed hosts can
[override the viewer by file type](EMBED_API_DOCUMENTATION.md#viewer-buttons) and add
their own import buttons. The parent helper and TypeScript declarations are in
`public/embed-api.js` and `public/embed-api.d.ts`.
