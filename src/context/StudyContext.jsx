/**
 * @file StudyContext.jsx
 * @description Global state management for subjects, topics, tasks, and revision sessions.
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

const StudyContext = createContext();

// Sample Initial Data
const initialSubjects = [
  { id: '1', name: 'Mathematics', description: 'Calculus and Linear Algebra', color: '#4F46E5' },
  { id: '2', name: 'Computer Science', description: 'Data Structures and Algorithms', color: '#10B981' }
];

const initialTopics = [
  { id: '101', subjectId: '1', name: 'Derivatives', difficulty: 'Medium', status: 'Completed', notes: 'Focus on chain rule.' },
  { id: '102', subjectId: '1', name: 'Integrals', difficulty: 'Hard', status: 'In Progress', notes: '' },
  { id: '201', subjectId: '2', name: 'Linked Lists', difficulty: 'Easy', status: 'Completed', notes: 'Understand pointers.' },
  { id: '202', subjectId: '2', name: 'Binary Trees', difficulty: 'Hard', status: 'Not Started', notes: '' }
];

const initialTasks = [
  { id: 't1', title: 'Finish Calculus Homework', subject: 'Mathematics', topic: 'Derivatives', deadline: new Date(Date.now() + 86400000 * 2).toISOString(), priority: 'High', status: 'Pending' },
  { id: 't2', title: 'Implement Stack in JS', subject: 'Computer Science', topic: 'Linked Lists', deadline: new Date(Date.now() - 86400000).toISOString(), priority: 'Medium', status: 'Pending' },
  { id: 't3', title: 'Read about Binary Search', subject: 'Computer Science', topic: 'Binary Trees', deadline: new Date(Date.now() + 86400000 * 5).toISOString(), priority: 'Low', status: 'Completed' }
];

const initialRevisions = [
  { id: 'r1', topicId: '101', topicName: 'Derivatives', subjectName: 'Mathematics', revisionDate: new Date(Date.now() + 86400000 * 3).toISOString(), completed: false },
  { id: 'r2', topicId: '201', topicName: 'Linked Lists', subjectName: 'Computer Science', revisionDate: new Date().toISOString(), completed: false }
];

export const StudyProvider = ({ children }) => {
  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem('study_subjects');
    return saved ? JSON.parse(saved) : initialSubjects;
  });

  const [topics, setTopics] = useState(() => {
    const saved = localStorage.getItem('study_topics');
    return saved ? JSON.parse(saved) : initialTopics;
  });

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('study_tasks');
    return saved ? JSON.parse(saved) : initialTasks;
  });

  const [revisionSessions, setRevisionSessions] = useState(() => {
    const saved = localStorage.getItem('study_revisions');
    return saved ? JSON.parse(saved) : initialRevisions;
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('study_subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('study_topics', JSON.stringify(topics));
  }, [topics]);

  useEffect(() => {
    localStorage.setItem('study_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('study_revisions', JSON.stringify(revisionSessions));
  }, [revisionSessions]);

  return (
    <StudyContext.Provider value={{
      subjects, setSubjects,
      topics, setTopics,
      tasks, setTasks,
      revisionSessions, setRevisionSessions
    }}>
      {children}
    </StudyContext.Provider>
  );
};

export const useStudy = () => {
  const context = useContext(StudyContext);
  if (!context) throw new Error('useStudy must be used within a StudyProvider');
  return context;
};
