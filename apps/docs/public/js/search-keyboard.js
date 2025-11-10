/**
 * Global Keyboard Shortcuts for Search
 * Handles Cmd+K (Mac) and Ctrl+K (Windows/Linux) to open search modal
 */
(function() {
  'use strict';

  // Dispatch custom event to open search
  function openSearch() {
    const event = new CustomEvent('open-search', {
      bubbles: true,
      cancelable: true
    });
    document.dispatchEvent(event);
  }

  // Listen for keyboard shortcuts
  document.addEventListener('keydown', function(e) {
    // Cmd+K (Mac) or Ctrl+K (Windows/Linux)
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      // Prevent default browser behavior (like focusing address bar)
      e.preventDefault();
      openSearch();
    }
  });

  // Also dispatch event when search trigger button is clicked
  // This allows the trigger button to work without knowing about React state
  document.addEventListener('click', function(e) {
    if (e.target.closest('.search-trigger')) {
      e.preventDefault();
      openSearch();
    }
  });
})();
