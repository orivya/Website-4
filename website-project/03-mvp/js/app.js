/**
 * MixCalc - Main Application
 */

const App = {
  // DOM Elements
  elements: {},

  /**
   * Initialize the application
   */
  init() {
    this.cacheElements();
    this.bindEvents();
    this.loadSavedState();
    this.calculate();
    this.initFAQ();
    this.initMobileMenu();
  },

  /**
   * Cache DOM elements
   */
  cacheElements() {
    this.elements = {
      bpmInput: document.getElementById('bpm-input'),
      resultsBody: document.getElementById('results-body'),
      tapTempoBtn: document.getElementById('tap-tempo-btn'),
      tapModal: document.getElementById('tap-modal'),
      tapAreaBtn: document.getElementById('tap-area-btn'),
      tapBpmDisplay: document.getElementById('tap-bpm-display'),
      tapCount: document.getElementById('tap-count'),
      tapResetBtn: document.getElementById('tap-reset-btn'),
      tapUseBtn: document.getElementById('tap-use-btn'),
      tapCloseBtn: document.getElementById('tap-close-btn'),
      predelayTempo: document.getElementById('predelay-tempo'),
      presetBtns: document.querySelectorAll('.preset-btn'),
      mobileMenuBtn: document.getElementById('mobile-menu-btn'),
      mobileNav: document.getElementById('mobile-nav')
    };
  },

  /**
   * Bind event listeners
   */
  bindEvents() {
    // BPM input change
    if (this.elements.bpmInput) {
      this.elements.bpmInput.addEventListener('input', Utils.debounce(() => {
        this.calculate();
      }, 100));

      // Select all on focus
      this.elements.bpmInput.addEventListener('focus', (e) => {
        e.target.select();
      });
    }

    // Preset buttons
    this.elements.presetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const bpm = btn.dataset.bpm;
        this.elements.bpmInput.value = bpm;
        this.calculate();
      });
    });

    // Tap tempo button
    if (this.elements.tapTempoBtn) {
      this.elements.tapTempoBtn.addEventListener('click', () => {
        this.openTapModal();
      });
    }

    // Tap modal interactions
    if (this.elements.tapAreaBtn) {
      this.elements.tapAreaBtn.addEventListener('click', () => {
        this.handleTap();
      });
    }

    if (this.elements.tapResetBtn) {
      this.elements.tapResetBtn.addEventListener('click', () => {
        this.resetTap();
      });
    }

    if (this.elements.tapUseBtn) {
      this.elements.tapUseBtn.addEventListener('click', () => {
        this.useTapBpm();
      });
    }

    if (this.elements.tapCloseBtn) {
      this.elements.tapCloseBtn.addEventListener('click', () => {
        this.closeTapModal();
      });
    }

    // Close modal on backdrop click
    if (this.elements.tapModal) {
      this.elements.tapModal.addEventListener('click', (e) => {
        if (e.target === this.elements.tapModal) {
          this.closeTapModal();
        }
      });
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      // Space to tap when modal is open
      if (e.code === 'Space' && this.elements.tapModal?.classList.contains('active')) {
        e.preventDefault();
        this.handleTap();
      }

      // Escape to close modal
      if (e.code === 'Escape' && this.elements.tapModal?.classList.contains('active')) {
        this.closeTapModal();
      }
    });

    // Copy button delegation
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('copy-btn')) {
        this.handleCopy(e.target);
      }
    });
  },

  /**
   * Load saved state from localStorage
   */
  loadSavedState() {
    const savedBPM = Storage.getLastBPM();
    if (this.elements.bpmInput) {
      this.elements.bpmInput.value = savedBPM;
    }
  },

  /**
   * Calculate and display results
   */
  calculate() {
    const bpm = parseInt(this.elements.bpmInput?.value, 10);

    if (!Utils.isValidBPM(bpm)) {
      return;
    }

    // Save BPM
    Storage.setLastBPM(bpm);

    // Calculate all values
    const results = Calculator.getAllNoteValues(bpm);
    const predelay = Calculator.getPreDelaySuggestions(bpm);

    // Update results table
    this.renderResults(results);

    // Update pre-delay
    this.renderPredelay(predelay);
  },

  /**
   * Render results table
   * @param {Object} results - Calculated results
   */
  renderResults(results) {
    if (!this.elements.resultsBody) return;

    const rows = Object.entries(results).map(([note, values]) => {
      const noteName = Calculator.getNoteName(note);
      return `
        <tr>
          <td class="note-name">${note} (${noteName})</td>
          <td>
            <span class="ms-value">${this.formatMs(values.normal)}</span>
            <button class="copy-btn" data-value="${Math.round(values.normal)}">Copy</button>
          </td>
          <td>
            <span class="ms-value">${this.formatMs(values.dotted)}</span>
            <button class="copy-btn" data-value="${Math.round(values.dotted)}">Copy</button>
          </td>
          <td>
            <span class="ms-value">${this.formatMs(values.triplet)}</span>
            <button class="copy-btn" data-value="${Math.round(values.triplet)}">Copy</button>
          </td>
        </tr>
      `;
    }).join('');

    this.elements.resultsBody.innerHTML = rows;
  },

  /**
   * Format milliseconds for display
   * @param {number} ms - Milliseconds
   * @returns {string} - Formatted string
   */
  formatMs(ms) {
    if (ms >= 1000) {
      return (ms / 1000).toFixed(2) + 's';
    }
    return Math.round(ms) + 'ms';
  },

  /**
   * Render pre-delay suggestions
   * @param {Object} predelay - Pre-delay values
   */
  renderPredelay(predelay) {
    if (this.elements.predelayTempo) {
      this.elements.predelayTempo.textContent = predelay.tempoSynced + ' ms';
    }
  },

  /**
   * Handle copy button click
   * @param {HTMLElement} button - Copy button
   */
  async handleCopy(button) {
    const value = button.dataset.value;
    const success = await Utils.copyToClipboard(value);

    if (success) {
      const originalText = button.textContent;
      button.textContent = 'Copied!';
      button.classList.add('copied');

      setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove('copied');
      }, 1500);
    }
  },

  /**
   * Open tap tempo modal
   */
  openTapModal() {
    if (this.elements.tapModal) {
      this.elements.tapModal.classList.add('active');
      TapTempo.reset();
      this.updateTapDisplay();
    }
  },

  /**
   * Close tap tempo modal
   */
  closeTapModal() {
    if (this.elements.tapModal) {
      this.elements.tapModal.classList.remove('active');
    }
  },

  /**
   * Handle tap
   */
  handleTap() {
    const bpm = TapTempo.tap();
    this.updateTapDisplay(bpm);

    // Visual feedback
    if (this.elements.tapAreaBtn) {
      this.elements.tapAreaBtn.style.transform = 'scale(0.98)';
      setTimeout(() => {
        this.elements.tapAreaBtn.style.transform = '';
      }, 100);
    }
  },

  /**
   * Update tap tempo display
   * @param {number|null} bpm - Current BPM
   */
  updateTapDisplay(bpm) {
    const count = TapTempo.getTapCount();

    if (this.elements.tapBpmDisplay) {
      this.elements.tapBpmDisplay.textContent = bpm ? bpm : '---';
    }

    if (this.elements.tapCount) {
      this.elements.tapCount.textContent = count > 0 ? `${count} taps` : 'Start tapping...';
    }

    // Enable/disable use button
    if (this.elements.tapUseBtn) {
      this.elements.tapUseBtn.disabled = !bpm;
    }
  },

  /**
   * Reset tap tempo
   */
  resetTap() {
    TapTempo.reset();
    this.updateTapDisplay();
  },

  /**
   * Use tap BPM in calculator
   */
  useTapBpm() {
    const bpm = TapTempo.calculateBPM();
    if (bpm && this.elements.bpmInput) {
      this.elements.bpmInput.value = bpm;
      this.calculate();
      this.closeTapModal();
      Utils.showToast(`BPM set to ${bpm}`);
    }
  },

  /**
   * Initialize FAQ accordion
   */
  initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      if (question) {
        question.addEventListener('click', () => {
          // Close other items
          faqItems.forEach(other => {
            if (other !== item) {
              other.classList.remove('active');
            }
          });
          // Toggle this item
          item.classList.toggle('active');
        });
      }
    });
  },

  /**
   * Initialize mobile menu toggle
   */
  initMobileMenu() {
    if (this.elements.mobileMenuBtn && this.elements.mobileNav) {
      this.elements.mobileMenuBtn.addEventListener('click', () => {
        const isExpanded = this.elements.mobileNav.classList.toggle('active');
        this.elements.mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
        this.elements.mobileMenuBtn.setAttribute(
          'aria-label',
          isExpanded ? 'Close menu' : 'Open menu'
        );
      });

      // Close mobile menu when clicking a link
      this.elements.mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          this.elements.mobileNav.classList.remove('active');
          this.elements.mobileMenuBtn.setAttribute('aria-expanded', 'false');
          this.elements.mobileMenuBtn.setAttribute('aria-label', 'Open menu');
        });
      });
    }
  }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
