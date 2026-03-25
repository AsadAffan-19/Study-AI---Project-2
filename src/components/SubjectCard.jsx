/**
 * @file SubjectCard.jsx
 * @description Component to display a subject and its topics.
 */

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';

export default function SubjectCard({ subject, topics, onAddTopic, onUpdateTopicStatus, onDeleteSubject }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddTopic, setShowAddTopic] = useState(false);
  const [newTopicName, setNewTopicName] = useState('');
  const [newTopicDifficulty, setNewTopicDifficulty] = useState('Medium');

  const handleAddTopic = (e) => {
    e.preventDefault();
    if (!newTopicName.trim()) return;
    onAddTopic(subject.id, { name: newTopicName, difficulty: newTopicDifficulty });
    setNewTopicName('');
    setShowAddTopic(false);
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-sm border-l-4 overflow-hidden transition-all duration-200"
      style={{ borderLeftColor: subject.color }}
    >
      <div className="p-4 flex items-center justify-between cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{subject.name}</h3>
          <p className="text-sm text-gray-500">{subject.description}</p>
          <span className="text-xs font-medium text-indigo-600 mt-1 inline-block">
            {topics.length} Topics
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={(e) => { e.stopPropagation(); onDeleteSubject(subject.id); }}
            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={18} />
          </button>
          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </div>

      {isExpanded && (
        <div className="px-4 pb-4 border-t border-gray-100 bg-gray-50">
          <div className="py-3 flex items-center justify-between">
            <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Topics</h4>
            <button 
              onClick={() => setShowAddTopic(!showAddTopic)}
              className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800"
            >
              <Plus size={14} /> Add Topic
            </button>
          </div>

          {showAddTopic && (
            <form onSubmit={handleAddTopic} className="mb-4 p-3 bg-white rounded border border-gray-200 shadow-sm">
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Topic name..."
                  value={newTopicName}
                  onChange={(e) => setNewTopicName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                  autoFocus
                />
                <div className="flex items-center gap-2">
                  <select
                    value={newTopicDifficulty}
                    onChange={(e) => setNewTopicDifficulty(e.target.value)}
                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded bg-white"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                  <button type="submit" className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded hover:bg-indigo-700">
                    Add
                  </button>
                </div>
              </div>
            </form>
          )}

          <div className="space-y-2">
            {topics.length === 0 ? (
              <p className="text-xs text-gray-400 italic py-2">No topics added yet.</p>
            ) : (
              topics.map(topic => (
                <div key={topic.id} className="flex items-center justify-between p-2 bg-white rounded border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className={`w-2 h-2 rounded-full ${
                      topic.difficulty === 'Easy' ? 'bg-green-400' : 
                      topic.difficulty === 'Medium' ? 'bg-orange-400' : 'bg-red-400'
                    }`} />
                    <span className="text-sm font-medium text-gray-700">{topic.name}</span>
                  </div>
                  <select
                    value={topic.status}
                    onChange={(e) => onUpdateTopicStatus(topic.id, e.target.value)}
                    className="text-xs border-none bg-gray-100 rounded px-2 py-1 focus:ring-0 cursor-pointer"
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Needs Revision">Needs Revision</option>
                  </select>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
