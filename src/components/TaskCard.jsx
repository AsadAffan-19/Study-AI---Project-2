/**
 * @file TaskCard.jsx
 * @description Component to display a single task.
 */

import React from 'react';
import { Calendar, CheckCircle, Trash2, AlertCircle } from 'lucide-react';
import { formatDate, getDaysUntil, isOverdue } from '../utils/helpers';

export default function TaskCard({ task, onComplete, onDelete }) {
  const daysLeft = getDaysUntil(task.deadline);
  const overdue = isOverdue(task.deadline) && task.status !== 'Completed';

  const priorityStyles = {
    Low: 'bg-[#D1FAE5] text-[#065F46]',
    Medium: 'bg-[#FEF3C7] text-[#92400E]',
    High: 'bg-[#FEE2E2] text-[#991B1B]'
  };

  return (
    <div className={`bg-white rounded-lg p-4 shadow-sm border border-gray-100 transition-all hover:shadow-md ${task.status === 'Completed' ? 'opacity-75' : ''}`}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className={`font-bold text-gray-900 ${task.status === 'Completed' ? 'line-through' : ''}`}>
            {task.title}
          </h4>
          <p className="text-xs text-gray-500 mt-1">
            {task.subject} • {task.topic}
          </p>
        </div>
        <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full ${priorityStyles[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Calendar size={14} />
            <span>{formatDate(task.deadline)}</span>
          </div>
          
          {task.status !== 'Completed' && (
            <div className={`flex items-center gap-1 text-xs font-medium ${overdue ? 'text-red-600' : 'text-indigo-600'}`}>
              {overdue ? <AlertCircle size={14} /> : null}
              <span>{overdue ? 'Overdue' : `${daysLeft} days left`}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {task.status !== 'Completed' && (
            <button
              onClick={() => onComplete(task.id)}
              className="p-2 text-green-600 hover:bg-green-50 rounded-full transition-colors"
              title="Mark as Complete"
            >
              <CheckCircle size={18} />
            </button>
          )}
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
            title="Delete Task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
