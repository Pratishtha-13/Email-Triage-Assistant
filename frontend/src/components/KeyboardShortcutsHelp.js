import React from 'react';
import { XMarkIcon, CommandLineIcon } from '@heroicons/react/24/outline';

const KeyboardShortcutsHelp = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'C', description: 'Compose new email' },
    { key: 'R', description: 'Refresh emails' },
    { key: 'A', description: 'Navigate to Analytics' },
    { key: 'S', description: 'Navigate to Settings' },
    { key: 'H or Esc', description: 'Go to Home/Inbox' },
    { key: 'Ctrl/⌘ + K', description: 'Focus search bar' },
    { key: '?', description: 'Show keyboard shortcuts' },
  ];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-secondary-200 bg-gradient-to-r from-primary-50 to-accent-50">
          <div className="flex items-center gap-3">
            <CommandLineIcon className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-bold text-secondary-900">Keyboard Shortcuts</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary-100 rounded-lg transition-colors"
          >
            <XMarkIcon className="w-5 h-5 text-secondary-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-sm text-secondary-600 mb-6">
            Use these keyboard shortcuts to navigate faster and boost your productivity.
          </p>
          
          <div className="space-y-3">
            {shortcuts.map((shortcut, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary-50 transition-colors"
              >
                <span className="text-secondary-700">{shortcut.description}</span>
                <kbd className="px-3 py-1.5 bg-secondary-100 border border-secondary-300 rounded-lg text-sm font-mono font-semibold text-secondary-900 shadow-sm">
                  {shortcut.key}
                </kbd>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-primary-50 border-l-4 border-primary-400 rounded-lg">
            <p className="text-sm text-primary-900">
              <strong>Tip:</strong> Press <kbd className="px-2 py-0.5 bg-white border border-primary-300 rounded text-xs font-mono">?</kbd> anytime to view this help menu.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end p-6 border-t border-secondary-200 bg-secondary-50">
          <button onClick={onClose} className="btn-primary">
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
};

export default KeyboardShortcutsHelp;
