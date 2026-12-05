# Echjay website prototype: handoff

Prototype of the reduced-scope Echjay site. Open `index.html` in a browser; no server is needed.

## Build and structure

```
node _src/build.mjs        # regenerates all 28 HTML pages from _src/data.mjs
```

| Path | Purpose | WordPress equivalent |
| --- | --- | --- |
| `_src/data.mjs` | All content: products, awards, certificates, plants, journey, contact | ACF options page and custom post types |
| `_src/build.mjs` | Header, footer, breadcrumbs, product card, product detail and page templates | `header.php`, `footer.php`, `template-parts/*`, `single-product.php`, page templates |
| `css/tokens.css` | Design tokens: colour, type, spacing, motion | `theme.json` / CSS custom properties |
| `css/site.css` | Components and page layouts | Theme stylesheet |
| `js/site.js` | Menus, enquiry drawer, catalogue filters, gallery, lightbox, form handling | Enqueued theme script |
| `products/*.html` | 17 pages generated from one product detail template | CPT `product`, single template |

Suggested custom post types: `product` (taxonomies `sector`, `product_category`), `award`, `certificate`, `plant`, `vacancy`.

Pages work without JavaScript: navigation (via the footer), all content and the full catalogue render statically. JavaScript adds dropdowns, filtering, the enquiry drawer and the lightbox.

## Prototype behaviour to replace in build

- **Forms are not connected.** The enquiry drawer and CV form check the fields, then say plainly that nothing was sent and offer a pre-filled email link. They never show a success message. In WordPress, connect them to Gravity Forms or Contact Form 7 (or similar) and keep the `product` and `product_ref` fields from the enquiry drawer.
- **"Enquire About This Product"** carries the product name and slug (for example `crown-wheels`) into the drawer. Use the client's real part or family references if they have them.
- **Catalogue filters** keep their state in the URL (`products.html?sector=non-automotive&category=gears`). The Non-Automotive page links to the catalogue with that filter already applied.
- **Certificate PDFs** link to the current site's files. Move them to the new media library at launch.
- **Vacancies:** the data model and the expandable role list are built, but no vacancies were supplied. The page shows an honest empty state and a general CV form, because the current site invites CVs at hrd@echjayindustries.com.

## Missing client assets

1. **Logo:** a horizontal lockup for the header and a reversed (white) version for dark backgrounds. Only the stacked cyan logo exists; it is used as supplied. The white logo at `/images/logo-white.png` on the current site returns a 404.
2. **Clean product cutouts:** consistent studio photographs on white with no watermark. Every product photo carries an Echjay watermark in the corner.
3. **Non-automotive product photos:** these are shot on a grey vignette (flanges and railway tyres; rings, nozzles and tube sheets; legs and cones). They are shown full-bleed for now and need reshooting to match the others.
4. **Plant photography:** Rajkot Plant 1, Jiyana Plant 2 and the Pune division. The current Locations page uses unrelated scenic images (a dam, umbrellas, a cityscape), so plant cards are text-only.
5. **Automotive hero:** a commercial-vehicle or application photograph. A gear inspection photo is a stand-in.
6. **Heat treatment and engineering photographs:** these sections are text-only.
7. **Certificate thumbnails:** the certificates list shows document rows without previews.
8. **Life at Echjay:** training and workplace photography, plus one approved line for each of the three culture themes.
9. **Hero video (optional):** a short manufacturing loop. A still image is used now.
10. **Sector images:** the six non-automotive tiles reuse the current site's images, which appear to be stock (port cranes are labelled "Oil and Gas", wind turbines are labelled "Heavy & General Engineering"). Confirm the licences or replace them.
11. **Legal pages:** privacy policy and terms. Footer legal links stay hidden until these are supplied.
12. **Source resolution:** some originals are 800px and were upscaled for the prototype. Supply high-resolution files.

## Unconfirmed information and source conflicts

| Item | What the prototype shows | Conflict or question |
| --- | --- | --- |
| Founding year | 1970 (Journey page) | The Locations page says Plant 1 was "established in 1960" |
| Home proof points | 1970, 2,000+ people, India's first ring rolling line (1976) | Confirm for the homepage |
| Rajkot phone | +91 281 238 7792 (contact page) | The current site footer lists +91 281 238 7482/84/85/86 |
| Capacity figures | Not shown | 70,000 t/year (Plant 1), 3,000 MT/month (Plant 2), 150,000 CW&P sets/year (Pune), 600,000 machined parts/month, and "9000 MT" with no label on About |
| Plant list | Plant 1 Rajkot, Plant 2 Jiyana, CW&P Division Pune | Palanpur Engineering & Fabrications (Navi Mumbai) is a sister company and is excluded pending approval. Confirm the plant count and ownership |
| Workforce | 2,000+ | Plant figures (1,600 + 400) agree. Confirm whether Pune is included |
| Home-page certifications | IATF 16949:2016, ISO 9001:2015, ISO 14001, ISO 45001, TISAX AL2 (as text, no badges) | The current home page still says "ISO 9001:2008 and ISO/TS 16949:2002". The PEFL entry lists older standards |
| Product categories | 7 proposed groups (Gears, Shafts, Axle & driveline, Transmission parts, Rings & flanges, Industrial forgings, Welded parts) | Draft taxonomy, needs client approval |
| Product descriptions | One to two short sentences per family, built only from facts on the current site | All are drafts for approval. No dimensions, materials or tolerances were added |
| Exhaust flanges sector | Automotive and Non-Automotive | Shown in the non-automotive gallery but stored under `/automotive/` |
| Input and motor shafts | Merged into one family | The current site has two galleries with overlapping photos |
| Technical tables | Crown wheels and pinions show the CW&P manufacturing route; ring products show ring rolling capability | These are facility capability tables taken from the machining and forging pages, not product specifications. Confirm placement |
| Process and plant filters | Not built | No reliable per-product metadata |
| Non-automotive sectors | Oil & Gas, Petrochemicals, Heavy & General Engineering, Construction, Railways & Defence, Ropeway Systems | "Agriculture & Off-Highway" appears in the brief but has no classification or image. Tractors currently sit under Automotive |
| Award to PEFL team (2024) | Listed | It was awarded to the sister company's team. Confirm it belongs on Echjay's page |
| ISRO recognition | No year shown | Year not supplied |
| Award names | Spelling normalised ("Automative Axle's" became "Automotive Axles") | Confirm the organisation names (M&M, TML) and whether to spell them out |
| Approved copy | About, Quality policy, Quality facilities and HR wording kept verbatim; obvious typos fixed ("registerd", "accross") | Confirm the light corrections |
| Pages not migrated | CSR, Sustainability, Upcoming equipment, client logo walls | Outside this phase. Client logos exist on the current site; add them as an optional module if approved |

## Design system summary

- **Colour:** brand navy `#071C35` (ink and dark sections) and cyan `#70C6D8` (primary action and signals), taken from the current site and declared in OKLCH in `css/tokens.css`. Neutrals are cool greys tinted toward the navy.
- **Type:** Archivo throughout. Headings use its 80% width at weight 700, which keeps the condensed industrial voice of the current Oswald headings in a more contemporary face. Body text is set at 100% width, weight 400.
- **Shape:** 2px radius, hairline rules and no floating cards.
- **Signature:** product images sit in an engineering drawing sheet: a grid ground, corner registration ticks and a title block showing part family, sector and view. The title block shows only real data and never dimensions.
- **Motion:** one reveal pattern; hover feedback on product frames and arrows; cross-page view transitions between the catalogue and product detail. All motion is off under `prefers-reduced-motion`.
- **Accessibility:** skip link, visible focus states, keyboard dropdowns (Escape closes them), native `<dialog>` for the enquiry drawer and the lightbox, labelled form fields with inline errors, and live regions for the filter count and form status.

## Image provenance

Every image comes from echjayindustries.com. Nothing is generated and no new stock has been added. The four capability line icons are simple process marks drawn for this prototype, not depictions of Echjay machinery.
