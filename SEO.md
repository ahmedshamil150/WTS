# SEO implementation

This document describes the SEO system for `wellnesstechsolutions.pk` and the manual
steps that still need an account owner (Google/Bing) to complete.

## What is implemented

### Server-rendered metadata

The Worker serves the SPA shell but replaces the document head before sending HTML:

- Route-specific `<title>` and meta description
- Canonical URL on every route (trailing slashes and old UUID product URLs are normalised)
- `robots` directives, including `noindex` for `/admin`, unknown routes and missing products
- Open Graph and Twitter card tags
- `hreflang="en-PK"` and `x-default`
- `geo.region` / `geo.placename` for Rawalpindi
- JSON-LD structured data
- A `<noscript>` fallback with the page heading, intro, body sections, FAQs and internal
  links so crawlers that do not execute JavaScript still see the core content

Implementation: `worker/src/lib/seo.ts`, `worker/src/routes/seo.ts` and
`worker/src/index.ts`.

### Route metadata and structured data

| Route | Primary intent | Schema |
|---|---|---|
| `/` | ultrasound equipment and repair Pakistan | Organization, LocalBusiness, WebSite, ItemList |
| `/products` | ultrasound machines, probes, parts | ItemList, BreadcrumbList |
| `/products/category/:slug` | category keywords | ItemList, BreadcrumbList |
| `/products/:slug-id` | product long-tail keywords | Product, BreadcrumbList |
| `/repairs` | ultrasound repair services | Service, FAQPage, BreadcrumbList |
| `/ultrasound-machine-repair-pakistan` | machine repair | Service, FAQPage, BreadcrumbList |
| `/ultrasound-probe-repair-pakistan` | probe repair | Service, FAQPage, BreadcrumbList |
| `/ultrasound-machine-maintenance-pakistan` | maintenance | Service, FAQPage, BreadcrumbList |
| `/ultrasound-machine-price-pakistan` | price research | Service, FAQPage, BreadcrumbList |
| `/ultrasound-repair-<city>` | local repair intent (Rawalpindi, Islamabad, Lahore, Karachi, Peshawar, Faisalabad, Multan, Gujranwala, Sialkot, Hyderabad, Quetta, Abbottabad) | Service (City areaServed), FAQPage, BreadcrumbList |
| `/sell-used-ultrasound-machine-pakistan` | sell, buy-back and refurbishment | Service, FAQPage, BreadcrumbList |
| `/guides` | guide hub | ItemList, BreadcrumbList |
| `/guides/*` | informational long-tail (buying, faults, probe care, maintenance, used equipment, probe costs, compatibility, probe types, portable vs cart, refurbished vs new) | Article, FAQPage, BreadcrumbList |
| `/about`, `/contact` | brand and local intent | Organization, LocalBusiness, BreadcrumbList |

Shared keyword copy lives in `shared/seoContent.ts`; route resolution for the Worker is
in `worker/src/lib/seo.ts`; client-side updates are in `web/src/store/seo.ts`.

### Crawl files

- `GET /robots.txt` — allows the storefront, blocks `/admin` and `/api/`, points to the sitemap
- `GET /sitemap.xml` — static pages, service pages, guides, categories and every active product, with image entries for product galleries
- `assets/robots.txt` — static fallback for the Pages mirror

The sitemap is generated from D1 on each request and cached for one hour. New products
appear automatically without a rebuild.

### Crawlable information architecture

- Header and footer link to products, repairs, guides, about and contact
- Footer links to every repair service page and every city repair page
- Repairs page links to the core service pages, all twelve city pages and the buy-back page, and shows the shared FAQ
- Home and repairs `<noscript>` fallbacks list every city page link for non-JS crawlers
- Guides hub links to every guide and service page
- Category pages link to individual products using keyword-rich URLs
- Product URLs use the form `/products/<product-name>-<uuid>`; legacy UUID URLs
  canonicalise to the keyword-rich URL, and products created with older non-UUID ids
  keep the short `/products/<id>` form

### Other on-page work

- Keyword-led H1s on home, products and repairs
- Descriptive alt text on product and content images
- Functional site search (`/products?q=...`) matching the WebSite SearchAction
- Static home metadata for the Pages mirror and social previews

## Manual launch checklist

These steps need access to Google/Bing or the domain DNS and cannot be done from code.

1. **Google Search Console** — add `wellnesstechsolutions.pk` as a Domain property, verify
   by DNS (Cloudflare makes this easy), then submit
   `https://wellnesstechsolutions.pk/sitemap.xml`.
2. **Bing Webmaster Tools** — add the site, import from Google Search Console if possible,
   and submit the same sitemap.
3. **Google Business Profile** — create or claim the Rawalpindi listing with the same name,
   address, phone number and website used in the LocalBusiness schema.
4. **Rich Results Test** — validate the home, repairs and a product URL at
   <https://search.google.com/test/rich-results>.
5. **PageSpeed Insights** — check the live home, repairs and product pages on mobile.
6. **Canonical domain** — keep `https://wellnesstechsolutions.pk` as the canonical host.
   The `wts-storefront.pages.dev` mirror should not be promoted; it points its canonical
   tags at the custom domain.
7. **Content cadence** — publish one useful guide or service update per month and add it
   to `shared/seoContent.ts` so the sitemap and internal links update automatically.

## Target keyword map

| Page | Main terms |
|---|---|
| Home | ultrasound machine repair Pakistan, ultrasound equipment Pakistan |
| Repairs | ultrasound repair services, ultrasound machine technician |
| Machine repair | ultrasound machine repair, ultrasound fault diagnosis |
| Probe repair | ultrasound probe repair, transducer repair Pakistan |
| Maintenance | ultrasound machine maintenance, preventive maintenance |
| Price guide | ultrasound machine price in Pakistan, ultrasound cost |
| City pages | ultrasound repair Rawalpindi, Islamabad, Lahore, Karachi, Peshawar, Faisalabad, Multan, Gujranwala, Sialkot, Hyderabad, Quetta, Abbottabad |
| Buy-back | sell used ultrasound machine, buy broken ultrasound equipment, ultrasound trade-in |
| Used buying guide | used ultrasound machine Pakistan, second-hand ultrasound |
| Probe cost guide | ultrasound probe repair cost Pakistan, probe replacement |
| Compatibility guide | Toshiba Aplio probe compatibility, Xario probe |
| Probe types guide | convex, linear, endocavitary and specialty ultrasound probes |
| Portable vs cart | portable vs cart-based ultrasound machine |
| Refurbished guide | refurbished vs new ultrasound machine Pakistan |
| Machines category | ultrasound machines for sale in Pakistan |
| Probes category | ultrasound probes and transducers Pakistan |
| Spare parts category | ultrasound spare parts Pakistan |
| Guides | ultrasound buying guide, probe care, common faults, maintenance checklist |

## Files

- `shared/site.ts` — business details, service areas, category copy
- `shared/seoContent.ts` — service and guide pages plus shared repair FAQ
- `shared/structuredData.ts` — JSON-LD builders
- `shared/slugs.ts` — product and category URL helpers
- `worker/src/lib/seo.ts` — route metadata, HTML injection, robots and sitemap
- `worker/src/routes/seo.ts` — `robots.txt` and `sitemap.xml` endpoints
- `web/src/store/seo.ts` — client-side document head updates
- `web/src/store/pages/ContentPage.tsx`, `GuidesPage.tsx` — SEO content rendering
- `web/index.html` — static shell metadata

## Deployment note

`wrangler.toml` sets `run_worker_first = true`. The home page and the SPA shell are real
files in `dist`, so without it Cloudflare serves them straight from static assets and the
Worker never gets a chance to inject route metadata. Keeping the Worker first for every
request lets non-HTML files fall through unchanged to the `ASSETS` binding.
