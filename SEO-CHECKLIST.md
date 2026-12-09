# SEO Action Checklist — hazy.cosedevs.com
> Last Updated: 2026-10-26 · Status: "Page is not indexed: Crawled – currently not indexed"

---

## ✅ What was fixed in this overhaul (Oct 26 2026)

### Critical Blocking Issues Fixed
- [x] **`sitemap.ts` dynamic `new Date()` removed** — This was the #1 trust-killer. A lastmod that changes on every request tells Google the page is perpetually modified, suppressing indexing. Now uses a static ISO date `HOMEPAGE_LAST_MODIFIED`. **Update this constant only when you ship real content changes.**
- [x] **OG image fixed: `logo.png` → `opengraph-image.tsx`** — The previous `logo.png` is ~10KB and not 1200×630px. All social card validators (Facebook, LinkedIn, Twitter, Google) reject images that aren't ≥1200px wide. Created a Next.js edge-rendered OG image at `src/app/opengraph-image.tsx` that generates a proper 1200×630 card.
- [x] **`robots.ts` upgraded** — Added explicit `Googlebot` and `Bingbot` rules (clear allow signals), removed non-standard `host:` directive, added crawl-delay for AhrefsBot/SemrushBot.
- [x] **`public/robots.txt` conflict resolved** — Clarified that the dynamic Next.js `robots.ts` takes precedence; static file is a fallback-only safety net.

### Schema.org Entity Graph Upgrades
- [x] **`BreadcrumbList` schema added** — Enables rich breadcrumb display in search results and gives Googlebot explicit page hierarchy.
- [x] **`FAQPage` schema added** — Four Q&A pairs targeting "Who is Kyrell Santillan?", "Who is Hazy019?", "What projects has he built?", "What technologies?" — directly targets AI Overview and Featured Snippet eligibility.
- [x] **`datePublished` / `dateModified` added** — Both `WebSite` and `ProfilePage` schema nodes now include static publication and modification dates, helping Google assess content freshness correctly.
- [x] **`Person.identifier` added** — `PropertyValue` nodes for GitHub and LinkedIn usernames strengthen entity disambiguation in Google's Knowledge Graph.
- [x] **`Person.image` upgraded** — Changed from bare string `logo.png` to an `ImageObject` with proper `width`/`height` attributes pointing to the generated OG image.
- [x] **`sameAs` cleaned** — Removed `star-history.com` (not a recognized authoritative identity URL). Added `hazy.cosedevs.com/` itself as the canonical URL.
- [x] **Import order fixed** — Moved `ThemeProvider` import to the top of the file.

### Sitemap Upgrades
- [x] **Sitemap now has 4 entries** — Homepage + `#projects`, `#about`, `#contact` anchors added as separate sitemap entries with correct priority hierarchy (1.0 → 0.9 → 0.7 → 0.6).
- [x] **`changeFrequency` changed from `"weekly"` to `"monthly"`** — "weekly" on a single-page portfolio implies constant flux, which is misleading. "Monthly" is honest and appropriate.

---

## What you must do manually (cannot be done in code)

### 🔴 Priority 1 — Do these TODAY

1. **Deploy to Vercel** — Push this commit. Vercel must build and serve the new `opengraph-image.tsx`.

2. **Verify OG image renders** — After deploy, open:
   ```
   https://hazy.cosedevs.com/opengraph-image.png
   ```
   You should see the 1200×630 dark card. Then validate at:
   - https://developers.facebook.com/tools/debug/?q=https%3A%2F%2Fhazy.cosedevs.com
   - https://cards-dev.twitter.com/validator
   - https://www.linkedin.com/post-inspector/

3. **Google Search Console → Sitemaps**
   - Delete the old `/` unknown sitemap entry (it shows "1 error")
   - Re-submit `https://hazy.cosedevs.com/sitemap.xml`
   - Then click **"Request Indexing"** for `https://hazy.cosedevs.com`
   - Wait 3–14 days. Do NOT click Request Indexing more than once per URL per week.

4. **Bing Webmaster Tools**
   - https://www.bing.com/webmasters
   - Import from Google Search Console (one click)
   - Submit sitemap

### 🟡 Priority 2 — Do these this week (authority signals)

5. **GitHub** (`github.com/Hazy019`)
   - Add `https://hazy.cosedevs.com` in the "Website" field of your GitHub profile
   - Add portfolio URL to the "Website" field on every pinned project repo
   - Bio: *"Software Engineer · Building systems that don't fail · Philippines"*

6. **LinkedIn** (`linkedin.com/in/kyrell-santillan`)
   - Add portfolio to the Featured section
   - Ensure job title is exactly "Software Engineer" (consistent with portfolio)
   - Bio: *"Software engineer from the Philippines. Built a government queue system, an autonomous AI content pipeline, and 6 more shipped products."*

7. **Consistent name everywhere**:
   - Use exactly: **Kyrell Santillan** + **Software Engineer** + **Bacolod City, Philippines**
   - Same one-sentence bio on GitHub, LinkedIn, npm, Dev.to

### 🟢 Priority 3 — Do these this month (content depth)

8. **Confirm university name** (inconsistency detected):
   - `layout.tsx` says "STI West Negros University"
   - Some cards reference "Technological Institute of the Philippines"
   - **Pick one and make every mention consistent.**

9. **Create project detail pages** (`/projects/[slug]`):
   - Real crawlable URLs give Google much more to index
   - Each page: problem → approach → tech stack → result (400+ words)
   - Link from homepage project cards → individual pages
   - This is the **highest-leverage SEO action** after getting the homepage indexed.

10. **Publish one technical article**:
    - Platform: Dev.to or Hashnode (both index within 24–48h and have real domain authority)
    - Topic: "How I built the DTI queue system with SQLite + Socket.io"
    - Include: your name, portfolio link, GitHub repo link
    - **One quality external link from a domain-authority site > 100 meta tags**

### ⚪ Priority 4 — Longer term

11. **Exact-match domain**: `kyrellsantillan.com` is the strongest single signal for ranking personal name searches. Redirect `hazy.cosedevs.com` to it if you acquire it.

12. **Portrait photo**: The `Person` schema currently uses the OG image as the person image. For Knowledge Panel generation, Google prefers a real headshot. Add a portrait at `/public/kyrell-portrait.webp` and update the `Person.image.url`.

---

## Why "Crawled – Currently Not Indexed" Happens (Honest Explanation)

Google fetched your page but chose not to store it. The most likely reasons based on your Search Console data:

| Issue | Status |
|---|---|
| Dynamic sitemap lastmod (trust killer) | ✅ Fixed |
| Invalid OG image (10KB logo, not 1200×630) | ✅ Fixed |
| Only 1 sitemap URL (thin signal) | ✅ Fixed (now 4) |
| No BreadcrumbList or FAQPage schema | ✅ Fixed |
| No datePublished on schema nodes | ✅ Fixed |
| Very few inbound links (only 1 from `uat-app.onlinejobs.ph`) | ⏳ Manual (steps 5–10) |
| Single-page portfolio with JS-heavy loader (thin content on initial HTML) | ⏳ Partially mitigated by richer schema; fully solved by project pages |
| No entity corroboration across GitHub/LinkedIn/npm | ⏳ Manual (steps 5–7) |

**Indexing typically takes 2–6 weeks after resubmission.** The code changes alone will not guarantee indexing — external links and entity corroboration are required. This is normal for new subdomains.

---

## Open Questions for Owner
- [ ] Which university is correct: STI West Negros University or Technological Institute of the Philippines?
- [ ] Do you want to add your actual portrait photo for the `Person.image` schema? (Recommended for Knowledge Panel)
- [ ] Have you published anything on Dev.to, Hashnode, or Medium that links back to the portfolio?
