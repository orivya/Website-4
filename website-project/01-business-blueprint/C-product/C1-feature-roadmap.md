# C1: Feature Roadmap - MixCalc

## MVP Features (v1.0) — Launch Requirements

| # | Feature | Description | SEO Value | Effort |
|---|---------|-------------|-----------|--------|
| 1 | Delay Calculator | BPM → ms for all note values | High | 2 days |
| 2 | Reverb Pre-Delay | Pre-delay recommendations | High | 1 day |
| 3 | Tap Tempo | Tap to find BPM | High | 1 day |
| 4 | Note Value Grid | 1/4, 1/8, 1/16, dotted, triplet | Medium | 1 day |
| 5 | Copy to Clipboard | One-click copy for each value | Medium | 0.5 day |
| 6 | Mobile Responsive | Works on all devices | High | 1 day |
| 7 | FAQ Section | Common questions answered | High | 0.5 day |
| 8 | Educational Content | How timing works explanation | Medium | 0.5 day |

**Total MVP Effort: 7-8 days**

## SEO Features (Built into MVP)

| Feature | SEO Purpose |
|---------|-------------|
| FAQ Section | Target PAA, featured snippets |
| How It Works | Structured content, keyword density |
| Schema Markup | Rich results in SERP |
| Fast Loading | Core Web Vitals (easy with HTML) |
| Meta Tags | Click-through rate optimization |
| Content in Source | Instant indexability (no JS render) |

## v1.1 Features — Post-Launch Enhancement

| # | Feature | Value | Effort |
|---|---------|-------|--------|
| 1 | localStorage Memory | Remember last BPM | 0.5 day |
| 2 | Keyboard Shortcuts | Space for tap tempo | 0.5 day |
| 3 | Common BPM Presets | Quick select 120, 128, etc. | 0.5 day |
| 4 | Dark Mode | Studio-friendly viewing | 1 day |
| 5 | Share Results | URL with BPM parameter | 0.5 day |

## v1.2 Features — Content Expansion

| # | Feature | Value | Effort |
|---|---------|-------|--------|
| 1 | Frequency to Note | Hz ↔ Musical note | 2 days |
| 2 | Timing Reference Chart | Visual note/ms chart | 1 day |
| 3 | Genre BPM Guide | Common tempos by genre | 1 day |

## v2.0 Features — Premium Tier

| # | Feature | Value | Effort |
|---|---------|-------|--------|
| 1 | User Accounts | Save presets, sync | 3 days |
| 2 | Export PDF | Timing chart export | 1 day |
| 3 | No Ads | Clean experience | 0.5 day |
| 4 | dB Calculator | Level conversions | 2 days |
| 5 | Sample Rate Calculator | File size estimates | 1 day |

## Explicitly NOT Building (MVP)

| Feature | Reason |
|---------|--------|
| User accounts | Not needed for core value, adds complexity |
| Backend API | localStorage sufficient for MVP |
| Audio file upload | Scope creep, complex |
| Real-time BPM detection | Requires audio processing library |
| Plugin integration | Out of scope |
| Mobile app | Web-first approach |

## Feature Prioritization Matrix

```
                    HIGH IMPACT
                        │
    ┌───────────────────┼───────────────────┐
    │                   │                   │
    │   Delay Calc ●    │    Dark Mode ○    │
    │   Tap Tempo ●     │    Accounts ○     │
    │   Copy Button ●   │    Export PDF ○   │
    │   Mobile ●        │                   │
LOW ├───────────────────┼───────────────────┤ HIGH
EFFORT│                 │                   │ EFFORT
    │   Presets ○       │    BPM Detect ✗   │
    │   Shortcuts ○     │    Plugin Int ✗   │
    │   LocalStorage ○  │    Mobile App ✗   │
    │                   │                   │
    └───────────────────┼───────────────────┘
                        │
                    LOW IMPACT

● = MVP    ○ = Future    ✗ = Not Planned
```

## Technical Decisions

### Why Vanilla JS (No Framework)
1. Instant page load (no bundle)
2. SEO-friendly (content in HTML)
3. Simple deployment (static files)
4. No build step required
5. Easy to maintain

### Why localStorage (No Backend)
1. Zero server costs
2. Privacy-friendly
3. Works offline
4. Instant persistence
5. Sufficient for MVP needs

### Why Multi-Page (Not SPA)
1. Better SEO (separate URLs)
2. Shareable links
3. Simpler architecture
4. Faster perceived load
5. Traditional user expectation
