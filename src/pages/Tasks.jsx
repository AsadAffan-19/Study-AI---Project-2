/**
 * @file Tasks.jsx
 * @description Page for managing study tasks with filtering and sorting.
 */

import React, { useState, useMemo } from 'react';
import { useTasks } from '../hooks/useTasks';
import { useStudy } from '../context/StudyContext';
import { useDebounce } from '../hooks/useDebounce';
import TaskCard from '../components/TaskCard';
import SearchBar from '../components/SearchBar';
import { Plus, X, Filter, SortAsc } from 'lucide-react';
import { toast } from 'react-toastify';
import { isOverdue } from '../utils/helpers';

export default function Tasks() {
  const { tasks, addTask, deleteTask, completeTask } = useTasks();
  const { subjects } = useStudy();
  
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300);
  
  const [filterSubject, setFilterSubject] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [sortBy, setSortBy] = useState('deadline');

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    topic: '',
    deadline: '',
    priority: 'Medium'
  });

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(debouncedSearch.toLowerCase()) || 
                           task.topic.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchesSubject = filterSubject === 'All' || task.subject === filterSubject;
      const matchesPriority = filterPriority === 'All' || task.priority === filterPriority;
      
      let matchesTab = true;
      if (activeTab === 'Pending') matchesTab = task.status === 'Pending';
      if (activeTab === 'Completed') matchesTab = task.status === 'Completed';
      if (activeTab === 'Overdue') matchesTab = task.status === 'Pending' && isOverdue(task.deadline);
      if (activeTab === 'Revision') matchesTab = task.status === 'Revision';

      return matchesSearch && matchesSubject && matchesPriority && matchesTab;
    }).sort((a, b) => {
      if (sortBy === 'deadline') return new Date(a.deadline) - new Date(b.deadline);
      if (sortBy === 'priority') {
        const pMap = { High: 3, Medium: 2, Low: 1 };
        return pMap[b.priority] - pMap[a.priority];
      }
      return 0;
    });
  }, [tasks, debouncedSearch, filterSubject, filterPriority, activeTab, sortBy]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.subject || !formData.deadline) {
      toast.error('Please fill in all required fields');
      return;
    }
    addTask(formData);
    toast.success('Task added!');
    setFormData({ title: '', subject: '', topic: '', deadline: '', priority: 'Medium' });
    setShowForm(false);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Task Manager</h1>
          <p className="text-gray-500">Stay on top of your study schedule.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-indigo-700 transition-all shadow-md active:scale-95"
        >
          {showForm ? <X size={20} /> : <Plus size={20} />}
          {showForm ? 'Cancel' : 'New Task'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-indigo-100 animate-in zoom-in duration-300">
          <form onSubmit={handleAddTask} className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-1">Task Title *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="What do you need to do?"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Subject *</label>
              <select
                required
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white"
              >
                <option value="">Select Subject</option>
                {subjects.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Topic</label>
              <input
                type="text"
                value={formData.topic}
                onChange={(e) => setFormData({...formData, topic: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="Specific topic..."
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Deadline *</label>
              <input
                type="date"
                required
                value={formData.deadline}
                onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Priority</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({...formData, priority: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div className="md:col-span-2 pt-2">
              <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 shadow-sm">
                Add Task
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters & Tabs */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <SearchBar value={search} onChange={setSearch} placeholder="Search tasks or topics..." />
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
              <Filter size={16} className="text-gray-400" />
              <select 
                value={filterSubject} 
                onChange={(e) => setFilterSubject(e.target.value)}
                className="bg-transparent text-sm border-none focus:ring-0 p-0"
              >
                <option value="All">All Subjects</option>
                {subjects.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
              <SortAsc size={16} className="text-gray-400" />
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-sm border-none focus:ring-0 p-0"
              >
                <option value="deadline">Sort by Date</option>
                <option value="priority">Sort by Priority</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex border-b border-gray-100 overflow-x-auto">
          {['All', 'Pending', 'Completed', 'Overdue', 'Revision'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm font-bold transition-all border-b-2 whitespace-nowrap ${
                activeTab === tab ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={completeTask}
              onDelete={(id) => {
                if(window.confirm('Delete this task?')) {
                  deleteTask(id);
                  toast.warn('Task removed');
                }
              }}
            />
          ))
        ) : (
          <div className="md:col-span-2 xl:col-span-3 text-center py-20 bg-white rounded-xl border border-dashed border-gray-200">
            <p className="text-gray-400">No tasks found matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
