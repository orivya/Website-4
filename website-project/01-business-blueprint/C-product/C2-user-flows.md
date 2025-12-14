# C2: User Flows - MixCalc

## Page Structure

| Page | URL | Purpose | SEO Target |
|------|-----|---------|------------|
| Home/Tool | /index.html | Main delay & reverb calculator | delay calculator |
| About | /about.html | Trust building, story | brand keywords |
| Pricing | /pricing.html | Future premium conversion | pricing intent |
| Privacy | /privacy.html | Legal requirement | — |
| Terms | /terms.html | Legal requirement | — |

## Flow 1: Organic Search → Tool Use → Success

```
[Google Search: "delay calculator"]
            │
            ▼
[Click Search Result]
            │
            ▼
┌─────────────────────────────────────┐
│      LANDING PAGE (< 1 sec)         │
│                                     │
│  ┌─────────────────────────────┐   │
│  │     Headline visible        │   │
│  │     Tool visible            │   │
│  │     BPM input focused       │   │
│  └─────────────────────────────┘   │
└─────────────────────────────────────┘
            │
            ▼
[User enters BPM (e.g., 120)]
            │
            ▼
[Results appear INSTANTLY]
            │
            ├── All note values displayed
            ├── Dotted & triplet options
            └── ms values shown
            │
            ▼
[User finds needed value]
            │
            ▼
[Clicks COPY button]
            │
            ▼
[Success message: "Copied!"]
            │
            ▼
[Task Complete - User satisfied]
            │
            ├──→ [Bookmarks site] → Return visitor
            ├──→ [Explores tap tempo] → Deeper engagement
            └──→ [Leaves] → Potential word-of-mouth
```

## Flow 2: First-Time Visitor Experience

```
[Lands on Page]
      │
      ▼ (< 1 second)
┌─────────────────────────────────────┐
│    FIRST IMPRESSION MOMENT          │
│                                     │
│    User evaluates:                  │
│    □ Does this look trustworthy?    │
│    □ Is this what I need?           │
│    □ Can I use it immediately?      │
│                                     │
└─────────────────────────────────────┘
      │
      ▼ (< 3 seconds)
[Understands What Tool Does]
      │
      ├── Clear headline
      ├── Visible BPM input
      └── Tool interface obvious
      │
      ▼ (< 10 seconds)
[Starts Using Tool]
      │
      ├── Enters BPM
      ├── Sees results
      │
      ▼ (< 30 seconds)
[Gets First Result]
      │
      ├── Finds delay time
      ├── Copies value
      │
      ▼ (< 60 seconds)
[Completes Task Successfully]
```

**Critical Timing:**
- Page load: <1 second (HTML advantage)
- Time to understand: <3 seconds
- Time to first action: <10 seconds
- Time to first result: <30 seconds
- Task completion: <60 seconds

## Flow 3: Return Visitor

```
[Direct Visit / Bookmark]
            │
            ▼
[Tool Page Loads]
            │
            ├── Page cached (instant)
            ├── localStorage loads last BPM
            │
            ▼
[BPM Pre-filled from Last Visit]
            │
            ▼
[User adjusts if needed]
            │
            ▼
[Gets result quickly]
            │
            ▼
[Success - Efficient repeat use]
```

## Flow 4: Tap Tempo → Calculator

```
[User doesn't know exact BPM]
            │
            ▼
[Clicks "Tap Tempo" or uses tool]
            │
            ▼
[Taps space/button to rhythm]
            │
            ├── Tap 1: Waiting...
            ├── Tap 2: Initial BPM shown
            ├── Tap 3: BPM refining
            ├── Tap 4+: BPM stabilizes
            │
            ▼
[BPM displayed (e.g., 128)]
            │
            ▼
[Click "Use This BPM"]
            │
            ▼
[Main calculator auto-fills]
            │
            ▼
[All delay times calculated]
```

## Page-by-Page Specifications

### Home/Tool Page (index.html)

**URL:** / or /index.html
**Purpose:** Primary tool + primary keyword target
**Above the Fold:**
1. Logo + Navigation (minimal)
2. Headline + Subheadline
3. BPM Input (prominent)
4. Results Grid (visible immediately)

**Below the Fold:**
5. How It Works (3 steps)
6. Features/Benefits (3-4 points)
7. FAQ Section (with schema)
8. Call to Action (newsletter or share)
9. Footer

**Interactions:**
- BPM input → instant results (no button needed)
- Copy buttons → "Copied!" toast
- Tap tempo → opens modal or section
- Note value hover → explanation tooltip

### About Page (about.html)

**URL:** /about.html
**Purpose:** Build trust, share story
**Sections:**
1. Hero with brand story
2. Mission statement
3. Who built this (credibility)
4. Why we made it
5. Contact information
6. CTA back to tool

### Pricing Page (pricing.html)

**URL:** /pricing.html
**Purpose:** Future premium conversion
**Sections:**
1. Headline (value-focused)
2. Free vs Premium comparison
3. Premium features list
4. Pricing table
5. FAQ about pricing
6. CTA to sign up

## Interaction Specifications

### BPM Input Behavior

```javascript
Input: [____] BPM

On input change:
├── Validate (20-300 BPM range)
├── Calculate all values
├── Update display instantly
└── Save to localStorage

Error states:
├── Empty: Show placeholder "Enter BPM"
├── Too low: Show "Min: 20 BPM"
├── Too high: Show "Max: 300 BPM"
└── Invalid: Show "Numbers only"
```

### Copy Button Behavior

```javascript
On click:
├── Copy value to clipboard
├── Change button text to "Copied!"
├── Show checkmark icon
├── After 2 seconds, reset to "Copy"

Accessibility:
├── Announce "Copied to clipboard"
└── Focus remains on button
```

### Tap Tempo Behavior

```javascript
On tap (space key or button):
├── Record timestamp
├── If taps >= 2:
│   ├── Calculate average BPM
│   └── Update display
├── Show tap count
└── After 3 seconds no tap: reset

Auto-transfer:
├── "Use This BPM" button
└── Fills main calculator input
```
