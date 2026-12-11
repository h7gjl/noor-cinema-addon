# Noor Cinema Add-on

A minimal Stremio-compatible demo add-on for testing the add-on installation flow.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:7000/manifest.json`.

## Deploy on Render

- Create a **Web Service** from this GitHub repository.
- Runtime: **Node**.
- Build command: `npm install`.
- Start command: `npm start`.
- No environment variables are required.

After deployment, use the public service URL with `/manifest.json` as the add-on manifest URL.

## Scope

This project contains one public demo video (Big Buck Bunny). It is not a catalogue of current commercial films and does not provide copyrighted movies or subscription streams.
