/**
 * MixCalc - Utility Functions
 */

const Utils = {
  /**
   * Copy text to clipboard
   * @param {string} text - Text to copy
   * @returns {Promise<boolean>} - Success status
   */
  async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        return true;
      } catch (err) {
        return false;
      } finally {
        document.body.removeChild(textarea);
      }
    }
  },

  /**
   * Debounce function
   * @param {Function} func - Function to debounce
   * @param {number} wait - Wait time in ms
   * @returns {Function} - Debounced function
   */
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

  /**
   * Validate BPM input
   * @param {string|number} value - Value to validate
   * @returns {boolean} - Is valid
   */
  isValidBPM(value) {
    const num = parseInt(value, 10);
    return !isNaN(num) && num >= 20 && num <= 300;
  },

  /**
   * Format number with appropriate decimal places
   * @param {number} num - Number to format
   * @param {number} decimals - Decimal places
   * @returns {string} - Formatted number
   */
  formatNumber(num, decimals = 0) {
    if (num >= 1000) {
      return num.toFixed(0);
    }
    if (num >= 100) {
      return num.toFixed(decimals);
    }
    if (num >= 10) {
      return num.toFixed(Math.min(decimals, 1));
    }
    return num.toFixed(Math.min(decimals, 2));
  },

  /**
   * Show toast notification
   * @param {string} message - Message to show
   * @param {number} duration - Duration in ms
   */
  showToast(message, duration = 2000) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  },

  /**
   * Generate a unique ID
   * @returns {string} - Unique ID
   */
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
};
