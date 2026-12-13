# Unslop pass

Done with the unslop skill (unslop by Damir Sokolovsky, @heydamir, CC BY 4.0) on November 24, 2026.

## Audit

Medium slop: a real forest and lime palette with a careful product mock, wrapped in the usual landing page tells. Polish mode for palette and type, with layout fixes where sections read as a template.

- Pill badge above the headline ("Now in private beta"): `src/app/page.tsx`, hero
- Lime blur blob and a radial dot-grid wash behind the hero and the waitlist panel: `page.tsx`, `.dot-grid` in `globals.css`
- 700 weight display headings everywhere, including blog prose h2 and the 404
- Uppercase tracked mono eyebrows on every section: `Heading` in `page.tsx`, `blog/page.tsx`
- Every section heading stacked and centered
- Trailing periods on headlines ("...before it happens.", "Questions, answered." and four more)
- Template headlines: "Everything a forecast needs. Nothing it doesn't.", "Simple pricing that grows with you.", "Teams sleep better with Tallyrise."
- "Trusted by teams who would rather be building" over fictional logos, with mixed uppercase mono and bold logo styles
- Six equal feature cards, each with a dark icon tile
- Three equal step cards with huge outlined lime numbers
- Two floating cards on the product mock with a looping `float` animation; colored window dots
- "Most popular" and "2 months free" pills; pill buttons, nav, form and toggle; plus icon in a round pill
- Three equal testimonial cards with the middle one painted lime
- Colored shadow on the featured plan (`shadow-forest/25`); `transition` catch-alls on links and buttons

## Direction

- Product: Tallyrise, revenue forecasting for small teams, built from billing, bank and CRM data and redrawn every morning
- Character: steady, plain-spoken, early-morning bright
- World: the first coffee and the ledger: forest-green books, one lime highlighter
- Moments: the forecast chart in the hero product view (lime area, actual line turning dashed at Today); the featured Team plan
- Signature: the Today marker, a solid line that turns dashed where the forecast starts; it splits the hero chart and runs under the three steps (step one solid, the rest dashed)

## Passes

- Spacing: section headings as a left title with the body to the right; features and steps on one rhythm with hairlines instead of boxes
- Color: blob and dot washes removed; lime kept for the chart, the primary buttons and the featured plan; neutral window dots; colored shadow replaced by a neutral one
- Icons: feature icons inline at 18px in forest, no tiles; FAQ plus at 18px, stroke 1.5, no pill
- Copy: no trailing periods on headlines; specific headings ("Twelve months ahead, redrawn every morning", "Free to start, $39 a month for teams", "What beta teams tell us", "Common questions"); logo strip says "Teams in the private beta"
- Type: display headings at 500, sentence case mono eyebrows, tabular figures in the mock and prices
- Layout: features and steps as plain columns; testimonials with one large quote beside two smaller ones
- Details: controls at 8px radius, panels at 16px, "Most popular" and "2 months free" as quiet text; the mock's floating cards moved inside it as an activity row and a scenario row
- Visuals: the product view stays the hero visual
- Motion: float loop removed; the chart's one-time line draw shortened to 1.2s on the shared ease-out curve; named transitions only

screenshot-2: Pricing section. screenshot-3: Features section.
