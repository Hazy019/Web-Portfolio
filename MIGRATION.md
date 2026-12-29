# Domain Migration Runbook (`hazy.cosedevs.com` → Owned Domain)

This codebase is domain-agnostic. All canonical URLs, OpenGraph tags, `robots.txt`, `sitemap.xml`, JSON-LD `@id`s, and host redirects derive from `NEXT_PUBLIC_SITE_URL` (defined in `src/lib/site.ts` and `next.config.mjs`).

## 1. Pre-Cutover (Zero Downtime)
1. Register your owned domain (e.g., `kyrellsantillan.dev`) at a registrar where you control DNS (Cloudflare, Porkbun, Namecheap, etc.).
2. In **Vercel Dashboard → Project → Settings → Domains**:
   - Add `<new-domain>` and `www.<new-domain>`.
   - Configure DNS records as instructed by Vercel (`A` record `76.76.21.21` / `CNAME` `cname.vercel-dns.com`).
   - Wait for SSL certificates to show **Valid Configuration** on both.
   - Keep `hazy.cosedevs.com` attached to the project (if you still want it to redirect while DNS remains pointed at Vercel).

## 2. Environment Variable Cutover
1. In **Vercel Dashboard → Project → Settings → Environment Variables**:
   - Set `NEXT_PUBLIC_SITE_URL` = `https://<new-domain>` (no trailing slash) for **Production**.
   - Leave Preview deployments without it (or set per-branch), as `VERCEL_ENV !== "production"` automatically emits `noindex, nofollow` and `X-Robots-Tag: noindex, nofollow`.
2. Trigger a **Production Redeploy** (with build cache cleared) so Next.js bakes the new `SITE_URL` into all static pages, `sitemap.xml`, `robots.txt`, `opengraph-image`, and JSON-LD `@graph`.

## 3. Post-Cutover Verification
Run these checks immediately after the production deploy completes:

```bash
# 1. Verify new domain returns 200 OK and canonical points to new domain
curl -sIL https://<new-domain>/
curl -s https://<new-domain>/ | grep -i canonical

# 2. Verify old hosts 308/301 redirect preserving paths
curl -sIL https://hazy.cosedevs.com/projects/dti-queue
curl -sIL https://hazy-dev.vercel.app/projects/dti-queue
curl -sIL https://www.<new-domain>/projects/dti-queue

# 3. Verify sitemap.xml and robots.txt list the new origin
curl -s https://<new-domain>/robots.txt
curl -s https://<new-domain>/sitemap.xml
```

- Confirm **zero** references to `hazy.cosedevs.com` appear in `canonical`, `og:url`, `sitemap.xml`, `robots.txt`, or `application/ld+json` on `https://<new-domain>/`.

## 4. Google Search Console Cutover
1. In **Google Search Console → Add property → Domain**:
   - Enter `<new-domain>` and verify ownership via the DNS **TXT** record at your registrar.
2. Submit `https://<new-domain>/sitemap.xml` under **Sitemaps** and confirm **Success** (10 URLs).
3. **Change of Address Tool**:
   - Google Search Console's Change of Address tool supports subdomain-to-domain moves **only if** you are a verified Owner of both the old property (`https://hazy.cosedevs.com/`) and the new property (`https://<new-domain>/`), and `301`/`308` redirects are live from the old host to the new host.
   - If the `cosedevs.com` owner removes your DNS record before redirects are crawled, the Change of Address tool will fail validation—so run it while `hazy.cosedevs.com` still points to Vercel and redirects cleanly.
4. Update external links (GitHub profile/READMEs, LinkedIn, YouTube, Dev.to/Hashnode, OnlineJobs.ph) to `https://<new-domain>/`.
