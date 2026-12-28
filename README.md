# devofc.top — complete, runnable, free-deployable site

This package turns the public https://www.devofc.top website into a ready-to-run
project: one command to run it locally, and one drag (or one command) to put it on
a free host.

## What's inside

    devofc-top/
      public/                     the whole website, exactly as the live site serves it
        index.html                home
        about/ api/ apipage/ bot/ contact/ feedback/ fulldp/ profile/ service/
        settings/ whatsapp/react/ whatsapp/vote/     the other 12 pages
        _next/static/chunks/      40 JS chunks + 3 stylesheets + fonts
        manifest.json  sw.js  robots.txt  sitemap.xml  icons / logo / images / animations
        404.html  _headers  .nojekyll               (added in this package for hosting)
      server.js                   zero-dependency Node static server (pretty URLs, MIME, cache)
      package.json                npm start -> node server.js
      netlify.toml                Netlify config (publish dir = public)
      vercel.json                 Vercel Next.js config (builds app routes and serves public assets)
      Procfile / render.yaml      Render / Node-host config
      .github/workflows/pages.yml GitHub Pages auto-deploy workflow
      DEPLOY-FREE.md              step-by-step free hosting guide

## Run it

    cd devofc-top
    node server.js
    # open http://localhost:3000       (change port: PORT=8080 node server.js)

Without Node:

    python3 -m http.server 8080 -d public
    npx serve public

IMPORTANT: do not double-click public/index.html. The site loads its scripts from
root paths like /_next/static/..., which only work over http(s) - on a server or
a host.

Quick check:

    curl -s http://localhost:3000/ | grep -o '<title>[^<]*'
    # <title>E TECH OFC | Official Website of Elvis billy

## Deploy for free

See DEPLOY-FREE.md - Cloudflare Pages, Netlify Drop, Vercel, GitHub Pages, Render,
Surge, Firebase Hosting (plus custom domain).

## What was fixed / added in this package

- server.js - pretty URLs (/about -> about/index.html), 404 page, correct MIME types,
  long cache for /_next/static/*, safe path handling; listens on $PORT.
- 404.html, _headers, .nojekyll (GitHub Pages needs .nojekyll because of _next/).
- sitemap.xml - the copied file was actually an HTML page, not XML; replaced with a
  real sitemap listing all 13 URLs.
- netlify.toml, vercel.json, Procfile, render.yaml, .github/workflows/pages.yml.
- README.md, DEPLOY-FREE.md.
- Checked: every internal link / asset referenced by the 13 pages and by the JS/CSS
  exists in public/ (0 missing).

## Limits (be aware)

The live devofc.top is a Next.js app. Login, WhatsApp pairing, coins, the API center
and admin actions are Server Actions that run on its server - they are not part of
a public website snapshot. All pages render, but actions that need that server will
fail. For a real backend (login, pairing, payments, admin, sounds, 234 routes) use
server.js + lib/herokuapi.js from the EMMYHENZ V4 full source package.


## Local API (added in this revision)

The real devofc.top client talks to 6 plain REST endpoints and 43 Next.js
Server Actions. The 6 REST endpoints are now implemented in `server.js`:

    GET  /api/auth/session                       -> {}
    GET  /api/autoreply                          -> {success, data:{text,image,sticker,voice,scope}}
    POST /api/autoreply                          -> saves (type, keywords, text, scope, file, oldKeyword, edit, delete)
    GET  /api/autoreply?current=1&type=..&keyword=..  -> stored image/sticker blob
    GET / POST / DELETE /api/call-set            -> video/voice call settings + uploaded media
    POST /api/bot/upload-thumb                   -> {success, url} (key + file)
    GET  /api/bot/thumb?key=..                   -> stored thumb

Data lives in `data/store.json`, uploads in `uploads/` (both created automatically).
The 43 Server Actions (loginToDashboard, generatePairingCode, deployMassReaction,
saveAutoReactChannel, ...) run on the original Next.js server - their code never
reaches the browser. Names, ids and argument shapes are in API-CONTRACT.md.
`sounds/` (error / success / pop / etc. UI sounds) were added to public/sounds/.
