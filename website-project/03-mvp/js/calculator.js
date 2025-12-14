/**
 * MixCalc - Delay & Reverb Calculator
 */

const Calculator = {
  /**
   * Note value multipliers relative to quarter note
   */
  noteValues: {
    '1/1': 4,      // Whole note
    '1/2': 2,      // Half note
    '1/4': 1,      // Quarter note
    '1/8': 0.5,    // Eighth note
    '1/16': 0.25,  // Sixteenth note
    '1/32': 0.125  // Thirty-second note
  },

  /**
   * Calculate milliseconds from BPM for a note value
   * Formula: 60000 / BPM * noteValueMultiplier
   *
   * @param {number} bpm - Beats per minute
   * @param {number} noteValue - Note value multiplier (1 = quarter note)
   * @returns {number} - Time in milliseconds
   */
  bpmToMs(bpm, noteValue = 1) {
    if (bpm <= 0 || !isFinite(bpm)) return 0;
    const quarterNote = 60000 / bpm;
    return quarterNote * noteValue;
  },

  /**
   * Calculate dotted note value (1.5x normal)
   * @param {number} ms - Normal milliseconds
   * @returns {number} - Dotted milliseconds
   */
  getDotted(ms) {
    return ms * 1.5;
  },

  /**
   * Calculate triplet note value (2/3 of normal)
   * @param {number} ms - Normal milliseconds
   * @returns {number} - Triplet milliseconds
   */
  getTriplet(ms) {
    return ms * (2 / 3);
  },

  /**
   * Calculate all note values for a given BPM
   * @param {number} bpm - Beats per minute
   * @returns {Object} - All calculated values
   */
  getAllNoteValues(bpm) {
    const results = {};

    for (const [name, multiplier] of Object.entries(this.noteValues)) {
      const normal = this.bpmToMs(bpm, multiplier);
      results[name] = {
        normal: Math.round(normal * 100) / 100,
        dotted: Math.round(this.getDotted(normal) * 100) / 100,
        triplet: Math.round(this.getTriplet(normal) * 100) / 100
      };
    }

    return results;
  },

  /**
   * Get pre-delay suggestions
   * @param {number} bpm - Beats per minute
   * @returns {Object} - Pre-delay recommendations
   */
  getPreDelaySuggestions(bpm) {
    const eighthNote = this.bpmToMs(bpm, 0.5);
    const sixteenthNote = this.bpmToMs(bpm, 0.25);

    return {
      tempoSynced: Math.round(eighthNote),
      short: { min: 20, max: 40, label: 'Tight' },
      medium: { min: 50, max: 80, label: 'Natural' },
      long: { min: 100, max: 150, label: 'Spacious' },
      sixteenth: Math.round(sixteenthNote)
    };
  },

  /**
   * Calculate Hz from BPM for a note value
   * @param {number} bpm - Beats per minute
   * @param {number} noteValue - Note value multiplier
   * @returns {number} - Frequency in Hz
   */
  bpmToHz(bpm, noteValue = 1) {
    const ms = this.bpmToMs(bpm, noteValue);
    if (ms <= 0) return 0;
    return 1000 / ms;
  },

  /**
   * Convert milliseconds to BPM
   * @param {number} ms - Time in milliseconds
   * @param {number} noteValue - Note value multiplier
   * @returns {number} - BPM
   */
  msToBpm(ms, noteValue = 1) {
    if (ms <= 0) return 0;
    return 60000 / (ms / noteValue);
  },

  /**
   * Format milliseconds for display
   * @param {number} ms - Milliseconds
   * @returns {string} - Formatted string
   */
  formatMs(ms) {
    if (ms >= 1000) {
      return (ms / 1000).toFixed(2) + ' s';
    }
    if (ms >= 100) {
      return Math.round(ms) + ' ms';
    }
    return ms.toFixed(1) + ' ms';
  },

  /**
   * Get display-friendly note name
   * @param {string} note - Note key (e.g., '1/4')
   * @returns {string} - Display name (e.g., '1/4 note')
   */
  getNoteName(note) {
    const names = {
      '1/1': 'Whole',
      '1/2': 'Half',
      '1/4': 'Quarter',
      '1/8': 'Eighth',
      '1/16': 'Sixteenth',
      '1/32': 'Thirty-second'
    };
    return names[note] || note;
  }
};
