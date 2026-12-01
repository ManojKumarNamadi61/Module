# Module Space Architects — Revised Website Plan

## Approved direction

This revision follows the user's latest visual instruction in preference to the earlier restrained direction: deliver a visibly polished, smooth, premium interface, built around the uploaded original logo and its sampled bright red (`#F90100`). Do not use black as a UI color. Use Inter throughout and set text tracking to `-0.77px`. Apply glassmorphism broadly to navigation, panels, image captions, cards and controls; pair each content card with light neumorphic depth, soft highlights and rounded corners. Keep the surfaces bright—warm white, blush, pale rose, translucent white—with the logo red as the main accent. Motion should feel fluid and intentional: layered entry, reveal on scroll, animated hover, smooth menu opening and page navigation, while honoring reduced-motion settings.

The latest layout instruction still requires an orderly grid: a responsive 12-column structure, aligned project cards, even spacing, no masonry, and no scattered or overlapping tiles. Projects 01–09 form a clean three-column by three-row desktop archive; Project 10 is a separate full-width feature. Cards may have soft depth and hover elevation but stay aligned.

## Scope and content

The site includes Home, Projects, About, Contact and ten unique data-driven project detail pages. Shared elements include the sticky glass header, keyboard-accessible full-screen navigation, branded footer, responsive sections, status feedback, route-specific metadata and a not-found state. Project archive filters work without page reloads, and detail pages have correct previous/next navigation.

Use the ten exact project titles and category assignments from the source brief. Do not invent clients, dates, locations, sizes, awards, construction details, completion status, technical claims, team members or social profiles. Keep project records, contact settings and approved asset paths straightforward to update. The project photos/galleries and verified studio contact details have not been supplied; their placeholders remain clearly disclosed and no substitute is presented as a project photograph.

## Logo and visual asset policy

The supplied `Logo-single.png` is the actual studio mark. Use that original file unchanged in the site header and footer beside the studio name, and as the favicon where suitable. Its visible red was measured at approximately `#F90100`. Do not redraw or replace the mark. Continue to identify photographic placeholders until approved project/studio imagery is supplied; do not mix media between projects.

## Pages

1. **Home (`/`)** — viewport-height hero with “Architecture Beyond Boundaries.” and the supplied supporting statement; Explore Projects and Start a Project actions; studio introduction; philosophy about space/light/materials/context/function/human experience; six selected projects in aligned grid cards; studio statement; six capabilities; four Discover/Concept/Develop/Deliver stages; enquiry invitation; shared footer.
2. **Projects (`/projects`)** — image-ready hero, functional category pills, Projects 01–09 in aligned three-column grid, separate Project 10 full-width feature, consistent tile sizes after filtering and working links.
3. **Project detail (`/projects/:slug`)** — unique slug and correct title/category for each project; reusable hero, overview, verified facts only, project-specific media placeholders, neutral editable project note, previous/next navigation and enquiry CTA.
4. **About (`/about`)** — image-ready hero, source-based studio introduction and vision, five aligned approach stages, shared capability grid, no invented team profiles.
5. **Contact (`/contact`)** — conversation intro, clear placeholders for missing verified contact details, accessible validated Full Name / Email Address / Phone Number / Project Type / Project Location / Message form, and honest recipient-not-configured status. Never claim an email was sent unless an actual verified delivery destination is set.

## Technical approach and delivery

Use the existing Vite + React + TypeScript + React Router project, with reusable page/component/data modules, responsive CSS Grid, IntersectionObserver reveals and CSS-based motion. Use native semantic controls, visible focus states, strong legibility on bright surfaces, a skip link, reduced-motion support, lazy loading for suitable images, and no broken media routes. Maintain `/manus-routes.json` for `/`, `/projects`, `/projects/:slug`, `/about` and `/contact`.

Use the managed Preview workflow, resolve actionable diagnostics, run TypeScript/production build checks, verify routes and the project/category data, and save code changes as a managed checkpoint. Public publication is not included without a separate request.
