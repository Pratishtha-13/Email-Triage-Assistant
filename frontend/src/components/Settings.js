import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { BellIcon, ShieldCheckIcon, EnvelopeIcon, CogIcon } from '@heroicons/react/24/outline';

const Settings = () => {
  const { user } = useAuth();
  const [settings, setSettings] = useState({
    notifications: {
      emailAlerts: true,
      priorityOnly: false,
      dailySummary: true,
    },
    processing: {
      autoCategorize: true,
      autoArchive: false,
      smartReply: true,
    },
    privacy: {
      dataStorage: '30days',
      shareAnalytics: false,
    },
  });

  const handleSave = () => {
    // Save settings to backend
    alert('Settings saved successfully!');
  };

  return (
    <div className="h-screen overflow-y-auto bg-secondary-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Settings</h1>
          <p className="text-secondary-600 mt-1">Manage your account and preferences</p>
        </div>

        {/* Account Info */}
        <div className="card">
          <h2 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center gap-2">
            <EnvelopeIcon className="w-5 h-5 text-primary-600" />
            Account Information
          </h2>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-secondary-700">Email Address</label>
              <p className="text-secondary-900 mt-1">{user?.email}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-secondary-700">Provider</label>
              <p className="text-secondary-900 mt-1 capitalize">{user?.provider}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-secondary-700">Account Status</label>
              <span className="inline-flex items-center px-2 py-0.5 mt-1 rounded text-xs font-medium bg-success-100 text-success-700">
                Active
              </span>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="card">
          <h2 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center gap-2">
            <BellIcon className="w-5 h-5 text-primary-600" />
            Notifications
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-secondary-900">Email Alerts</p>
                <p className="text-sm text-secondary-600">Receive notifications for new emails</p>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications.emailAlerts}
                onChange={(e) => setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, emailAlerts: e.target.checked }
                })}
                className="w-4 h-4 text-primary-600 rounded"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-secondary-900">Priority Only</p>
                <p className="text-sm text-secondary-600">Only notify for high-priority emails</p>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications.priorityOnly}
                onChange={(e) => setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, priorityOnly: e.target.checked }
                })}
                className="w-4 h-4 text-primary-600 rounded"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-secondary-900">Daily Summary</p>
                <p className="text-sm text-secondary-600">Receive end-of-day email summary</p>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications.dailySummary}
                onChange={(e) => setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, dailySummary: e.target.checked }
                })}
                className="w-4 h-4 text-primary-600 rounded"
              />
            </div>
          </div>
        </div>

        {/* Processing */}
        <div className="card">
          <h2 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center gap-2">
            <CogIcon className="w-5 h-5 text-primary-600" />
            Email Processing
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-secondary-900">Auto-Categorize</p>
                <p className="text-sm text-secondary-600">Automatically categorize incoming emails</p>
              </div>
              <input
                type="checkbox"
                checked={settings.processing.autoCategorize}
                onChange={(e) => setSettings({
                  ...settings,
                  processing: { ...settings.processing, autoCategorize: e.target.checked }
                })}
                className="w-4 h-4 text-primary-600 rounded"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-secondary-900">Auto-Archive</p>
                <p className="text-sm text-secondary-600">Archive old promotional emails</p>
              </div>
              <input
                type="checkbox"
                checked={settings.processing.autoArchive}
                onChange={(e) => setSettings({
                  ...settings,
                  processing: { ...settings.processing, autoArchive: e.target.checked }
                })}
                className="w-4 h-4 text-primary-600 rounded"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-secondary-900">Smart Reply</p>
                <p className="text-sm text-secondary-600">Enable AI-powered reply suggestions</p>
              </div>
              <input
                type="checkbox"
                checked={settings.processing.smartReply}
                onChange={(e) => setSettings({
                  ...settings,
                  processing: { ...settings.processing, smartReply: e.target.checked }
                })}
                className="w-4 h-4 text-primary-600 rounded"
              />
            </div>
          </div>
        </div>

        {/* Privacy */}
        <div className="card">
          <h2 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center gap-2">
            <ShieldCheckIcon className="w-5 h-5 text-primary-600" />
            Privacy & Data
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Data Storage Duration
              </label>
              <select
                value={settings.privacy.dataStorage}
                onChange={(e) => setSettings({
                  ...settings,
                  privacy: { ...settings.privacy, dataStorage: e.target.value }
                })}
                className="input-field"
              >
                <option value="7days">7 days</option>
                <option value="30days">30 days</option>
                <option value="90days">90 days</option>
                <option value="1year">1 year</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-secondary-900">Share Analytics</p>
                <p className="text-sm text-secondary-600">Help improve the service with anonymous data</p>
              </div>
              <input
                type="checkbox"
                checked={settings.privacy.shareAnalytics}
                onChange={(e) => setSettings({
                  ...settings,
                  privacy: { ...settings.privacy, shareAnalytics: e.target.checked }
                })}
                className="w-4 h-4 text-primary-600 rounded"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button onClick={handleSave} className="btn-primary">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
