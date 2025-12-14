# D1: SEO Launch Checklist - MixCalc

## Technical SEO

### Crawlability
- [ ] robots.txt configured correctly (allow all, sitemap reference)
- [ ] XML sitemap created and submitted
- [ ] No broken links (404s)
- [ ] Clean URL structure (.html extensions)
- [ ] All pages linked from homepage

### Indexability
- [ ] No accidental noindex tags
- [ ] Canonical URLs set correctly on all pages
- [ ] Content is in HTML source (not JS-rendered) ✓ Automatic with our approach
- [ ] Google Search Console verified
- [ ] Bing Webmaster Tools verified

### Performance (Core Web Vitals)
- [ ] LCP < 2.5 seconds (easy with HTML - target <1s)
- [ ] FID < 100ms (easy with minimal JS - target <50ms)
- [ ] CLS < 0.1 (set all dimensions, no layout shift)
- [ ] Mobile-friendly (Google Mobile-Friendly Test passed)
- [ ] HTTPS enabled (via Vercel/Netlify)

## On-Page SEO

### Homepage (index.html)
- [ ] Title tag with primary keyword (50-60 chars)
  - Target: "Delay & Reverb Calculator - Free BPM to MS Tool | MixCalc"
- [ ] Meta description with keyword + CTA (150-160 chars)
  - Target: "Calculate delay and reverb timing instantly. Free online tool converts BPM to milliseconds for perfect tempo-synced effects. Used by 10,000+ producers."
- [ ] H1 with primary keyword
  - Target: "Calculate Delay & Reverb Timing Instantly"
- [ ] H2s with secondary keywords
- [ ] Image alt tags (logo, any graphics)
- [ ] Internal links to all other pages
- [ ] Schema markup (WebApplication)
- [ ] FAQ schema markup (FAQPage)

### All Pages Checklist
| Page | Title (60 char) | Meta (160 char) | H1 | Schema |
|------|-----------------|-----------------|-----|--------|
| index.html | ✓ | ✓ | ✓ | WebApp + FAQ |
| about.html | ✓ | ✓ | ✓ | Organization |
| pricing.html | ✓ | ✓ | ✓ | — |
| privacy.html | ✓ | ✓ | ✓ | — |
| terms.html | ✓ | ✓ | ✓ | — |

## Content SEO

### Homepage Content Requirements
- [ ] FAQ section with schema (5+ questions)
- [ ] How-to section explaining the formula
- [ ] 1500+ words of helpful content total
- [ ] All content in HTML source (instant indexing)
- [ ] Primary keyword in first 100 words
- [ ] Related keywords naturally distributed

### FAQ Questions to Include
1. How do you calculate delay time from BPM?
2. What is pre-delay in reverb?
3. Should I sync delay to tempo?
4. What delay time for 120 BPM?
5. How do dotted and triplet values work?
6. Why use tempo-synced effects?

## Structured Data

### WebApplication Schema
```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "MixCalc",
  "description": "Free delay and reverb timing calculator",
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
- [ ] All FAQ items properly marked up
- [ ] Test with Rich Results Test tool
- [ ] Verify no errors in Search Console

## Analytics Setup

### Google Analytics 4
- [ ] GA4 property created
- [ ] Tracking code installed
- [ ] Events configured:
  - [ ] Page views (automatic)
  - [ ] BPM calculations
  - [ ] Copy button clicks
  - [ ] Tap tempo usage
  - [ ] FAQ accordion opens

### Google Search Console
- [ ] Property verified (DNS or file)
- [ ] Sitemap submitted
- [ ] Index request for homepage
- [ ] Mobile usability check

## Pre-Launch Verification Checklist

### Technical Tests
- [ ] Run PageSpeed Insights (mobile + desktop)
- [ ] Test schema with Rich Results Test
- [ ] Verify meta tags with browser extensions
- [ ] Check mobile responsiveness (multiple devices)
- [ ] Test all functionality (calculator, copy, tap tempo)

### Content Tests
- [ ] All copy proofread
- [ ] No placeholder text remaining
- [ ] All links working
- [ ] Images optimized (WebP where possible)

### SEO Tests
- [ ] View source - content visible (not JS-rendered)
- [ ] Check all meta tags render correctly
- [ ] Verify Open Graph tags (use Facebook debugger)
- [ ] Test Twitter cards (use Twitter card validator)

## Launch Day Actions

1. [ ] Final deployment to production domain
2. [ ] Submit sitemap to Google Search Console
3. [ ] Submit sitemap to Bing Webmaster Tools
4. [ ] Request indexing for homepage
5. [ ] Create initial social media posts
6. [ ] Share on relevant subreddits
7. [ ] Monitor for any 404s or errors
