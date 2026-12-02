# XAddToList

React + Vite app that adds items to a list and lets you remove them.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## How it works

- Type into `input[name="item"]` and click Add or press Enter; empty input is ignored.
- Items show in a `<ul>`, each with a Remove button, and the input clears after adding.
- With no items the list shows "No items yet. Add your first one!"

## Deploy (Vercel)

```bash
npx vercel --prod
```
