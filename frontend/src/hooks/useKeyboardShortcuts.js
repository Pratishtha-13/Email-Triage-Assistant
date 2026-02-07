import { useEffect } from 'react';

/**
 * Keyboard Shortcuts Component
 * Provides global keyboard shortcuts for the Email Triage Assistant
 * 
 * Shortcuts:
 * - Ctrl/Cmd + K: Search focus
 * - C: Compose new email
 * - A: Navigate to Analytics
 * - S: Navigate to Settings
 * - R: Refresh emails
 * - ?: Show keyboard shortcuts help
 */

const useKeyboardShortcuts = (handlers) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Skip if user is typing in an input field
      if (event.target.tagName === 'INPUT' || 
          event.target.tagName === 'TEXTAREA' ||
          event.target.isContentEditable) {
        // Allow Ctrl/Cmd + K even in input fields
        if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
          event.preventDefault();
          handlers.onSearch?.();
        }
        return;
      }

      // Compose email: C
      if (event.key === 'c' && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        handlers.onCompose?.();
      }

      // Analytics: A
      if (event.key === 'a' && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        handlers.onAnalytics?.();
      }

      // Settings: S
      if (event.key === 's' && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        handlers.onSettings?.();
      }

      // Refresh: R
      if (event.key === 'r' && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        handlers.onRefresh?.();
      }

      // Help: ?
      if (event.key === '?' && event.shiftKey) {
        event.preventDefault();
        handlers.onHelp?.();
      }

      // Home: H or Escape
      if ((event.key === 'h' || event.key === 'Escape') && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        handlers.onHome?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlers]);
};

export default useKeyboardShortcuts;
