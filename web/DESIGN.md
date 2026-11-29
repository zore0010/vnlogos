# vnlogos web: design system

## Product

vnlogos is a free, MIT-licensed catalog of Vietnamese brand, bank, dish and place logos. It ships
with an npm package, a CDN, a JSON export and a Logo Studio for restyling dishes and line icons.

Users are developers adding a logo to an app, and designers who need a local mark quickly. The
primary job is to find the right logo in seconds and take it in the right format.

Modes: the home page is a restrained Persuade surface, since the library itself is the pitch. The
library, the logo pages and the docs are Operate and Read surfaces, where scanning and precision
matter more than expression.

## Concept: chàm and vôi

Chàm is the indigo dye of Vietnamese village cloth. Vôi is the lime-white of plastered walls.
Gold leaf (vàng lá) is the one warm accent and is used sparingly. The interface is a quiet
surface, so the logos carry the colour.

Dark is the default. Light is supported and uses the same system.

## Colour

| Name | Light | Dark | Role |
| --- | --- | --- | --- |
| Vôi | `#f4f4f0` | | Light background |
| Đêm | | `#0d1120` | Dark background |
| Mực | `#161a2e` | `#eceef7` | Text |
| Chàm | `#2b3d8c` | `#8fa3ef` | Primary: buttons, focus, links |
| Vàng lá | `#7d5a10` | `#e3b45c` | Gold accent: drum, Ninh Bình dots |
| Son đất | `#b6361f` | `#e8583f` | Destructive and seal red |

Muted text meets 4.5:1 on its surface in both modes. Logos sit on their own plate or background,
never on a tinted version of the page.

## Type

- **Be Vietnam Pro** does the interface, body copy, buttons and labels. It is built for
  Vietnamese diacritics, which matters on a bilingual site.
- **Alegreya** is the display face, used for headlines only. It is a literary serif with
  Vietnamese support, and it gives the page a voice without decoration.
- **JetBrains Mono** is for code and install commands only.

Rules: no all-caps labels, no monospace for ordinary labels, no single accented word in a
headline, and no arrows appended to links.

## Components

- **Logo cards** are flat cards with one border. Hover changes the border and lifts the card two
  pixels. Nothing else moves.
- **Buttons:** one primary action per view, in chàm (light) or periwinkle (dark).
- **Focus:** a 2px ring in the primary colour, offset from the element.
- **Search** is a visible field in the header on tablet and up, and the hero search is the main
  entry point on the home page. The ⌘K palette is the shortcut, not the only way in.
- **Motion:** 150 to 250ms, transform and opacity only. Reduced motion turns everything off.

## Principles

1. The logos are the hero. The first screen shows the search, the drum and real brand tiles,
   not claims about the product.
2. Structure encodes content. No decorative numbering, no eyebrow labels above every heading, no
   dot-separated metadata strings.
3. Each piece of copy does one job, in the interface's voice, in plain words.

## Status

Redesigned: colour and type tokens, the root layout, the header and the hero.

Still on the inherited tokens, so they pick up the new colours and fonts but not new layouts:
the library grid, Logo Studio, the dish gallery, the docs, the request form and the legal pages.
The next pass rebuilds those.

## Not changed

Routes, the EN and VI copy, the SEO helpers, the page-view counter, the GitHub star fetch, the
Ninh Bình footer canvas, the theme script, the Worker and the deploy pipeline. The redesign is
the presentation layer only.
