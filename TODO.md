# TODO — Module Space Architects

## 1. [x] Shared brand, grid, navigation, and responsive website shell
- Create a completely new website for Module Space Architects. It must not look like a conventional architecture company website, construction website, interior design template or generic portfolio.
- Apply the latest user direction: premium smooth motion, glassmorphism broadly across the UI, and soft neumorphic depth for cards and controls. Keep the palette bright and blush-red using the sampled logo red `#F90100`; do not use black. Avoid noisy, cluttered decoration.
- Use light warm white, blush and rose-tinted glass surfaces with the original logo’s primary red `#F90100`; no black UI surfaces or black text.
- Use Inter throughout the UI and text. Apply `letter-spacing: -0.77px` consistently; keep type crisp, legible and properly scaled.
- Build a responsive 12-column desktop grid with strong alignment, intentional but grid-bound spans, consistent margins/gutters, generous whitespace, and balanced image/text proportions. **Use regular aligned row/column grid patterns only; do not use masonry, scattered cards, or uncontrolled overlaps.** On the Projects page, show Projects 01–09 in a three-column by three-row desktop grid, then show Project 10 as one large featured full-width project. Recompose layouts responsively for tablet and mobile; do not merely shrink desktop layouts.
- Provide sticky navigation with logo/brand position on the left; Home, Projects, About, Contact and Start a Project on the right; transparent hero state where suitable; frosted state on scroll; smooth background transitions; correct logo variant when actual variants are supplied; and elegant hover/focus states.
- Provide a premium full-screen menu overlay. When open, it remains fixed, the background page remains fixed and background scrolling is locked; menu content can scroll independently; links enter subtly; and the menu has an accessible close interaction. Main navigation must work.
- Include shared reusable navigation/footer, semantic HTML, visible focus states, useful alt text, responsive type and image crops, mobile touch targets, no horizontal overflow or overlap, and smooth scrolling. Respect reduced-motion preferences and keep browsing accessible when motion is reduced.
- Implement page-load reveals, staggered text, scroll-triggered section reveals, gentle movement, suitable image-mask reveal, subtle project hover/zoom/overlay/title transitions, natural button transitions, and smooth page navigation; motion must not obstruct browsing.
- The uploaded original `Logo-single.png` is the real studio mark; use that exact asset in the header, footer and favicon. Do not redraw the mark. Do not fabricate, mislabel, or mix project photographs; do not invent team members, names, qualifications, social links, contact details, clients, locations, sizes, construction details, dates, awards, completion claims, or technical specifications. Keep image and contact settings easy to replace. Use visibly identified photo placeholders until approved project assets/details are provided.

## 2. [x] Homepage `/`
- Build a full viewport-height, image-ready architectural hero with headline “Architecture Beyond Boundaries.”, supporting statement “Creating thoughtful spaces through architectural vision, spatial intelligence and design precision.”, Explore Projects CTA, Start a Project CTA, and scroll indicator. Reveal the image/graphic, headline, and supporting text with controlled motion and provide appropriate reduced-motion behavior.
- Add the white minimal studio introduction with studio label, large centered 4–5-line text based on: “Module Space Architects approaches architecture as the thoughtful creation of meaningful environments. Through design exploration, spatial clarity and technical precision, the studio develops spaces that respond to their context and purpose.” Use generous space and do not add unnecessary images/cards.
- Add an aligned editorial architectural-philosophy section with headline “Designing Spaces. Shaping Experiences.”, a large image-ready area, concise philosophy text about space, light, materials, context, functionality, and human experience, and a secondary detail-image placeholder/caption.
- Add “Selected Works” and the line “A collection of architectural environments shaped by purpose, context and design.” Show these six works in a regular aligned grid: Hare Krishna Gokula Kshetram; Srihari Raju Farm House; Farm House; Gym & Indoor Stadium; Yadadri Temple; MGU Engineering Colleges. Include project number/category, distinct working detail links, and a View All Projects link.
- Include a spatial grid-led studio section with a link to About Us; “Integrated Design Expertise” with all six disciplines and their descriptions; and “From Vision to Realisation” with four numbered stages: Discover — understand the client, site, requirements and project context; Concept — develop architectural concepts and spatial ideas; Develop — refine design, technical details and documentation; Deliver — coordinate the project through its required delivery stages.
- Include a restrained enquiry CTA with “Let's Create Something Meaningful.”, “Have a project in mind? Let's explore the possibilities together.”, Start a Project, and Contact Us.

## 3. [x] Projects archive `/projects` and data-driven project details
- Projects archive: image-ready hero approximately 50% viewport height, title “Projects”, and a functional All Projects / Religious & Spiritual / Residential / Educational / Institutional / Sports & Recreation filter. Use minimal pill controls with restrained depth and clear active state. Filtering must happen without unnecessary reloads.
- Show Projects 01–09 as a 3-column by 3-row desktop grid and Project 10 as a separate full-width featured tile. Tiles include project number, title, category, working detail link, suitable hover motion and controlled overlay. Preserve consistent aligned tile dimensions when filtering; maintain the featured treatment for Project 10 when applicable. Do not add fake statistics or unnecessary content.
- Use these exact records and category assignments:
  1. Hare Krishna Movement – Entrance & Exit Arch Gate — Religious & Spiritual
  2. Gaushala — Religious & Spiritual
  3. Hare Krishna Gokula Kshetram — Religious & Spiritual
  4. Srihari Raju Farm House — Residential
  5. MGU Engineering Colleges — Educational
  6. ISRO — Institutional
  7. Farm House — Residential
  8. Gym & Indoor Stadium — Sports & Recreation
  9. Yadadri Temple — Religious & Spiritual
  10. Bheemavaram Farm House — Residential
- Give all ten projects unique URLs and correct content via a reusable detail-page template. Each detail page includes a large image-ready hero with project title/number/category; an editorial overview; only verified project information; project-specific gallery slots that never use another project's media; concise design context grounded in available content; previous/next project navigation with title/image-ready preview and working links; a Contact Us CTA and shared footer. Do not invent missing information; use concise neutral copy or clearly marked editable placeholders.

## 4. [x] About page `/about`
- Create an image-ready hero approximately 50% viewport height with title “About Us” and refined overlay/reveal.
- Add an editorial studio introduction with company statement, approved-image placeholders, philosophy and design expertise.
- Include “Architecture with Purpose. Spaces with Meaning.” and explain the aspiration to create thoughtful, functional and enduring environments.
- Show five aligned, animated approach stages: 01 Understanding; 02 Research & Planning; 03 Concept Development; 04 Design & Coordination; 05 Delivery.
- Show a compact grid composition of the same six capabilities without unnecessary repeated descriptions. Include team content only if real team photos and actual information are provided; otherwise omit invented team members. Finish with enquiry CTA and shared footer.

## 5. [~] Contact page `/contact` and honest enquiry delivery state
- Create an image-ready hero approximately 50% viewport height with title “Contact” and a smooth reveal.
- Include “Let's Start a Conversation.” and “Every meaningful project begins with a conversation. Tell us about your vision.”
- Provide a grid-based contact-information area that accepts only verified studio email, phone, address, and supplied social links. When those details are unavailable, clearly mark editable content placeholders rather than inventing data.
- Create an accessible enquiry form with Full Name, Email Address, Phone Number, Project Type, Project Location, and Message; proper labels and validation; clear error/status feedback; and working interactions. No verified recipient or submission service was provided. Do not claim that an enquiry was sent unless it is delivered. Clearly indicate that delivery is unconfigured until the verified contact destination is set, and keep the destination easy to update.
- Show the verified studio location only when available. Include shared footer.

## 6. [x] Shared footer, route behavior, content data, performance and metadata
- Footer includes the original company logo, short studio description, working navigation, verified contact information when supplied, social links only when supplied, and copyright. Use a light red-tinted glass surface, never a black background.
- Keep navigation and all internal links functional across Home, Projects, About, Contact, and all ten project detail routes. Add route titles and SEO-friendly metadata, a not-found state, reusable page sections/project records/detail template, and clear content update points.
- Optimize and lazy-load suitable images; avoid missing-asset errors by using the identified placeholder state until real approved media is added. No external or AI-generated image may be represented as one of the actual projects.
- Serve `/manus-routes.json` with the route set derived from the implementation: `/`, `/projects`, `/projects/:slug`, `/about`, `/contact`. Prepare an efficient static production build.

## 7. [x] Runtime, accessibility and delivery
- Keep the implementation maintainable, componentized, responsive at desktop (1440px+, 1280px, 1024px), tablet (768px, 834px) and mobile (390px, 375px, 360px), and free of horizontal overflow, overlap, broken links, and fabricated content.
- Resolve actionable language diagnostics; run the project's build/check commands and HTTP checks, confirm the static route manifest is JSON and the key routes/data behavior are sound. Do not use browser/screenshot automation unless explicitly requested or needed to debug a reported defect.
- Save the finished work to a managed checkpoint; public publication is a separate step and is not authorized by this request.
