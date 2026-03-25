/**
 * @file Subjects.jsx
 * @description Page for managing subjects and their topics.
 */

import React, { useState } from 'react';
import { useSubjects } from '../hooks/useSubjects';
import SubjectCard from '../components/SubjectCard';
import { Plus, X } from 'lucide-react';
import { toast } from 'react-toastify';

const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

export default function Subjects() {
  const { subjects, topics, addSubject, deleteSubject, addTopic, updateTopicStatus } = useSubjects();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Subject name is required');
      return;
    }
    addSubject({ name, description, color: selectedColor });
    toast.success('Subject added successfully!');
    setName('');
    setDescription('');
    setShowForm(false);
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Subjects</h1>
          <p className="text-gray-500">Organize your study areas and track topics.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-all shadow-md active:scale-95"
        >
          {showForm ? <X size={20} /> : <Plus size={20} />}
          {showForm ? 'Cancel' : 'Add Subject'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-md border border-indigo-100 animate-in fade-in zoom-in duration-300">
          <h3 className="text-lg font-bold text-gray-900 mb-4">New Subject</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Subject Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="e.g. Physics, History, Marketing..."
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Description (Optional)</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                rows="2"
                placeholder="Briefly describe what this subject covers..."
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Theme Color</label>
              <div className="flex gap-3">
                {COLORS.map(color => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      selectedColor === color ? 'border-gray-900 scale-110' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg font-bold hover:bg-indigo-700 transition-colors"
            >
              Create Subject
            </button>
          </form>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {subjects.length > 0 ? (
          subjects.map(subject => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              topics={topics.filter(t => t.subjectId === subject.id)}
              onAddTopic={(subjectId, topicData) => {
                addTopic({ ...topicData, subjectId });
                toast.success('Topic added!');
              }}
              onUpdateTopicStatus={(topicId, status) => {
                updateTopicStatus(topicId, status);
                if (status === 'Completed') toast.info('Topic completed! Revision scheduled.');
              }}
              onDeleteSubject={(id) => {
                if (window.confirm('Are you sure? This will delete all topics in this subject.')) {
                  deleteSubject(id);
                  toast.warn('Subject deleted');
                }
              }}
            />
          ))
        ) : (
          <div className="md:col-span-2 text-center py-20 bg-white rounded-xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400">No subjects yet. Click "Add Subject" to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
}
