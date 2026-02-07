import React, { useState } from 'react';
import { XMarkIcon, PaperAirplaneIcon, SparklesIcon } from '@heroicons/react/24/outline';

const ComposeEmail = ({ isOpen, onClose }) => {
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [generating, setGenerating] = useState(false);

  const handleSend = () => {
    // Simulate sending
    alert('Email sent successfully! (Demo mode)');
    onClose();
    // Reset form
    setTo('');
    setSubject('');
    setBody('');
  };

  const aiSuggestSubject = () => {
    setGenerating(true);
    setTimeout(() => {
      const suggestions = [
        'Follow-up on our previous discussion',
        'Quick question about the project',
        'Update on the timeline',
        'Meeting request for next week'
      ];
      setSubject(suggestions[Math.floor(Math.random() * suggestions.length)]);
      setGenerating(false);
    }, 1000);
  };

  const aiGenerateBody = () => {
    setGenerating(true);
    setTimeout(() => {
      const message = `Hi there,\n\nI hope this email finds you well. I wanted to reach out regarding ${subject || 'our recent conversation'}.\n\nI'd appreciate if we could discuss this further at your earliest convenience.\n\nBest regards`;
      setBody(message);
      setGenerating(false);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-secondary-200">
          <h2 className="text-xl font-bold text-secondary-900">Compose New Email</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary-100 rounded-lg transition-colors"
          >
            <XMarkIcon className="w-5 h-5 text-secondary-600" />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-4">
          {/* To Field */}
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              To
            </label>
            <input
              type="email"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="recipient@example.com"
              className="input-field"
            />
          </div>

          {/* Subject Field */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-secondary-700">
                Subject
              </label>
              <button
                onClick={aiSuggestSubject}
                disabled={generating}
                className="text-xs px-2 py-1 bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition-colors flex items-center gap-1"
              >
                <SparklesIcon className="w-3 h-3" />
                AI Suggest
              </button>
            </div>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Email subject"
              className="input-field"
            />
          </div>

          {/* Body Field */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-secondary-700">
                Message
              </label>
              <button
                onClick={aiGenerateBody}
                disabled={generating || !subject}
                className="text-xs px-2 py-1 bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition-colors flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <SparklesIcon className="w-3 h-3" />
                AI Generate
              </button>
            </div>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your message here..."
              rows={10}
              className="input-field resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-secondary-200 bg-secondary-50">
          <div className="text-xs text-secondary-500">
            {generating && (
              <span className="flex items-center gap-2">
                <SparklesIcon className="w-4 h-4 animate-pulse text-primary-600" />
                AI is generating...
              </span>
            )}
          </div>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={handleSend}
              disabled={!to || !subject || !body}
              className="btn-primary flex items-center gap-2"
            >
              <PaperAirplaneIcon className="w-4 h-4" />
              Send Email
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComposeEmail;
