import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEmail } from '../context/EmailContext';
import ComposeEmail from './ComposeEmail';
import KeyboardShortcutsHelp from './KeyboardShortcutsHelp';
import useKeyboardShortcuts from '../hooks/useKeyboardShortcuts';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  CheckCircleIcon,
  PlusIcon,
  SparklesIcon,
  PencilSquareIcon,
  QuestionMarkCircleIcon,
} from '@heroicons/react/24/outline';

const EmailList = () => {
  const navigate = useNavigate();
  const { emails, loading, fetchEmails, addManualEmail } = useEmail();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('needs-reply');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showComposeModal, setShowComposeModal] = useState(false);
  const [showShortcutsHelp, setShowShortcutsHelp] = useState(false);
  const [emailAddress, setEmailAddress] = useState('');
  const searchRef = useRef(null);

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onCompose: () => setShowComposeModal(true),
    onRefresh: fetchEmails,
    onAnalytics: () => navigate('/dashboard/analytics'),
    onSettings: () => navigate('/dashboard/settings'),
    onHome: () => navigate('/dashboard'),
    onSearch: () => searchRef.current?.focus(),
    onHelp: () => setShowShortcutsHelp(true),
  });

  useEffect(() => {
    fetchEmails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleEmailClick = (emailId) => {
    navigate(`/dashboard/email/${emailId}`);
  };

  const handleAddEmail = async () => {
    if (!emailAddress || !emailAddress.includes('@')) {
      alert('Please enter a valid email address');
      return;
    }

    await addManualEmail(emailAddress);
    setShowAddModal(false);
    // Force re-render to show connected state
    fetchEmails();
  };

  // Sort emails by priority for reply
  const sortedEmails = [...emails].sort((a, b) => {
    const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
    return (priorityOrder[a.replyPriority] || 99) - (priorityOrder[b.replyPriority] || 99);
  });

  const filteredEmails = sortedEmails.filter((email) => {
    const matchesSearch =
      email.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.from?.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter === 'needs-reply') return matchesSearch && email.needsReply;
    if (filter === 'urgent') return matchesSearch && email.replyPriority === 'urgent';
    if (filter === 'high') return matchesSearch && email.replyPriority === 'high';
    if (filter === 'medium') return matchesSearch && email.replyPriority === 'medium';
    if (filter === 'low') return matchesSearch && email.replyPriority === 'low';
    if (filter === 'all') return matchesSearch;
    
    return matchesSearch;
  });

  const getPriorityConfig = (priority) => {
    const configs = {
      urgent: { 
        color: 'bg-urgent-100 text-urgent-800 border-urgent-300', 
        icon: ExclamationTriangleIcon,
        label: 'URGENT - Reply Now',
        textColor: 'text-urgent-700'
      },
      high: { 
        color: 'bg-accent-100 text-accent-800 border-accent-300', 
        icon: ClockIcon,
        label: 'High Priority',
        textColor: 'text-accent-700'
      },
      medium: { 
        color: 'bg-yellow-100 text-yellow-800 border-yellow-300', 
        icon: ClockIcon,
        label: 'Medium Priority',
        textColor: 'text-yellow-700'
      },
      low: { 
        color: 'bg-success-100 text-success-800 border-success-300', 
        icon: CheckCircleIcon,
        label: 'Low Priority',
        textColor: 'text-success-700'
      },
    };
    return configs[priority] || { color: 'bg-secondary-100 text-secondary-700', icon: ClockIcon, label: 'Unknown', textColor: 'text-secondary-600' };
  };

  const needsReplyCount = emails.filter(e => e.needsReply).length;
  const urgentCount = emails.filter(e => e.replyPriority === 'urgent').length;

  const formatDate = (date) => {
    const emailDate = new Date(date);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (emailDate.toDateString() === today.toDateString()) {
      return emailDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    } else if (emailDate.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return emailDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-secondary-50 to-secondary-100">
      {/* Header */}
      <div className="border-b border-secondary-200 bg-white shadow-sm">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-black text-secondary-900 flex items-center gap-3">
                <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                  Email Triage
                </span>
                <SparklesIcon className="w-8 h-8 text-primary-600" />
              </h1>
              <p className="text-sm text-secondary-600 mt-2">
                <span className="font-bold text-primary-600">{needsReplyCount}</span> emails need your response
                {urgentCount > 0 && <span className="text-urgent-600 font-bold ml-2">• {urgentCount} URGENT</span>}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowComposeModal(true)}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-success-600 to-success-700 text-white font-semibold rounded-xl hover:from-success-700 hover:to-success-800 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
              >
                <PencilSquareIcon className="w-5 h-5" />
                Compose
              </button>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl hover:from-primary-700 hover:to-primary-800 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
              >
                <PlusIcon className="w-5 h-5" />
                Connect Mailbox
              </button>
              <button
                onClick={fetchEmails}
                disabled={loading}
                className="flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-secondary-300 text-secondary-700 font-semibold rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-all"
              >
                <ArrowPathIcon className={`w-5 h-5 ${loading ? 'animate-spin text-primary-600' : ''}`} />
                Refresh
              </button>
              <button
                onClick={() => setShowShortcutsHelp(true)}
                className="p-2.5 bg-white border-2 border-secondary-300 text-secondary-700 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-all"
                title="Keyboard shortcuts (?)"
              >
                <QuestionMarkCircleIcon className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-secondary-400" />
              <input
                ref={searchRef}
                type="text"
                placeholder="Search emails... (Ctrl+K)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border-2 border-secondary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div className="relative">
              <FunnelIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-secondary-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="pl-10 pr-8 py-3 border-2 border-secondary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none bg-white font-medium"
              >
                <option value="needs-reply">📬 Needs Reply</option>
                <option value="urgent">🚨 Urgent</option>
                <option value="high">⚠️ High Priority</option>
                <option value="medium">⏰ Medium Priority</option>
                <option value="low">✓ Low Priority</option>
                <option value="all">All Emails</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Email List */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-7xl mx-auto">
        {loading && emails.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-96">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-600 border-t-transparent mb-4"></div>
            <p className="text-secondary-600 font-medium">Reading your mailbox with AI...</p>
            <p className="text-secondary-500 text-sm mt-2">Analyzing and categorizing all emails</p>
          </div>
        ) : filteredEmails.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-96 bg-white rounded-2xl shadow-lg">
            <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-accent-100 rounded-full flex items-center justify-center mb-6">
              <SparklesIcon className="w-12 h-12 text-primary-600" />
            </div>
            {localStorage.getItem('connectedEmail') ? (
              <>
                <p className="text-xl font-bold text-secondary-900 mb-2">Mailbox Connected!</p>
                <p className="text-secondary-600 mb-2">Email: {localStorage.getItem('connectedEmail')}</p>
                <p className="text-sm text-secondary-500 mb-6">Ready for real email integration</p>
              </>
            ) : (
              <>
                <p className="text-xl font-bold text-secondary-900 mb-2">No mailbox connected</p>
                <p className="text-secondary-600 mb-6">Connect your email to analyze your entire mailbox</p>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
                >
                  Connect Your Mailbox
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredEmails.map((email) => {
              const priorityConfig = getPriorityConfig(email.replyPriority);
              const PriorityIcon = priorityConfig.icon;
              
              return (
                <div
                  key={email.id}
                  onClick={() => handleEmailClick(email.id)}
                  className={`bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl cursor-pointer transition-all transform hover:-translate-y-1 border-l-4 ${
                    email.replyPriority === 'urgent' ? 'border-urgent-500 bg-gradient-to-r from-urgent-50 to-white' :
                    email.replyPriority === 'high' ? 'border-accent-500 bg-gradient-to-r from-accent-50 to-white' :
                    email.replyPriority === 'medium' ? 'border-yellow-500 bg-gradient-to-r from-yellow-50 to-white' :
                    'border-success-500 bg-gradient-to-r from-success-50 to-white'
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                        {email.from?.charAt(0).toUpperCase() || 'U'}
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-bold text-secondary-900 truncate">
                          {email.from}
                        </h3>
                        <span className="text-sm text-secondary-500 ml-3 flex-shrink-0 font-medium">
                          {formatDate(email.receivedAt)}
                        </span>
                      </div>
                      
                      <p className="text-base font-semibold text-secondary-900 mb-3 truncate">
                        {email.subject}
                      </p>
                      
                      <p className="text-sm text-secondary-600 mb-4 line-clamp-2 leading-relaxed">
                        {email.snippet || email.body?.substring(0, 150)}
                      </p>
                      
                      <div className="flex items-center gap-3 flex-wrap">
                        {email.needsReply && (
                          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border-2 shadow-sm ${priorityConfig.color}`}>
                            <PriorityIcon className="w-5 h-5" />
                            {priorityConfig.label}
                          </span>
                        )}
                        {email.aiAnalysis && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold">
                            <SparklesIcon className="w-4 h-4" />
                            AI Analyzed
                          </span>
                        )}
                        {email.estimatedReplyTime && (
                          <span className="text-sm text-secondary-500 font-medium">
                            ⏱️ ~{email.estimatedReplyTime} min reply
                          </span>
                        )}
                        {email.category && (
                          <span className="px-3 py-1.5 bg-accent-100 text-accent-700 rounded-full text-xs font-semibold">
                            {email.category}
                          </span>
                        )}
                      </div>
                      
                      {email.aiSummary && (
                        <div className="mt-4 p-3 bg-primary-50 rounded-xl text-sm text-secondary-700 border-l-4 border-primary-400">
                          <strong className="text-primary-900">AI Summary:</strong> {email.aiSummary}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        </div>
      </div>

      {/* Add Email Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-8 shadow-2xl transform scale-100 animate-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-secondary-900">📬 Connect Your Mailbox</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-secondary-400 hover:text-secondary-600 text-2xl font-bold"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-5">
              <div className="bg-primary-50 border-l-4 border-primary-400 p-4 mb-4 rounded-lg">
                <p className="text-sm text-primary-900">
                  <strong>How it works:</strong> Enter your email address and AI will analyze your entire mailbox, categorize all emails, determine priorities, and suggest replies.
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-secondary-700 mb-2">
                  Your Email Address
                </label>
                <input
                  type="email"
                  value={emailAddress}
                  onChange={(e) => setEmailAddress(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 border-2 border-secondary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  autoFocus
                />
                <p className="text-xs text-secondary-500 mt-2">We'll simulate reading your mailbox and analyzing all emails</p>
              </div>
            </div>

            <div className="flex gap-3 justify-end mt-8">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-6 py-3 border-2 border-secondary-300 text-secondary-700 font-semibold rounded-xl hover:bg-secondary-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleAddEmail}
                className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl hover:shadow-lg transition-all flex items-center gap-2"
              >
                <SparklesIcon className="w-5 h-5" />
                Read & Analyze Mailbox
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Compose Email Modal */}
      <ComposeEmail isOpen={showComposeModal} onClose={() => setShowComposeModal(false)} />

      {/* Keyboard Shortcuts Help */}
      <KeyboardShortcutsHelp isOpen={showShortcutsHelp} onClose={() => setShowShortcutsHelp(false)} />
    </div>
  );
};

export default EmailList;
