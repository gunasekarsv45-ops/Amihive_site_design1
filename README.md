# AmiHive Redesign - Design 1: Hive (v2)

Run locally:
    npm install
    npm run dev          (open http://localhost:5173)

Build for Netlify:
    npm run build        (upload the "dist" folder)

All text, phone, email and image paths are in src/data/site.js
To use real photos: put them in public/images and set image: '/images/name.jpg' in site.js.
Where image is '' the site shows a built-in animated UI illustration, so there are never empty slots.
