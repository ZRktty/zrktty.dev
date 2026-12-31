# Plan: Anna's SEO feedback, step 1 (code)

## Ticket

No Plane work item yet. Branch: `tech/annas-seo-feedback`.
Source: `zrktty-seo-geo-FINAL_confirmed.pdf` (audit dated 23 December 2026, 28 findings).

## Summary

Give every page its own address, title, description, share preview and structured data, and make
every post reachable by a normal link. Code only: Sanity content, DNS and external profiles are
listed under "Not in this step".

## Files to create

- `src/constants/site.ts`: site URL, name, author, default title and description. Profile URLs come from the existing `src/data/socialLinks.json`
- `src/lib/seo.ts`: helper that builds a page's canonical, Open Graph and Twitter metadata
- `src/lib/structuredData.ts`: builders for Person, WebSite, ProfilePage and BlogPosting
- `src/components/shared/JsonLd.tsx`: renders one JSON-LD script, escaping `<` in CMS text
- `src/app/sitemap.ts`: static pages plus published posts and projects, with real modification dates
- `src/app/robots.ts`: allow all, point to the sitemap
- `src/app/opengraph-image.tsx`: default share image (1200x630)
- `src/app/(with-layout)/blog/[slug]/opengraph-image.tsx`: share image with the post title
- `src/app/(with-layout)/projects/[slug]/opengraph-image.tsx`: share image with the project title

## Files to modify

- `src/app/layout.tsx`: `metadataBase`, title template, defaults, Person and WebSite JSON-LD; `<main>` becomes `<div>`
- `src/app/(with-layout)/layout.tsx`: remove the duplicate metadata
- `src/app/(with-layout)/page.tsx`, `about`, `blog`, `projects`, `experience`: own title, description and canonical
- `src/app/(with-layout)/blog/[slug]/page.tsx`: description, canonical, article metadata, BlogPosting JSON-LD, `<time>`
- `src/app/(with-layout)/projects/[slug]/page.tsx`: canonical, share metadata, "Package on npm" label for npm links
- `src/app/(with-layout)/not-found.tsx`: add the `<main>` it loses from the root layout
- `src/app/cv/[job]/page.tsx`, `src/app/cover-letter/[job]/page.tsx`: `noindex`, and `<main>` if `PrintFrame` has none
- `src/sanity/queries.ts`: `SITEMAP_QUERY`; `_updatedAt` and a text excerpt in `POST_DETAIL_QUERY`
- `src/types/index.ts`: matching fields on the post types
- `src/proxy.ts`: 308 redirect from `/about/` to `/about`, and the same for other pages
- `src/components/Hero.tsx`: spaces between the H1 lines, one-sentence description, "since 2009" instead of "Sixteen years"
- `src/components/Blog/BlogArchiveClient.tsx`: list every post; remove the "Load archive" button
- `src/components/Blog/PostListItem.tsx`: `<time dateTime>`
- `src/constants/index.ts`, `src/constants/analyticsEvents.ts`: remove the page size and event that the button used

## Implementation steps

One commit per step, each lint-clean.

1. Site constants, SEO helper and root metadata
2. Title, description and canonical for each static page
3. Metadata for posts and projects
4. Sitemap and robots
5. Trailing-slash redirects
6. JSON-LD
7. Share images
8. Blog list: all posts as links
9. One `<main>` per page, H1 spacing, `<time>`, hero copy, npm label
10. `bun run lint`, `bun run check`, `bunx tsc --noEmit`, `bun run build`, then Playwright (headed) at all 5 viewports

## Where this differs from the audit

- **`skipTrailingSlashRedirect` stays.** PostHog's `/ingest` proxy needs it. `proxy.ts` redirects only `/about`, `/blog`, `/projects` and `/experience` paths, so `/ingest`, BotID and `/api` are untouched.
- **The sitemap query goes in `queries.ts`,** not inline, per project rules.
- **Post descriptions come from the opening text.** The `excerpt` field is empty on every post. Hand-written excerpts can come with the content step.
- **All posts are shown at once,** not paginated. There are only 12.
- **`llms.txt` is left out.** The audit itself rates it optional and unproven.

## Checks

- Every page has exactly one canonical, one `<main>` and its own title and description
- `/sitemap.xml` lists only URLs that return 200, and not `hello-world`
- `/about/` returns 308 to `/about`; PostHog events still send through `/ingest`
- JSON-LD parses, and its dates and URLs match the page
- Share images render for the homepage, one post and one project

## Mobile considerations

- Viewports to test: 375, 393, 360, 768, 1280
- Watch the hero (one extra sentence) and the longer blog list

## Not in this step

- **Sanity content:** finishing the ADOB2 post, typo table, `utm_source` links, tech tag spelling, featured project order, image alt text
- **Owner:** `www` DNS at Spaceship, redirect of `zrkttydev.vercel.app`, GitHub homepage URL, Search Console, external profiles
- **Later:** service pages, case studies, email option on the homepage, privacy and legal notices

Done already in Sanity: `hello-world` and ADOB2 moved back to draft, EPAM end date set to May 2018.

## Decisions (plan approved 31 December 2026)

1. Hero sentence used as proposed: "Freelance full-stack engineer (Next.js, Node.js) based in Gran Canaria, building MVPs and B2B platforms for founders."
2. Structured data lists LinkedIn, GitHub and Stack Overflow. Malt is left out until the current profile is confirmed.
3. AI training crawlers stay allowed.
