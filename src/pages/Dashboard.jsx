/**
 * @file Dashboard.jsx
 * @description Main overview page with stats and charts.
 */

import React from 'react';
import { useStudy } from '../context/StudyContext';
import { useProgress } from '../hooks/useProgress';
import ProgressChart from '../components/ProgressChart';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { CheckCircle, Clock, BookOpen, RotateCcw, Quote } from 'lucide-react';
import { formatDate } from '../utils/helpers';

const quotes = [
  "The secret of getting ahead is getting started.",
  "It always seems impossible until it's done.",
  "Don't let what you cannot do interfere with what you can do.",
  "The expert in anything was once a beginner.",
  "Success is the sum of small efforts, repeated day in and day out.",
  "Your education is a dress rehearsal for a life that is yours to lead."
];

export default function Dashboard() {
  const { tasks, revisionSessions } = useStudy();
  const { getCompletionPercentage, getSubjectProgress } = useProgress();

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  
  const stats = [
    { label: 'Total Tasks', value: tasks.length, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Completed', value: tasks.filter(t => t.status === 'Completed').length, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Pending', value: tasks.filter(t => t.status === 'Pending').length, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Revision', value: revisionSessions.filter(r => !r.completed).length, icon: RotateCcw, color: 'text-indigo-600', bg: 'bg-indigo-50' }
  ];

  const pieData = [
    { name: 'Completed', value: tasks.filter(t => t.status === 'Completed').length },
    { name: 'Pending', value: tasks.filter(t => t.status !== 'Completed').length }
  ];
  const COLORS = ['#10B981', '#E2E8F0'];

  const upcomingRevisions = revisionSessions
    .filter(r => !r.completed)
    .sort((a, b) => new Date(a.revisionDate) - new Date(b.revisionDate))
    .slice(0, 3);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header & Quote */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, Scholar!</h1>
          <p className="text-gray-500">Here's what's happening with your studies today.</p>
        </div>
        <div className="flex items-start gap-3 max-w-md bg-indigo-50 p-4 rounded-lg border border-indigo-100">
          <Quote className="text-indigo-400 shrink-0" size={20} />
          <p className="text-sm italic text-indigo-900 font-medium">"{randomQuote}"</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Subject Progress Bar Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Subject Progress</h3>
          <ProgressChart data={getSubjectProgress()} />
        </div>

        {/* Task Completion Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
          <h3 className="text-lg font-bold text-gray-900 mb-6 w-full">Task Completion</h3>
          <div className="h-48 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-gray-900">{getCompletionPercentage()}%</span>
            </div>
          </div>
          <div className="mt-4 flex gap-4 text-xs font-medium">
            <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[#10B981]"></span> Completed</div>
            <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[#E2E8F0]"></span> Remaining</div>
          </div>
        </div>
      </div>

      {/* Upcoming Revision */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-900">Upcoming Revisions</h3>
          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800">View All</button>
        </div>
        <div className="space-y-4">
          {upcomingRevisions.length > 0 ? (
            upcomingRevisions.map(session => (
              <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-indigo-600 shadow-sm">
                    <RotateCcw size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{session.topicName}</h4>
                    <p className="text-xs text-gray-500">{session.subjectName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">{formatDate(session.revisionDate)}</p>
                  <p className="text-xs text-gray-400">Scheduled</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center py-4 text-gray-400 italic">No upcoming revisions. Keep studying!</p>
          )}
        </div>
      </div>
    </div>
  );
}
