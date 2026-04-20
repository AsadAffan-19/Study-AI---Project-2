/**
 * @file Revision.jsx
 * @description Page for managing revision sessions with a calendar view.
 */

import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import RevisionList from '../components/RevisionList';
import RevisionModal from '../components/RevisionModal';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { toast } from 'react-toastify';
import { addDays } from 'date-fns';
import { Plus } from 'lucide-react';

export default function Revision() {
  const { revisionSessions, setRevisionSessions } = useStudy();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRevision, setEditingRevision] = useState(null);

  const handleComplete = (id) => {
    setRevisionSessions(prev => prev.map(r => 
      r.id === id ? { ...r, completed: true } : r
    ));
    toast.success('Revision completed! Great job!');
  };

  const handleReschedule = (id) => {
    setRevisionSessions(prev => prev.map(r => 
      r.id === id ? { ...r, revisionDate: addDays(new Date(r.revisionDate), 2).toISOString() } : r
    ));
    toast.info('Rescheduled for 2 days later.');
  };

  const handleAdd = () => {
    setEditingRevision(null);
    setIsModalOpen(true);
  };

  const handleEdit = (session) => {
    setEditingRevision(session);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this revision?")) {
      setRevisionSessions(prev => prev.filter(r => r.id !== id));
      toast.info('Revision deleted.');
    }
  };

  const handleSaveModal = (data) => {
    if (editingRevision) {
      setRevisionSessions(prev => prev.map(r => r.id === data.id ? data : r));
      toast.success('Revision updated!');
    } else {
      setRevisionSessions(prev => [...prev, data]);
      toast.success('Revision scheduled!');
    }
    setIsModalOpen(false);
  };

  // Get dates that have revision sessions for calendar highlighting
  const revisionDates = revisionSessions
    .filter(r => !r.completed)
    .map(r => new Date(r.revisionDate).toDateString());

  const tileClassName = ({ date, view }) => {
    if (view === 'month' && revisionDates.includes(date.toDateString())) {
      return 'bg-indigo-100 text-indigo-700 font-bold rounded-full';
    }
    return null;
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Side: List */}
        <div className="flex-1 space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Revision Schedule</h1>
              <p className="text-gray-500">Review your completed topics to ensure long-term retention.</p>
            </div>
            <button
              onClick={handleAdd}
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg hover:bg-indigo-700 transition shadow-sm"
            >
              <Plus size={18} />
              Add Revision
            </button>
          </div>
          
          <button
            onClick={handleAdd}
            className="sm:hidden w-full flex justify-center items-center gap-2 px-4 py-3 bg-indigo-600 text-white text-sm font-bold rounded-lg hover:bg-indigo-700 transition shadow-sm"
          >
            <Plus size={18} />
            Add Revision
          </button>
          
          <RevisionList 
            sessions={revisionSessions} 
            onComplete={handleComplete}
            onReschedule={handleReschedule}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>

        {/* Right Side: Calendar */}
        <div className="w-full md:w-80 space-y-6">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Revision Calendar</h3>
            <div className="custom-calendar">
              <Calendar 
                onChange={setSelectedDate} 
                value={selectedDate}
                tileClassName={tileClassName}
                className="border-none w-full"
              />
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
              <div className="w-3 h-3 bg-indigo-100 rounded-full"></div>
              <span>Days with scheduled revisions</span>
            </div>
          </div>

          <div className="bg-indigo-600 p-6 rounded-xl text-white shadow-lg">
            <h4 className="font-bold mb-2">Pro Tip: Spaced Repetition</h4>
            <p className="text-sm opacity-90 leading-relaxed">
              Reviewing topics 3 days after completion helps move information from short-term to long-term memory.
            </p>
          </div>
        </div>
      </div>

      <RevisionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveModal}
        initialData={editingRevision}
      />
    </div>
  );
}
