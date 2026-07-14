# PRD — Srinivasan S. Designer Portfolio (Clone)

## Original Problem Statement
User shared a URL to a UI/UX Designer portfolio: https://designer-showcase-150.preview.emergentagent.com/
Instructed to proceed with best judgment. Built as a **1:1 clone** of the editorial designer portfolio for **Srinivasan S.** (Chennai, IN).

## Architecture
- **Frontend only** (no backend integrations required)
- **Stack**: React 19 + React Router 7 + Tailwind CSS + Framer/lucide-react
- **Contact**: Static `mailto:` / `tel:` / external links (no email API, no DB)
- **Fonts**: Instrument Serif (display) + DM Sans (body) + JetBrains Mono (labels)
- **Palette**: warm cream `#f4f1ea` + ink `#171613` + orange accent `#ff5b1f`
- **Routes**:
  - `/` — Home (Hero, About, Selected Work, Process, Toolkit, Practice, Behance, Contact)
  - `/case/:slug` — Case study (spatial-living, rapido-ambulance, savesmart, meetmind-ai)

## Core Requirements
- Editorial magazine-style layout with left/right side rails
- Big serif display type, monospace metadata, warm cream background
- 4 case studies with 10 sections each (Overview, Research, Persona, Journey, IA, Wireframes, Design System, Key Features, Prototype, Learnings)
- Fully responsive, animated (scroll reveal, marquee, scroll progress bar)
- All external links (resume, behance, figma prototypes, mailto, tel) working

## What's Been Implemented (2026-01)
- ✅ Home page with 8 sections and hero portrait
- ✅ 4 case study detail pages fully built with:
  - Header meta + hero image + metrics
  - Overview / Problem / Solution
  - Research stats (big numeric hierarchy)
  - Persona card with quote, goals, frustrations
  - Journey map (6 steps on a timeline)
  - Information Architecture (4 column IA)
  - Wireframes (4 generated abstract screens matching brand accent)
  - Design System (Typeface, Accent swatch, Color palette, Components)
  - Key Features numbered grid
  - Live prototype preview + Open Case Study / Live Prototype CTAs
  - Learnings (4 numbered)
  - "Next Project" hand-off card
- ✅ Fixed top bar with animated scroll progress + live IST clock
- ✅ Fixed vertical side rails (lg+)
- ✅ Marquee of UX terms in hero
- ✅ Scroll-reveal animations across all sections
- ✅ 100% frontend E2E test pass (iteration_1.json)
- ✅ Contact CTA row (Email/Phone/Location/Behance) with hover states
- ✅ Footer with copyright, quick links, back-to-top

## Backlog / Future
- **P1** – Add smoother page transitions (framer-motion route transitions)
- **P1** – Add a working contact form (SendGrid/Resend integration) for potential clients to reach out
- **P2** – Add case study filtering by tag (AR/VR, Fintech, AI, Healthcare)
- **P2** – Add a MDX-driven "Notes" / blog section for design write-ups
- **P2** – SEO metatags per case study (Open Graph images, JSON-LD)
- **P2** – Light/dark theme toggle
- **P3** – Search / cmd-k navigation

## Personas
- **Recruiter / hiring manager** – Wants to quickly evaluate skill depth & case studies
- **Design lead** – Reviews process quality, systems thinking, and craft
- **Peer / mentor** – Explores learnings, prototypes, tools
