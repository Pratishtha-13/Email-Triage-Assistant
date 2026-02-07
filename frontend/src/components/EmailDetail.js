import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEmail } from '../context/EmailContext';
import {
  ArrowLeftIcon,
  ArchiveBoxIcon,
  ChatBubbleLeftIcon,
  SparklesIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline';

const EmailDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedEmail, getEmailById, generateDraft, summarizeThread, archiveEmail, markAsRead } = useEmail();
  const [loading, setLoading] = useState(false);
  const [draftContext, setDraftContext] = useState('');
  const [generatedDraft, setGeneratedDraft] = useState('');
  const [summary, setSummary] = useState('');
  const [showDraftModal, setShowDraftModal] = useState(false);

  useEffect(() => {
    if (id) {
      getEmailById(id);
      markAsRead(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleGenerateDraft = async (priority = 'normal') => {
    setLoading(true);
    try {
      const result = await generateDraft(id, draftContext || `Generate a ${priority} priority reply`);
      setGeneratedDraft(result.draft);
      setShowDraftModal(false);
    } catch (error) {
      alert('Failed to generate draft');
    } finally {
      setLoading(false);
    }
  };

  const quickReply = async (type) => {
    setLoading(true);
    try {
      const contexts = {
        acknowledge: 'Generate a brief acknowledgment that I received this and will respond in detail soon',
        positive: 'Generate a positive, agreeable response',
        decline: 'Generate a polite decline or "no" response',
        question: 'Generate a response that asks for more information or clarification'
      };
      const result = await generateDraft(id, contexts[type]);
      setGeneratedDraft(result.draft);
    } catch (error) {
      alert('Failed to generate quick reply');
    } finally {
      setLoading(false);
    }
  };

  const handleSummarize = async () => {
    setLoading(true);
    try {
      const result = await summarizeThread(id);
      setSummary(result.summary);
    } catch (error) {
      alert('Failed to summarize thread');
    } finally {
      setLoading(false);
    }
  };

  const handleArchive = async () => {
    try {
      await archiveEmail(id);
      navigate('/dashboard');
    } catch (error) {
      alert('Failed to archive email');
    }
  };

  if (!selectedEmail) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const priorityConfig = {
    urgent: { bg: 'bg-urgent-100', text: 'text-urgent-800', border: 'border-urgent-400', label: 'URGENT - Reply Immediately' },
    high: { bg: 'bg-accent-100', text: 'text-accent-800', border: 'border-accent-400', label: 'High Priority Reply' },
    medium: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-400', label: 'Medium Priority' },
    low: { bg: 'bg-success-100', text: 'text-success-800', border: 'border-success-400', label: 'Low Priority' },
  };

  const priority = priorityConfig[selectedEmail?.replyPriority] || priorityConfig.medium;

  return (
    <div className="h-screen flex flex-col bg-secondary-50">
      {/* Header */}
      <div className="border-b border-secondary-200 p-6 bg-white shadow-sm">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-secondary-100 rounded-lg transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5 text-secondary-700" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-semibold text-secondary-900">
              {selectedEmail.subject}
            </h1>
            {selectedEmail.needsReply && (
              <div className={`inline-flex items-center gap-2 px-3 py-1 ${priority.bg} ${priority.text} rounded-full text-sm font-semibold mt-2 border-2 ${priority.border}`}>
                <SparklesIcon className="w-4 h-4" />
                {priority.label}
              </div>
            )}
          </div>
        </div>

        {/* Priority Action Buttons */}
        <div className="space-y-3">
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => handleGenerateDraft('detailed')}
              disabled={loading}
              className="btn-primary flex items-center gap-2"
            >
              <ChatBubbleLeftIcon className="w-5 h-5" />
              Generate Full Reply
            </button>
            <button
              onClick={handleSummarize}
              disabled={loading}
              className="btn-secondary flex items-center gap-2 text-sm"
            >
              <DocumentTextIcon className="w-4 h-4" />
              Summarize Email
            </button>
            <button
              onClick={handleArchive}
              className="btn-secondary flex items-center gap-2 text-sm text-secondary-600"
            >
              <ArchiveBoxIcon className="w-4 h-4" />
              Archive
            </button>
          </div>
          
          {/* Quick Reply Options */}
          <div className="flex gap-2 flex-wrap">
            <span className="text-xs text-secondary-600 flex items-center">Quick Replies:</span>
            <button
              onClick={() => quickReply('acknowledge')}
              disabled={loading}
              className="text-xs px-3 py-1 bg-primary-100 text-primary-700 rounded-full hover:bg-primary-200"
            >
              👍 Acknowledge
            </button>
            <button
              onClick={() => quickReply('positive')}
              disabled={loading}
              className="text-xs px-3 py-1 bg-success-100 text-success-700 rounded-full hover:bg-success-200"
            >
              ✓ Yes/Agree
            </button>
            <button
              onClick={() => quickReply('decline')}
              disabled={loading}
              className="text-xs px-3 py-1 bg-urgent-100 text-urgent-700 rounded-full hover:bg-urgent-200"
            >
              ✗ Decline
            </button>
            <button
              onClick={() => quickReply('question')}
              disabled={loading}
              className="text-xs px-3 py-1 bg-accent-100 text-accent-700 rounded-full hover:bg-accent-200"
            >
              ❓ Ask Question
            </button>
          </div>
        </div>
      </div>

      {/* Email Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Email Header */}
          <div className="card">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-semibold text-lg shadow-lg">
                {selectedEmail.from?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-lg font-semibold text-secondary-900">
                    {selectedEmail.from}
                  </h2>
                  {selectedEmail.category && (
                    <span className="px-2 py-0.5 bg-primary-100 text-primary-700 rounded text-xs font-medium">
                      {selectedEmail.category}
                    </span>
                  )}
                </div>
                <p className="text-sm text-secondary-600">
                  To: {selectedEmail.to}
                </p>
                <p className="text-xs text-secondary-500 mt-1">
                  {new Date(selectedEmail.receivedAt).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Email Body */}
          <div className="card">
            <div className="prose max-w-none">
              <div dangerouslySetInnerHTML={{ __html: selectedEmail.body || selectedEmail.textBody }} />
            </div>
          </div>

          {/* Summary */}
          {summary && (
            <div className="card bg-primary-50 border-primary-200">
              <h3 className="text-lg font-semibold text-secondary-900 mb-3 flex items-center gap-2">
                <DocumentTextIcon className="w-5 h-5 text-primary-600" />
                AI Summary
              </h3>
              <p className="text-secondary-700 whitespace-pre-wrap">{summary}</p>
            </div>
          )}

          {/* Generated Draft */}
          {generatedDraft && (
            <div className="card bg-success-50 border-success-200">
              <h3 className="text-lg font-semibold text-secondary-900 mb-3 flex items-center gap-2">
                <ChatBubbleLeftIcon className="w-5 h-5 text-success-600" />
                Generated Reply
              </h3>
              <div className="bg-white rounded-lg p-4 border border-success-300">
                <p className="text-secondary-700 whitespace-pre-wrap">{generatedDraft}</p>
              </div>
              <div className="flex gap-2 mt-3">
                <button className="btn-primary text-sm">Send Reply</button>
                <button className="btn-secondary text-sm">Copy to Clipboard</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Draft Modal */}
      {showDraftModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-lg w-full p-6">
            <h3 className="text-lg font-semibold mb-4">Generate Reply</h3>
            <textarea
              value={draftContext}
              onChange={(e) => setDraftContext(e.target.value)}
              placeholder="Add context for the reply (optional)..."
              className="input-field min-h-32 mb-4"
            />
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setShowDraftModal(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleGenerateDraft}
                disabled={loading}
                className="btn-primary"
              >
                {loading ? 'Generating...' : 'Generate'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmailDetail;
