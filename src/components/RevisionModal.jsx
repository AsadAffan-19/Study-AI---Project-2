import React, { useState, useEffect } from 'react';
import { useStudy } from '../context/StudyContext';
import { X } from 'lucide-react';

export default function RevisionModal({ isOpen, onClose, onSave, initialData }) {
  const { subjects, topics } = useStudy();
  const [formData, setFormData] = useState({
    subjectId: '',
    topicId: '',
    revisionDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        subjectId: subjects.find(s => s.name === initialData.subjectName)?.id || '',
        topicId: initialData.topicId || '',
        revisionDate: initialData.revisionDate.split('T')[0]
      });
    } else {
      setFormData({
        subjectId: '',
        topicId: '',
        revisionDate: new Date().toISOString().split('T')[0]
      });
    }
  }, [initialData, subjects]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.topicId) return;

    const selectedTopic = topics.find(t => t.id === formData.topicId);
    if (!selectedTopic) return;
    const selectedSubject = subjects.find(s => s.id === selectedTopic.subjectId);

    onSave({
      id: initialData ? initialData.id : `rev-${Date.now()}`,
      topicId: selectedTopic.id,
      topicName: selectedTopic.name,
      subjectName: selectedSubject.name,
      revisionDate: new Date(formData.revisionDate).toISOString(),
      completed: initialData ? initialData.completed : false
    });
  };

  const filteredTopics = topics.filter(t => t.subjectId === formData.subjectId);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">
            {initialData ? 'Edit Revision' : 'Schedule Revision'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <select
              required
              value={formData.subjectId}
              onChange={(e) => setFormData({ ...formData, subjectId: e.target.value, topicId: '' })}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
            >
              <option value="">Select a subject</option>
              {subjects.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Topic</label>
            <select
              required
              disabled={!formData.subjectId}
              value={formData.topicId}
              onChange={(e) => setFormData({ ...formData, topicId: e.target.value })}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium disabled:opacity-50"
            >
              <option value="">Select a topic</option>
              {filteredTopics.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Revision Date</label>
            <input
              type="date"
              required
              value={formData.revisionDate}
              onChange={(e) => setFormData({ ...formData, revisionDate: e.target.value })}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-gray-700"
            />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-sm"
            >
              Save Revision
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
