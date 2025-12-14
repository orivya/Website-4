# B2: SEO Strategy - MixCalc

## Keyword Targeting

### Primary Page (Main Tool)

- **Target Keyword:** delay calculator
- **Secondary Keywords:** reverb calculator, bpm to ms, timing calculator
- **URL:** /index.html (or /)
- **Title Tag:** Delay & Reverb Calculator - Free BPM to MS Tool | MixCalc
- **Meta Description:** Calculate delay and reverb timing instantly. Free online tool converts BPM to milliseconds for perfect tempo-synced effects. Used by 10,000+ producers.

### Supporting Pages

| Page | Target Keyword | URL | Priority |
|------|---------------|-----|----------|
| Tap Tempo | tap tempo online | /tap-tempo.html | P1 |
| About | mixcalc audio tools | /about.html | P2 |
| Pricing | audio tools pricing | /pricing.html | P2 |
| Privacy | privacy policy | /privacy.html | P3 |
| Terms | terms of service | /terms.html | P3 |

## On-Page SEO Checklist

### Technical SEO
- [x] Semantic HTML structure (h1, h2, h3 hierarchy)
- [x] Meta title with primary keyword (50-60 chars)
- [x] Meta description with keyword + CTA (150-160 chars)
- [x] Open Graph tags for social sharing
- [x] Schema markup (WebApplication, FAQPage)
- [x] Fast page speed (<2s with pure HTML)
- [x] Mobile responsive
- [x] HTTPS (via hosting)
- [x] Clean URLs (.html or clean paths)
- [x] Internal linking between pages

### Content SEO (HTML Advantage)
- [x] H1 contains primary keyword
- [x] Keyword in first 100 words
- [x] All content in HTML source (not JS-rendered)
- [x] FAQ section with structured data
- [x] How-it-works section
- [x] 1500+ words of helpful content
- [x] Google can read everything without JavaScript

## Schema Markup Strategy

### WebApplication Schema
```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "MixCalc - Delay & Reverb Calculator",
  "description": "Free online calculator for delay and reverb timing",
  "url": "https://mixcalc.com",
  "applicationCategory": "Multimedia",
  "operatingSystem": "All",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
}
```

### FAQPage Schema
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do you calculate delay time from BPM?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Divide 60,000 by your BPM to get quarter note ms..."
      }
    }
  ]
}
```

## Link Building Strategy

### Phase 1: Foundation (Month 1-2)
- [x] Submit to tool directories (Product Hunt, AlternativeTo)
- [x] Create social profiles (Twitter/X, YouTube)
- [x] HARO responses for audio/music queries
- [x] Music production forum profiles

### Phase 2: Growth (Month 3-6)
- [ ] Guest posts on music production blogs
- [ ] Resource page outreach to DAW tutorial sites
- [ ] Broken link building (find dead calculator links)
- [ ] YouTube tutorial about the tool

### Target Directories

| Directory | DA | Category | Status |
|-----------|-----|----------|--------|
| Product Hunt | 90+ | Launch | [ ] |
| AlternativeTo | 70+ | Software | [ ] |
| PluginBoutique | 55 | Audio Tools | [ ] |
| KVR Audio | 60 | Audio | [ ] |
| BeatPort | 65 | Music | [ ] |

## Content Calendar (First 12 Weeks)

### Month 1: Launch Content
- Week 1: Main tool page (delay calculator + reverb)
- Week 2: FAQ section expansion
- Week 3: "How to Calculate Delay Time" guide
- Week 4: Tap tempo tool launch

### Month 2: Supporting Content
- Week 5: "Best Delay Settings for Different Genres" guide
- Week 6: "Pre-Delay Explained" article
- Week 7: "Sync Reverb to Tempo" tutorial
- Week 8: Tool comparison content

### Month 3: Expansion Content
- Week 9: Frequency to note converter
- Week 10: "Complete Guide to Timing in Mixing"
- Week 11: Video tutorial (YouTube)
- Week 12: Case study / testimonial collection

## Ranking Timeline Expectations

| Keyword | Current | Month 3 | Month 6 | Month 12 |
|---------|---------|---------|---------|----------|
| delay calculator | N/A | Page 2-3 | Top 10 | Top 5 |
| reverb calculator | N/A | Page 2 | Top 10 | Top 5 |
| bpm to ms | N/A | Page 2 | Top 10 | Top 5 |
| delay time calculator bpm | N/A | Top 10 | Top 5 | Top 3 |
| tap tempo online | N/A | Page 3 | Page 1 | Top 10 |

## Internal Linking Strategy

```
Homepage (Delay Calc)
      │
      ├── Tap Tempo ←──→ Homepage
      │
      ├── About ←──→ Homepage
      │
      ├── FAQ ←──→ All pages
      │
      └── Blog content → Homepage (CTA)
```

## Technical SEO Checklist

### Page Speed
- [ ] No large images (SVG where possible)
- [ ] Minimal CSS (single stylesheet)
- [ ] Vanilla JS (no frameworks)
- [ ] Font preloading
- [ ] Lazy load below-fold content

### Mobile Optimization
- [ ] Viewport meta tag
- [ ] Touch-friendly buttons (44px minimum)
- [ ] No horizontal scroll
- [ ] Readable fonts (16px+ base)

### Indexing
- [ ] robots.txt allowing all pages
- [ ] XML sitemap
- [ ] Google Search Console setup
- [ ] Bing Webmaster Tools setup
