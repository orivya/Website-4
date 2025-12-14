/**
 * MixCalc - Tap Tempo
 */

const TapTempo = {
  taps: [],
  maxTaps: 8,
  timeout: 3000, // Reset after 3 seconds of no taps
  lastTapTime: 0,

  /**
   * Register a tap
   * @returns {number|null} - Calculated BPM or null if not enough taps
   */
  tap() {
    const now = Date.now();

    // Reset if too long since last tap
    if (this.taps.length > 0 && now - this.lastTapTime > this.timeout) {
      this.reset();
    }

    this.lastTapTime = now;
    this.taps.push(now);

    // Keep only last N taps
    if (this.taps.length > this.maxTaps) {
      this.taps.shift();
    }

    return this.calculateBPM();
  },

  /**
   * Calculate BPM from recorded taps
   * @returns {number|null} - BPM or null if not enough data
   */
  calculateBPM() {
    if (this.taps.length < 2) {
      return null;
    }

    // Calculate average interval between taps
    let totalInterval = 0;
    for (let i = 1; i < this.taps.length; i++) {
      totalInterval += this.taps[i] - this.taps[i - 1];
    }

    const avgInterval = totalInterval / (this.taps.length - 1);
    const bpm = 60000 / avgInterval;

    // Clamp to valid range
    return Math.min(Math.max(Math.round(bpm), 20), 300);
  },

  /**
   * Reset all taps
   */
  reset() {
    this.taps = [];
    this.lastTapTime = 0;
  },

  /**
   * Get current tap count
   * @returns {number} - Number of taps
   */
  getTapCount() {
    return this.taps.length;
  },

  /**
   * Check if we have enough taps for a reliable BPM
   * @returns {boolean} - Has minimum taps
   */
  hasMinimumTaps() {
    return this.taps.length >= 4;
  },

  /**
   * Get confidence level based on tap count
   * @returns {string} - Confidence level
   */
  getConfidence() {
    const count = this.taps.length;
    if (count < 2) return 'none';
    if (count < 4) return 'low';
    if (count < 6) return 'medium';
    return 'high';
  }
};
