import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { EnvelopeIcon, ClockIcon, CheckCircleIcon, FunnelIcon } from '@heroicons/react/24/outline';

const Analytics = () => {
  const COLORS = ['#0F6CBD', '#10B981', '#F59E0B', '#F43F5E', '#64748B'];

  // Mock data for demonstration
  const categoryData = [
    { name: 'Urgent Reply', value: 45 },
    { name: 'High Priority', value: 120 },
    { name: 'Medium Priority', value: 230 },
    { name: 'Low Priority', value: 180 },
    { name: 'No Reply Needed', value: 659 },
  ];

  const timeData = [
    { day: 'Mon', emails: 65, processed: 58 },
    { day: 'Tue', emails: 78, processed: 72 },
    { day: 'Wed', emails: 82, processed: 80 },
    { day: 'Thu', emails: 71, processed: 68 },
    { day: 'Fri', emails: 89, processed: 85 },
    { day: 'Sat', emails: 42, processed: 40 },
    { day: 'Sun', emails: 38, processed: 36 },
  ];

  return (
    <div className="h-screen overflow-y-auto bg-secondary-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Analytics Dashboard</h1>
          <p className="text-secondary-600 mt-1">Monitor your email processing insights</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-secondary-600">Emails Analyzed</p>
                <p className="text-2xl font-bold text-secondary-900 mt-1">1,234</p>
                <p className="text-xs text-primary-600 mt-1">All emails scanned</p>
              </div>
              <EnvelopeIcon className="w-12 h-12 text-primary-600" />
            </div>
          </div>

          <div className="card bg-urgent-50 border-urgent-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-secondary-600">Need Reply</p>
                <p className="text-2xl font-bold text-urgent-700 mt-1">23</p>
                <p className="text-xs text-urgent-600 mt-1 font-semibold">5 urgent</p>
              </div>
              <ClockIcon className="w-12 h-12 text-urgent-600" />
            </div>
          </div>

          <div className="card bg-success-50 border-success-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-secondary-600">Avg Response Time</p>
                <p className="text-2xl font-bold text-success-700 mt-1">2.4h</p>
                <p className="text-xs text-success-600 mt-1">-18% improvement</p>
              </div>
              <CheckCircleIcon className="w-12 h-12 text-success-600" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-secondary-600">Replies Generated</p>
                <p className="text-2xl font-bold text-secondary-900 mt-1">156</p>
                <p className="text-xs text-primary-600 mt-1">AI assisted</p>
              </div>
              <FunnelIcon className="w-12 h-12 text-primary-600" />
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Email Volume Chart */}
          <div className="card">
            <h3 className="text-lg font-semibold text-secondary-900 mb-4">
              Email Volume This Week
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={timeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="emails" fill="#0F6CBD" name="Received" />
                <Bar dataKey="processed" fill="#10B981" name="Processed" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Priority Distribution */}
          <div className="card">
            <h3 className="text-lg font-semibold text-secondary-900 mb-4">
              Reply Priority Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h3 className="text-lg font-semibold text-secondary-900 mb-4">
            Recent Activity
          </h3>
          <div className="space-y-3">
            {[
              { action: 'Rule applied', detail: 'Newsletter moved to folder', time: '2 minutes ago' },
              { action: 'Email categorized', detail: 'Marked as Important', time: '15 minutes ago' },
              { action: 'Auto-reply sent', detail: 'Response to client inquiry', time: '1 hour ago' },
              { action: 'Bulk archive', detail: '25 promotional emails', time: '3 hours ago' },
              { action: 'Priority alert', detail: 'Urgent email from boss', time: '5 hours ago' },
            ].map((activity, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-secondary-200 last:border-0">
                <div>
                  <p className="text-sm font-medium text-secondary-900">{activity.action}</p>
                  <p className="text-xs text-secondary-600">{activity.detail}</p>
                </div>
                <span className="text-xs text-secondary-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
