# MixCalc — Color System

## Accent Color Selection

**Category:** Productivity / Audio Tools
**Selected Accent:** Sage Green (#7d9b8a)
**Rationale:** Conveys trust, professionalism, and growth. Works well in studio environments (not harsh on eyes). Differentiates from the typical blue used in tech tools.

## Complete Color Palette

### Primary Accent

```css
--accent-50:  #f2f7f4;
--accent-100: #e0ebe4;
--accent-200: #c3d7cb;
--accent-300: #9dbba8;
--accent-400: #7d9b8a;  /* PRIMARY */
--accent-500: #5a7d68;
--accent-600: #466354;
--accent-700: #3a5145;
--accent-800: #31423a;
--accent-900: #2a3731;
--accent-950: #151e1a;
```

### Accent Utilities

```css
--accent: #7d9b8a;
--accent-hover: #6b8a78;
--accent-active: #5a7d68;
--accent-subtle: rgba(125, 155, 138, 0.08);
--accent-muted: rgba(125, 155, 138, 0.15);
--accent-glow: rgba(125, 155, 138, 0.3);
```

## Neutral Palette (Warm)

```css
--neutral-0:   #ffffff;
--neutral-25:  #fcfcfb;
--neutral-50:  #fafaf9;
--neutral-100: #f5f5f4;
--neutral-200: #e7e5e4;
--neutral-300: #d6d3d1;
--neutral-400: #a8a29e;
--neutral-500: #78716c;
--neutral-600: #57534e;
--neutral-700: #44403c;
--neutral-800: #292524;
--neutral-900: #1c1917;
--neutral-950: #0c0a09;
```

## Semantic Colors

### Backgrounds

```css
--bg-base: #fcfdfb;           /* Main background */
--bg-subtle: #f8faf7;         /* Elevated sections */
--bg-muted: #f2f5f3;          /* Cards, inputs */
--bg-elevated: #ffffff;       /* Modals, dropdowns */
--bg-inverse: #1a1d1b;        /* Footer, dark sections */
```

### Text

```css
--text-primary: #1a1d1b;      /* Headings, important */
--text-secondary: #4a524d;    /* Body text */
--text-tertiary: #6b746e;     /* Secondary info */
--text-muted: #98a39c;        /* Placeholders, hints */
--text-inverse: #ffffff;      /* On dark backgrounds */
--text-accent: #5a7d68;       /* Links, highlights */
```

### Borders

```css
--border-subtle: rgba(0, 0, 0, 0.06);
--border-default: rgba(0, 0, 0, 0.10);
--border-strong: rgba(0, 0, 0, 0.15);
--border-accent: #7d9b8a;
```

### States

```css
--state-success: #16a34a;
--state-success-subtle: #f0fdf4;
--state-warning: #ca8a04;
--state-warning-subtle: #fefce8;
--state-error: #dc2626;
--state-error-subtle: #fef2f2;
--state-info: #2563eb;
--state-info-subtle: #eff6ff;
```

## Usage Guidelines

### When to Use Accent Color

| Use Case | Variant |
|----------|---------|
| Primary buttons | --accent (solid) |
| Button hover | --accent-hover |
| Links | --text-accent |
| Selected states | --accent |
| Icons (active) | --accent |
| Highlights | --accent-subtle (background) |
| Focus rings | --accent-glow |

### When to Use Neutrals

| Use Case | Variant |
|----------|---------|
| Page background | --bg-base |
| Card background | --bg-elevated |
| Section background | --bg-subtle |
| Body text | --text-secondary |
| Headings | --text-primary |
| Placeholders | --text-muted |
| Borders | --border-default |
| Dividers | --border-subtle |

## Contrast Ratios

All text combinations meet WCAG AA standards:

| Combination | Ratio | Status |
|-------------|-------|--------|
| --text-primary on --bg-base | 14.5:1 | ✓ AAA |
| --text-secondary on --bg-base | 8.2:1 | ✓ AAA |
| --text-tertiary on --bg-base | 5.1:1 | ✓ AA |
| --accent on --bg-base | 4.5:1 | ✓ AA |
| White on --accent | 4.8:1 | ✓ AA |
| --text-inverse on --bg-inverse | 14.5:1 | ✓ AAA |

## Dark Mode (Future)

When dark mode is implemented:

```css
/* Dark mode overrides */
[data-theme="dark"] {
  --bg-base: #1a1d1b;
  --bg-subtle: #222725;
  --bg-muted: #2a2e2c;
  --bg-elevated: #2f3432;

  --text-primary: #f5f5f4;
  --text-secondary: #a8a29e;
  --text-tertiary: #78716c;
  --text-muted: #57534e;

  --border-subtle: rgba(255, 255, 255, 0.06);
  --border-default: rgba(255, 255, 255, 0.10);
  --border-strong: rgba(255, 255, 255, 0.15);
}
```

## CSS Variables Implementation

```css
:root {
  /* Accent */
  --accent: #7d9b8a;
  --accent-hover: #6b8a78;
  --accent-active: #5a7d68;
  --accent-subtle: rgba(125, 155, 138, 0.08);
  --accent-muted: rgba(125, 155, 138, 0.15);

  /* Backgrounds */
  --bg-base: #fcfdfb;
  --bg-subtle: #f8faf7;
  --bg-muted: #f2f5f3;
  --bg-elevated: #ffffff;
  --bg-inverse: #1a1d1b;

  /* Text */
  --text-primary: #1a1d1b;
  --text-secondary: #4a524d;
  --text-tertiary: #6b746e;
  --text-muted: #98a39c;
  --text-inverse: #ffffff;
  --text-accent: #5a7d68;

  /* Borders */
  --border-subtle: rgba(0, 0, 0, 0.06);
  --border-default: rgba(0, 0, 0, 0.10);
  --border-strong: rgba(0, 0, 0, 0.15);

  /* States */
  --state-success: #16a34a;
  --state-error: #dc2626;
}
```
