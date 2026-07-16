# EWX Design System

A premium, editorial design language for a sustainability & governance advisory firm.
Reference feeling: D.E. Shaw, Stripe, Vercel — restrained, confident, precise. Explicitly avoids
generic "eco/CSR" visual clichés (no leaf icons, no gradient greenwash, no stock photography).

## 1. Principles

1. **Restraint is the luxury.** Whitespace and hairline rules carry more weight than color or ornament.
2. **Editorial, not decorative.** Type is the primary design material — large serif display headlines,
   small tracked-caps eyebrows, a disciplined grid.
3. **Evidence over adjectives.** Numbers, regulatory specifics, and named service lines instead of
   marketing fluff.
4. **Motion earns its place.** Every animation reveals structure (stagger, scroll-reveal, page
   transition) — never decoration for its own sake. Respects `prefers-reduced-motion`.

## 2. Color

Warm paper ground, near-black ink, a single restrained deep-pine accent used sparingly (links,
underlines, small markers) — never as large color blocks.

| Token | Light | Dark | Use |
|---|---|---|---|
| `background` | `oklch(98.5% 0.004 90)` warm paper | `oklch(13% 0.006 90)` ink | page ground |
| `foreground` | `oklch(16% 0.01 90)` near-black | `oklch(96% 0.004 90)` | text |
| `accent` (pine) | `oklch(32% 0.06 155)` deep pine green | `oklch(72% 0.09 155)` | links, markers, focus |
| `muted-foreground` | `oklch(46% 0.01 90)` warm gray | `oklch(65% 0.01 90)` | secondary text |
| `border` | `oklch(16% 0.01 90 / 10%)` | `oklch(96% 0 0 / 12%)` | hairlines only |
| `card` | paper, 1px hairline border, no shadow by default | | |

No saturated greens-as-brand-color at scale; the pine accent appears as thin underlines, small dots,
numerals, and hover states — never as a filled hero background.

## 3. Typography

- **Display / editorial serif** — `Fraunces` (optical, high-contrast, warm) for H1/H2 and pull quotes.
  Tight tracking (`-0.02em` to `-0.03em`), large sizes (clamp up to 7rem on hero).
- **Body / UI sans** — `Inter` for body copy, nav, buttons, labels. Neutral, highly legible at small sizes.
- **Eyebrow labels** — 11–12px, `Inter`, uppercase, `+0.14em` tracking, muted-foreground or accent.

Type scale (fluid via `clamp`):
- Display: 3.25rem → 7rem
- H1: 2.5rem → 4.5rem
- H2: 2rem → 3rem
- H3: 1.375rem → 1.75rem
- Body-lg: 1.125rem → 1.375rem
- Body: 1rem
- Small: 0.875rem

Line-height: 1.05–1.1 for display/headings, 1.6–1.7 for body.

## 4. Layout & Spacing

- Container max-width: `1440px`, gutters `1.5rem` mobile / `4rem` desktop.
- Section vertical rhythm: `py-24` mobile → `py-40` desktop.
- Grid: 12-column, asymmetric hero splits (e.g. 7/5, 8/4) rather than centered symmetry.
- Hairline rules (`border-t border-border`) divide sections instead of background-color blocks or shadows.

## 5. Motion (Framer Motion)

- **Page transition**: fade + 8px vertical rise, ~400ms, ease `[0.22, 1, 0.36, 1]`.
- **Scroll reveal**: elements fade/rise 16px into view once, staggered 60–90ms per sibling.
- **Nav**: transparent-over-hero → blurred/solid + hairline border on scroll past threshold.
- **Hover**: underline-reveal on text links (width 0→100%), 1–2px lift + border-color shift on cards.
- Durations: micro 150–200ms, standard 300–400ms, page-level 400–600ms. All eased, never linear.
- All motion gated behind `useReducedMotion` / CSS `prefers-reduced-motion`.

## 6. Components (shadcn/ui primitives + custom)

- `Container`, `Section` — layout primitives with the spacing scale above.
- `Eyebrow` — tracked uppercase label.
- `SiteHeader` — sticky, transparent→solid on scroll, mobile sheet nav.
- `SiteFooter` — dense editorial sitemap.
- `RevealOnScroll` — Framer Motion scroll-triggered wrapper.
- `PageTransition` — route-level fade/rise wrapper.
- `ServiceCard`, `StatRow`, `PullQuote`, `PersonaCard`, `CaseStudyCard`, `ArticleCard` — content-specific
  cards, all hairline-border, no shadow, minimal radius (`--radius: 0.25rem`).
- shadcn primitives used as-is where generic: `Button`, `Badge`, `Accordion`, `Tabs`, `Separator`,
  `Input`, `Textarea`, `Label`, `Select`, `Sheet`, `Dialog`, `NavigationMenu`.

## 7. Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `footer`) on every page.
- Visible focus rings (`ring-2 ring-accent ring-offset-2`) on all interactive elements — never removed.
- Color contrast AA minimum (ink-on-paper exceeds AAA; accent-on-paper checked ≥ 4.5:1).
- All motion respects `prefers-reduced-motion: reduce` (transitions collapse to opacity-only/instant).
- Forms: labelled inputs, `aria-invalid`/`aria-describedby` on error, visible error text (not color-only).
