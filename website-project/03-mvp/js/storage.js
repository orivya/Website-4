/**
 * MixCalc - localStorage Helper
 */

const Storage = {
  prefix: 'mixcalc_',

  /**
   * Get value from localStorage
   * @param {string} key - Key to get
   * @returns {*} - Parsed value or null
   */
  get(key) {
    try {
      const value = localStorage.getItem(this.prefix + key);
      return value ? JSON.parse(value) : null;
    } catch (e) {
      console.warn('Storage.get error:', e);
      return null;
    }
  },

  /**
   * Set value in localStorage
   * @param {string} key - Key to set
   * @param {*} value - Value to store
   * @returns {boolean} - Success status
   */
  set(key, value) {
    try {
      localStorage.setItem(this.prefix + key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('Storage.set error:', e);
      return false;
    }
  },

  /**
   * Remove value from localStorage
   * @param {string} key - Key to remove
   */
  remove(key) {
    localStorage.removeItem(this.prefix + key);
  },

  /**
   * Clear all MixCalc data
   */
  clear() {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith(this.prefix)) {
        localStorage.removeItem(key);
      }
    });
  },

  // Convenience methods

  /**
   * Get last used BPM
   * @returns {number} - Last BPM or default (120)
   */
  getLastBPM() {
    return this.get('lastBPM') || 120;
  },

  /**
   * Save last used BPM
   * @param {number} bpm - BPM to save
   */
  setLastBPM(bpm) {
    this.set('lastBPM', bpm);
  },

  /**
   * Get user preferences
   * @returns {Object} - Preferences object
   */
  getPreferences() {
    return this.get('preferences') || {
      showDotted: true,
      showTriplet: true,
      theme: 'light'
    };
  },

  /**
   * Save user preferences
   * @param {Object} prefs - Preferences to save
   */
  setPreferences(prefs) {
    this.set('preferences', prefs);
  }
};
