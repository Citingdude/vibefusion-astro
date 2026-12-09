# Vibefusion business context

This document is the source of truth for the business, brand, and content decisions that guide website work. Editable site content (prices, packages, projects, FAQ, contact details) lives in `src/data/site.ts`.

## Positioning

Vibefusion is a **one-person business** run by Glenn. It builds fast, professional websites for **small local businesses**: horeca (restaurants, cafés, bakeries), local shops, and service professionals (hairdressers, therapists, tradespeople).

- **Region:** Halen, Diest and surroundings (Belgium).
- **Core promise:** a professional website for your business, without the hassle, at a clear, fixed price.
- **Voice:** brand voice, "we" / "Vibefusion". Warm, direct and personal, in plain Dutch without technical jargon. Tech names (Astro, Payload) appear only as small supporting details.
- **The person behind the brand:** Glenn is mentioned only in the "Achter Vibefusion" section on `/over-ons`. Don't pretend to be a bigger team: the strengths of being small (one fixed point of contact, short lines, local) are selling points.
- **Differentiators:** one personal point of contact, local (can visit in person), fixed prices, modern and fast technology.

## Offer

Two packages, shown with "vanaf" (starting) prices excl. VAT. After an intro call the client gets a fixed quote.

| Package | Price | Tech | For whom |
| --- | --- | --- | --- |
| **Essentieel** | vanaf €1.000 | Astro (static) | Info rarely changes; Glenn makes content edits on request. |
| **Flexibel** | vanaf €2.500 | Astro + Payload CMS | The client wants to edit menus, opening hours, photos and news themselves. |

Recurring and extra services:

- Hosting & maintenance (monthly)
- Content changes on request (mainly for Essentieel clients)
- Local SEO & Google Business Profile

Process: Kennismaken (free) → Voorstel & vaste prijs → Ontwerp & bouw → Lancering & nazorg.

## Information architecture

Dutch (nl-BE) is the site language.

| Page | Purpose |
| --- | --- |
| `/` | Hero → audiences → packages → work → process → "Waarom Vibefusion" → CTA |
| `/aanbod` | Packages, comparison table, extras, process, FAQ |
| `/werk` | Project showcase |
| `/over-ons` | Brand story, working values, short "Achter Vibefusion" intro of Glenn |
| `/contact` | Direct contact channels, what to share, FAQ |

Old URLs redirect: `/websites` → `/aanbod`, `/werkwijze` → `/aanbod#werkwijze`, `/cases` → `/werk`, `/over-mij` → `/over-ons`.

## Visual direction

- **Clean, modern, professional.** Lots of whitespace, crisp cards with soft shadows, neutral near-white canvas.
- **Brand colour:** logo purple `#6666cc` (`brand-600`), used as a restrained accent. Dark `ink` sections provide contrast.
- **Typography:** Geist (variable, self-hosted) for headings and body. Headings are semibold with tight tracking.
- **Tokens:** components use semantic tokens, never raw hex values. Surfaces: `bg-canvas`, `bg-surface`, `bg-subtle`, `bg-muted`, `bg-ink`. Text: `text-fg`, `text-fg-muted`, `text-fg-subtle`. Lines: `border-line`, `border-line-strong`. Brand: `bg-primary`, `text-primary-strong`, `bg-primary-soft`. Layout utilities: `wrapper` and `section`.
- **Core components:** `AppButton` (primary / secondary / ghost / inverted), `AppBadge`, `AppIcon`, `AppSectionHeader`, `AppPortrait`.

## Content still needed

Placeholders are marked with `TODO` in the code. Do not present them as facts:

- real projects (name, sector, description, URL, screenshot);
- portrait photo (optional) and a short personal intro for the "Achter Vibefusion" section;
- email, phone and VAT number;
- prices for hosting & maintenance, content changes and local SEO;
- testimonials from clients (none shown yet).
