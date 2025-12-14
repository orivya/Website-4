# C4: Technical Architecture - MixCalc

## Tech Stack

| Layer | Technology | Reason |
|-------|------------|--------|
| Structure | HTML5 | Semantic, instant SEO, no build step |
| Styling | CSS3 (Custom Properties) | Variables, no preprocessor needed |
| Logic | Vanilla JavaScript (ES6+) | No dependencies, tiny footprint |
| Storage | localStorage | Simple persistence, no backend |
| Icons | Inline SVG | No external requests, crisp at any size |
| Fonts | Google Fonts (Inter) | Professional typography |
| Deployment | Vercel / Netlify / Replit | Free hosting, instant deploy |

## SEO Advantage of Pure HTML

| Aspect | HTML/CSS/JS | React/Vue/etc. |
|--------|-------------|----------------|
| Content in source | ✅ Yes | ❌ JS-rendered |
| Google indexing | ✅ Instant | ⚠️ Needs SSR |
| Page speed | ✅ <1s typical | ⚠️ 2-4s typical |
| Core Web Vitals | ✅ Easy to pass | ⚠️ Requires optimization |
| Bundle size | ✅ ~20KB total | ⚠️ 200-500KB |
| Caching | ✅ Simple | ⚠️ Complex |

## Project Structure

```
/mixcalc/
├── index.html              # Main tool page (delay calculator)
├── about.html              # About page
├── pricing.html            # Pricing page (future premium)
├── privacy.html            # Privacy policy
├── terms.html              # Terms of service
├── css/
│   └── styles.css          # All styles with CSS variables
├── js/
│   ├── app.js              # Main application logic
│   ├── calculator.js       # Delay/reverb calculation
│   ├── taptempo.js         # Tap tempo functionality
│   ├── storage.js          # localStorage helpers
│   └── utils.js            # Utility functions
├── assets/
│   ├── logo.svg            # Site logo
│   ├── favicon.svg         # Favicon
│   └── og-image.png        # Social sharing image
├── robots.txt              # Search engine instructions
└── sitemap.xml             # Sitemap for SEO
```

## HTML Template Structure

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Delay & Reverb Calculator - Free BPM to MS Tool | MixCalc</title>
    <meta name="description" content="Calculate delay and reverb timing instantly. Free online tool converts BPM to milliseconds for perfect tempo-synced effects.">

    <!-- Open Graph -->
    <meta property="og:title" content="Delay & Reverb Calculator | MixCalc">
    <meta property="og:description" content="Free professional timing calculator for music producers.">
    <meta property="og:image" content="/assets/og-image.png">
    <meta property="og:url" content="https://mixcalc.com/">
    <meta property="og:type" content="website">

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image">

    <!-- Canonical -->
    <link rel="canonical" href="https://mixcalc.com/">

    <!-- Favicon -->
    <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">

    <!-- Styles -->
    <link rel="stylesheet" href="/css/styles.css">

    <!-- Schema Markup -->
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": "MixCalc - Delay & Reverb Calculator",
        "description": "Free online calculator for delay and reverb timing",
        "url": "https://mixcalc.com/",
        "applicationCategory": "Multimedia",
        "operatingSystem": "All",
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
        }
    }
    </script>
</head>
<body>
    <header class="header">
        <!-- Navigation -->
    </header>

    <main>
        <section class="hero">
            <!-- Hero with H1 -->
        </section>

        <section class="tool">
            <!-- Main calculator tool -->
        </section>

        <section class="how-it-works">
            <!-- 3-step process -->
        </section>

        <section class="features">
            <!-- Feature highlights -->
        </section>

        <section class="faq">
            <!-- FAQ with schema markup -->
        </section>

        <section class="cta">
            <!-- Call to action -->
        </section>
    </main>

    <footer class="footer">
        <!-- Footer content -->
    </footer>

    <!-- Scripts at end for performance -->
    <script src="/js/utils.js"></script>
    <script src="/js/storage.js"></script>
    <script src="/js/calculator.js"></script>
    <script src="/js/taptempo.js"></script>
    <script src="/js/app.js"></script>
</body>
</html>
```

## JavaScript Architecture

### calculator.js - Core Calculations

```javascript
const Calculator = {
    // Calculate milliseconds from BPM for a note value
    bpmToMs(bpm, noteValue = 1) {
        if (bpm <= 0) return 0;
        const quarterNote = 60000 / bpm;
        return Math.round(quarterNote * noteValue);
    },

    // Calculate all note values
    getAllNoteValues(bpm) {
        const noteValues = {
            whole: 4,
            half: 2,
            quarter: 1,
            eighth: 0.5,
            sixteenth: 0.25,
            thirtysecond: 0.125
        };

        const results = {};
        for (const [name, value] of Object.entries(noteValues)) {
            results[name] = {
                normal: this.bpmToMs(bpm, value),
                dotted: this.bpmToMs(bpm, value * 1.5),
                triplet: this.bpmToMs(bpm, value * (2/3))
            };
        }
        return results;
    },

    // Get pre-delay suggestions
    getPreDelaySuggestions(bpm) {
        const eighthNote = this.bpmToMs(bpm, 0.5);
        return {
            tempoSynced: eighthNote,
            short: { min: 20, max: 40 },
            medium: { min: 50, max: 80 },
            long: { min: 100, max: 150 }
        };
    }
};
```

### taptempo.js - Tap Tempo Logic

```javascript
const TapTempo = {
    taps: [],
    maxTaps: 8,
    timeout: 3000, // Reset after 3 seconds

    tap() {
        const now = Date.now();

        // Reset if too long since last tap
        if (this.taps.length > 0 &&
            now - this.taps[this.taps.length - 1] > this.timeout) {
            this.reset();
        }

        this.taps.push(now);

        // Keep only last N taps
        if (this.taps.length > this.maxTaps) {
            this.taps.shift();
        }

        return this.calculateBPM();
    },

    calculateBPM() {
        if (this.taps.length < 2) return null;

        let totalInterval = 0;
        for (let i = 1; i < this.taps.length; i++) {
            totalInterval += this.taps[i] - this.taps[i - 1];
        }

        const avgInterval = totalInterval / (this.taps.length - 1);
        const bpm = Math.round(60000 / avgInterval);

        return Math.min(Math.max(bpm, 20), 300); // Clamp to valid range
    },

    reset() {
        this.taps = [];
    },

    getTapCount() {
        return this.taps.length;
    }
};
```

### storage.js - localStorage Helper

```javascript
const Storage = {
    prefix: 'mixcalc_',

    get(key) {
        try {
            const value = localStorage.getItem(this.prefix + key);
            return value ? JSON.parse(value) : null;
        } catch (e) {
            return null;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(this.prefix + key, JSON.stringify(value));
            return true;
        } catch (e) {
            return false;
        }
    },

    remove(key) {
        localStorage.removeItem(this.prefix + key);
    },

    // Specific methods
    getLastBPM() {
        return this.get('lastBPM') || 120;
    },

    setLastBPM(bpm) {
        this.set('lastBPM', bpm);
    }
};
```

### utils.js - Utility Functions

```javascript
const Utils = {
    // Copy text to clipboard
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (e) {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            return true;
        }
    },

    // Debounce function for input
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Validate BPM input
    isValidBPM(value) {
        const num = parseInt(value, 10);
        return !isNaN(num) && num >= 20 && num <= 300;
    }
};
```

### app.js - Main Application

```javascript
const App = {
    init() {
        this.bpmInput = document.getElementById('bpm-input');
        this.resultsContainer = document.getElementById('results');
        this.tapButton = document.getElementById('tap-button');

        this.bindEvents();
        this.loadSavedState();
        this.calculate();
    },

    bindEvents() {
        // BPM input change
        this.bpmInput.addEventListener('input', Utils.debounce(() => {
            this.calculate();
        }, 100));

        // Tap tempo
        this.tapButton.addEventListener('click', () => this.handleTap());
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' && document.activeElement !== this.bpmInput) {
                e.preventDefault();
                this.handleTap();
            }
        });

        // Copy buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('copy-btn')) {
                this.handleCopy(e.target);
            }
        });
    },

    loadSavedState() {
        const savedBPM = Storage.getLastBPM();
        this.bpmInput.value = savedBPM;
    },

    calculate() {
        const bpm = parseInt(this.bpmInput.value, 10);

        if (!Utils.isValidBPM(bpm)) {
            this.showError('Please enter a valid BPM (20-300)');
            return;
        }

        Storage.setLastBPM(bpm);

        const results = Calculator.getAllNoteValues(bpm);
        const predelay = Calculator.getPreDelaySuggestions(bpm);

        this.renderResults(results, predelay);
    },

    renderResults(results, predelay) {
        // Update DOM with calculated values
        // ... (implementation details)
    },

    handleTap() {
        const bpm = TapTempo.tap();
        if (bpm) {
            this.bpmInput.value = bpm;
            this.calculate();
        }
        this.updateTapUI(TapTempo.getTapCount());
    },

    async handleCopy(button) {
        const value = button.dataset.value;
        const success = await Utils.copyToClipboard(value);

        if (success) {
            button.textContent = 'Copied!';
            button.classList.add('copied');
            setTimeout(() => {
                button.textContent = 'Copy';
                button.classList.remove('copied');
            }, 2000);
        }
    }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => App.init());
```

## Performance Budget

| Asset | Target Size |
|-------|-------------|
| HTML | < 15 KB |
| CSS | < 10 KB |
| JavaScript | < 8 KB |
| Fonts | < 50 KB (subset) |
| Total | < 100 KB |

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- Mobile browsers (iOS Safari, Chrome Android)

Note: No IE11 support (acceptable for music production audience)
