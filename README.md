# जाणीव फाउंडेशन — Website

Static React site for Janeev Foundation (Ratnagiri), built with Vite + React
Router + Tailwind CSS. Content is in Marathi, matching the approved design
reference.

## Running locally

```
npm install
npm run dev      # dev server, http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # preview the production build
npm run lint     # oxlint
```

## Structure

```
src/
  assets/images/   real photos, extracted from the foundation's printed
                   profile (Janeev Profile PDF) + the client's sample design
  components/      shared UI: Navbar, Footer, Layout, Hero, cards, etc.
  data/            all site content, as plain JS modules
  pages/           one file per route
  App.jsx          route table (React Router)
```

## Content layer — designed for the later Node backend

Every page imports content through **`src/data/api.js`**, never straight
from the sibling data modules (`siteContent.js`, `workAreas.js`,
`gallery.js`, `mediaCoverage.js`, `awards.js`). Right now those `api.js`
functions just return local data synchronously. When the Node/Express
backend is built:

1. Stand up API routes that return the same shapes (`getWorkAreas()`,
   `getGalleryItems()`, etc. already match a sensible REST response).
2. Swap each function body in `api.js` for a `fetch('/api/...')` call.
3. `submitVolunteerForm` / `submitContactForm` are already async stubs —
   point them at real `POST` endpoints.

No page or component needs to change. That's the whole migration.

## Content sources

- Nav structure, About/Vision/Mission copy, and the 8 work-area
  descriptions come from `JANEEV FOUNDATION WEBSITE WORK.docx`.
- Photos in `src/assets/images/` are real event photos pulled from
  `Janeev Profile_260715_155414.pdf` (the foundation's printed profile),
  not stock images.
- Visual style (colors, layout, nav pattern) follows the client-approved
  ChatGPT-generated design mockup.

## Known follow-ups

- A few of the extracted photos are large (400–700KB); worth running
  through an image compressor before a real production deploy.
- Bank/UPI details are intentionally left off the Donate page — add them
  once the client confirms exact account details.
- "आगामी कार्यक्रम" (Upcoming Events) has no real event data yet — wire it
  up once the client shares actual dates.
