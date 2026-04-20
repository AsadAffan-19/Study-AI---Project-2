/**
 * @file RevisionList.jsx
 * @description Displays grouped revision sessions.
 */

import React from 'react';
import { CheckCircle, Calendar, Clock, RotateCcw, Edit2, Trash2 } from 'lucide-react';
import { formatDate } from '../utils/helpers';
import { isToday, isTomorrow, isPast, parseISO } from 'date-fns';

export default function RevisionList({ sessions, onComplete, onReschedule, onEdit, onDelete }) {
  if (sessions.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
        <Clock className="mx-auto text-gray-300 mb-2" size={40} />
        <p className="text-gray-500">No revision sessions scheduled.</p>
      </div>
    );
  }

  const groupSessions = () => {
    const groups = {
      Overdue: [],
      Today: [],
      Tomorrow: [],
      Upcoming: []
    };

    sessions.forEach(session => {
      if (session.completed) return;
      
      const date = parseISO(session.revisionDate);
      if (isPast(date) && !isToday(date)) {
        groups.Overdue.push(session);
      } else if (isToday(date)) {
        groups.Today.push(session);
      } else if (isTomorrow(date)) {
        groups.Tomorrow.push(session);
      } else {
        groups.Upcoming.push(session);
      }
    });

    return groups;
  };

  const groups = groupSessions();

  return (
    <div className="space-y-8">
      {Object.entries(groups).map(([title, items]) => (
        items.length > 0 && (
          <div key={title}>
            <h3 className={`text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-2 ${
              title === 'Overdue' ? 'text-red-600' : 'text-gray-500'
            }`}>
              {title} <span className="text-xs font-normal bg-gray-100 px-2 py-0.5 rounded-full">{items.length}</span>
            </h3>
            <div className="grid gap-3">
              {items.map(session => (
                <div key={session.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                      <RotateCcw size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{session.topicName}</h4>
                      <p className="text-xs text-gray-500">{session.subjectName}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="hidden sm:flex items-center gap-1 text-xs text-gray-400">
                      <Calendar size={14} />
                      <span>{formatDate(session.revisionDate)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onEdit(session)}
                        className="p-1.5 text-indigo-600 flex items-center gap-1 hover:bg-indigo-50 rounded-lg transition-colors text-xs font-semibold"
                        title="Edit Revision"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => onDelete(session.id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Revision"
                      >
                        <Trash2 size={16} />
                      </button>
                      <button
                        onClick={() => onComplete(session.id)}
                        className="p-1.5 ml-1 text-green-600 hover:bg-green-50 rounded-full transition-colors"
                        title="Mark as Done"
                      >
                        <CheckCircle size={20} />
                      </button>
                      <button
                        onClick={() => onReschedule(session.id)}
                        className="text-xs font-medium text-gray-500 hover:text-gray-800 px-2 py-1"
                      >
                        Reschedule
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      ))}
    </div>
  );
}
