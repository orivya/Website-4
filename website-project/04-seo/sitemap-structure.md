# MixCalc — Sitemap Structure

## Current Sitemap

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://mixcalc.com/</loc>
    <lastmod>2024-12-14</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://mixcalc.com/about.html</loc>
    <lastmod>2024-12-14</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://mixcalc.com/pricing.html</loc>
    <lastmod>2024-12-14</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://mixcalc.com/privacy.html</loc>
    <lastmod>2024-12-14</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  <url>
    <loc>https://mixcalc.com/terms.html</loc>
    <lastmod>2024-12-14</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
</urlset>
```

## URL Priority Guidelines

| Priority | Use Case | Example Pages |
|----------|----------|---------------|
| 1.0 | Primary conversion pages | Homepage (tool) |
| 0.8 | Secondary tool pages | Future: Tap Tempo standalone |
| 0.7 | Supporting pages | About |
| 0.6 | Conversion-related | Pricing |
| 0.5 | Educational content | Future: Blog posts, tutorials |
| 0.3 | Legal/utility | Privacy, Terms |

## Change Frequency Guidelines

| Frequency | Use Case |
|-----------|----------|
| weekly | Tool pages (showing active development) |
| monthly | About, Pricing (periodic updates) |
| yearly | Legal pages (rarely change) |

## Future Expansion Plan

### Phase 1 (Current)
- / (homepage with delay calculator)
- /about.html
- /pricing.html
- /privacy.html
- /terms.html

### Phase 2 (Tools Expansion)
- /tools/delay-calculator.html (SEO landing page)
- /tools/tap-tempo.html (standalone tap tempo)
- /tools/pre-delay.html (pre-delay calculator)

### Phase 3 (Content Marketing)
- /blog/ (blog index)
- /blog/how-to-use-delay-in-your-mix.html
- /blog/understanding-pre-delay-reverb.html
- /blog/tempo-sync-guide.html

### Phase 4 (Reference Content)
- /reference/delay-times-chart.html
- /reference/common-bpm-values.html
- /reference/eq-frequency-chart.html

## robots.txt Configuration

```
# MixCalc robots.txt
User-agent: *
Allow: /

Sitemap: https://mixcalc.com/sitemap.xml
```

## Submission Checklist

- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Verify sitemap is accessible at /sitemap.xml
- [ ] Test robots.txt at /robots.txt
- [ ] Set up Google Search Console property
- [ ] Verify domain ownership
- [ ] Request indexing of key pages

## Internal Linking Strategy

### Primary Navigation
```
Homepage → About → Pricing
```

### Footer Links
```
Tools:
  - Delay Calculator (/)
  - Tap Tempo (/#main-tool)

Company:
  - About (/about.html)
  - Pricing (/pricing.html)
  - Privacy (/privacy.html)
  - Terms (/terms.html)
```

### Contextual Links (Future)
- Blog posts link to relevant tools
- Tool pages link to related tutorials
- FAQ answers link to detailed guides

## Technical SEO Checklist

- [x] Clean URL structure
- [x] Canonical tags on all pages
- [x] Mobile-friendly design
- [x] Fast page load (no heavy frameworks)
- [x] HTTPS ready
- [x] Schema markup implemented
- [x] Meta tags optimized
- [ ] Image optimization (OG image needed)
- [ ] Core Web Vitals monitoring
- [ ] 404 page (create custom)
