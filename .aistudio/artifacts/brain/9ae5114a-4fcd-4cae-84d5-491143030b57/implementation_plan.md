# Module Space Architects — Editorial Website Implementation Plan

This plan defines a complete redesign of the Module Space Architects website into an editorial, Noren-inspired international architecture monograph across four main pages and ten individual project pages.

## User Review & Critical Decisions

> [!IMPORTANT]
> The decisions below reflect your Phase 1 selections and establish how assets, branding, and studio contact details will be rendered across the site.

- **Confirmed Decision 1 — Project Imagery & Gallery Asset Allocation**: The four supplied high-resolution photographs (`Home.Hero_Background`, `Home.About`, `About.About`, `Footer`) will anchor the homepage hero, studio sections, About hero, and charcoal footer. To populate individual project covers without mixing photos between projects and while staying within the platform's 6-image generation limit, six priority project slots will receive bespoke generated architectural renders, while the remaining four archive entries will feature custom architectural SVG elevation plates tailored to their project typology.
- **Confirmed Decision 2 — Adaptive Brand Logo Treatment**: The supplied red `Module Space` mark will render in its original red on all light surfaces (scrolled header, white studio introduction) and as a crisp white inverted mark on dark hero overlays, the dark navigation drawer, and the charcoal footer.
- **Confirmed Decision 3 — Studio Contact & Enquiry Handling**: The Contact page and Footer will display the confirmed `Hyderabad, Telangana, India` atelier location and `studio@modulespace.in` inquiry address. Unsupplied phone numbers and social links remain omitted rather than fabricated, and the enquiry form will validate all required fields and provide a clean client-side confirmation summary with a direct email handoff option.

---

## 1. Overview & Core Concept

- **What It Does**: Presents Module Space Architects as an international architectural studio through a cohesive editorial portfolio spanning a 9-section Homepage, a filterable 10-project Archive, 10 dedicated Project Detail monographs, a Studio Profile page, and a Project Enquiry page.
- **Target Audience**: Government and institutional bodies, private residential patrons, corporate developers, and commercial real estate clients.
- **Key Value**: Replaces generic templates, glassmorphism, and heavy neumorphic boxes with restrained Swiss-editorial typography, generous negative space, asymmetric grid compositions, and photography-first storytelling.

---

## 2. User Experience & Visual Design

### Key User Flows
1. **Home Discovery**: Visitors land on a full-viewport dark architectural hero, scroll through the white studio introduction, asymmetric philosophy spread, 6-project Selected Works grid, studio feature, numbered capabilities list, 4-stage methodology sequence, and closing enquiry invitation.
2. **Portfolio Filtering & Exploration**: On `/projects`, visitors filter the 10-project catalog via clean text-based category controls (`All Projects`, `Religious & Spiritual`, `Residential`, `Educational`, `Institutional`, `Sports & Recreation`). In the `All Projects` view, Projects `01–09` appear in a 3×3 grid above Project `10` (`Bheemavaram Farm House`), which spans full width as a featured monograph.
3. **Project Storytelling**: Selecting any project routes to its unique monograph page with a full-bleed opening frame, editorial overview, verified specifications grid, project-specific gallery compositions, design approach narrative, and circular Previous/Next project links with preview thumbnails.
4. **Studio Profile & Commission Enquiry**: Visitors explore the studio's five-stage delivery approach on `/about`, or submit a validated project brief on `/contact` with instant inline validation and confirmation feedback.

### Visual Identity & Theme
- **Aesthetic Direction**: International architecture publication meets contemporary studio monograph—calm, disciplined, asymmetric, and photography-led.
- **Color System**:
  - `--bg-white`: `#FFFFFF` (primary editorial sections)
  - `--bg-warm`: `#F7F7F5` (alternating canvas & scrolled header)
  - `--bg-stone`: `#EEECE7` (supporting architectural plates & subtle contrast blocks)
  - `--ink-primary`: `#171717` (primary charcoal headings & active links)
  - `--surface-dark`: `#101010` (deep charcoal footer & full-screen menu overlay)
  - `--ink-muted`: `#777777` (secondary descriptions & index numbers)
  - `--border-hairline`: `#E6E4DF` (1px editorial dividers)
  - `--accent-red`: `#F90100` (sparingly applied focal markers and subtle active cues)
- **Typography & Hierarchy**:
  - *Headings & Navigation*: `Manrope` (Medium `500` primary editorial weight, `400` light contrast accents), tight negative tracking, deliberate line breaks (`text-wrap: balance`), zero all-caps shouting on display headlines.
  - *Body Prose*: `Inter` (`400` regular), comfortable 65–75ch reading measure, relaxed 1.65–1.75 line height, tabular numerals for project indices (`01`–`10`).
- **Component Styling & Layout**:
  - **3-Zone Sticky Header**: Transparent with white links/inverted logo over dark hero headers; smoothly transitions on scroll to a warm-white bar with charcoal typography and the original red logo mark. Includes an accessible full-screen dark overlay menu with scroll locking and keyboard focus trapping.
  - **Zero-Pill & Anti-Clutter Discipline**: Unboxed text-only category filters with hairline underlines, clean unboxed project metadata (`01 / Category`), numbered capability rows separated by `1px` `#E6E4DF` dividers without decorative icons, and zero floating stat cards over photographs.

### Interactive Feedback & Motion
- **Restrained Editorial Motion**: Smooth opacity + subtle vertical entrance reveals triggered via `IntersectionObserver`, gentle image scale (`1.035`) on project hover with subtle title contrast shift, hairline underline sweeps on text links, and smooth scroll-to-top route transitions.
- **Accessibility**: Full `prefers-reduced-motion` support disabling transitions, visible high-contrast focus outlines, semantic landmarks, and 44px+ touch targets on mobile.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Pure Editorial CSS Architecture vs. Glassmorphic Overrides**
  - *Chosen Approach*: Replace the existing glassmorphic/neumorphic style layer with a dedicated architectural design token system built around `#FFFFFF`, `#F7F7F5`, `#EEECE7`, `#171717`, `#101010`, `#777777`, and `#E6E4DF`.
  - *Why*: Eliminates conflicting `!important` overrides, enforces consistent `Manrope`/`Inter` typographic hierarchy, and achieves the crisp publication quality of the Noren reference.
  - *Alternatives Considered*: Patching the existing blush-pink neumorphic stylesheet (rejected because soft rounded shadows and pink surfaces conflict directly with the architectural brief).

- **Decision 2 — Asset Allocation Strategy Across 10 Projects**
  - *Chosen Approach*: Use the 4 supplied studio assets strictly in their designated global slots (`Home Hero`, `Home Studio`, `About Hero`, `Charcoal Footer` subtle backdrop), generate 6 bespoke architectural renders for priority projects (`Hare Krishna Gokula Kshetram`, `Srihari Raju Farm House`, `MGU Engineering Colleges`, `Farm House`, `Gym & Indoor Stadium`, `Bheemavaram Farm House`), and render bespoke architectural SVG elevation plates on warm `#EEECE7` stone paper for the remaining four entries (`Arch Gate`, `Gaushala`, `ISRO`, `Yadadri Temple`).
  - *Why*: Adheres strictly to the rule against mixing photos across projects while respecting platform image-generation limits and avoiding broken or generic stock imagery.
  - *Alternatives Considered*: Reusing the 4 supplied photos across multiple project cards (rejected to maintain strict visual integrity per project).

- **Decision 3 — Honest Unfabricated Metadata & Enquiry Feedback**
  - *Chosen Approach*: Display verified project titles, numbers, and categories alongside neutral, editable specification slots (`Project type`, `Location`, `Scope of work`, `Status`) and clean Hyderabad + `studio@modulespace.in` contact info, paired with a working validation + confirmation banner and optional `mailto:` draft launch on form submission.
  - *Why*: Preserves studio credibility without inventing fake square footages, clients, awards, or team biographies.

---

## 4. Technical Architecture & Data Strategy

```
┌──────────────────────────────────────────────────────────────────────┐
│                         Application Shell                            │
│  Route Effects (Title, Meta, Scroll Reset) + Keyboard/Motion Guard   │
├──────────────────────┬──────────────────────────┬────────────────────┤
│   Persistent Header  │     Page View Router     │  Charcoal Footer   │
│  (Scroll-Aware +     │  /             Home      │  (Inverted Logo +  │
│   Fullscreen Menu)   │  /projects     Archive   │   Hyderabad Info)  │
└──────────┬───────────┴──/projects/:id Detail────┴─────────┬──────────┘
           │              /about        Studio              │
           │              /contact      Enquiry             │
           │                                                │
┌──────────▼────────────────────────────────────────────────▼──────────┐
│                     Structured Content & Media Layer                 │
│  ┌────────────────────┐  ┌────────────────────┐  ┌────────────────┐  │
│  │  Studio Narrative  │  │ 10 Project Records │  │  Media Plate   │  │
│  │  Capabilities (06) │  │ & Category Mapping │  │  Renderer      │  │
│  │  Processes (04/05) │  │ (Strict Asset Map) │  │  (Photo / SVG) │  │
│  └────────────────────┘  └────────────────────┘  └────────────────┘  │
└──────────────────────────────────────────────────────────────────────┘
```

### Data Model & State
- **Studio Data Store**: Holds verified studio introduction copy, 6 numbered capabilities, 4-stage homepage process, 5-stage About methodology, and confirmed Hyderabad / `studio@modulespace.in` contact metadata.
- **Project Catalog Store**: Typed array of all 10 projects in exact numerical order (`01` through `10`), storing `number`, `slug`, `title`, `category`, `overview`, `designIntent`, `facts` (type, location, scope, status), `coverAsset` (photo path or elevation plate ID), and `galleryPlates` (isolated per project).
- **Interactive State**:
  - *Header & Menu State*: Tracks scroll offset (`window.scrollY > 40`) for header surface transition and `isMenuOpen` for body scroll locking, Escape dismissal, and focus trapping.
  - *Projects Filter State*: Client-side category filter (`activeCategory`) filtering `projects` cleanly with live count updates and layout switching between the `01–09` grid + `10` featured band (`All Projects`) and matching filtered results.
  - *Enquiry Form State*: Controlled validation checking required fields (`fullName`, `email`, `projectType`, `location`, `message`), inline error messaging, and submission confirmation banner with `mailto:` dispatch option.
