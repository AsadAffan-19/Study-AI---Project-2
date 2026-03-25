/**
 * @file useProgress.js
 * @description Hook for calculating study progress statistics.
 */

import { useStudy } from '../context/StudyContext';

export const useProgress = () => {
  const { subjects, topics, tasks } = useStudy();

  const getCompletionPercentage = () => {
    if (tasks.length === 0) return 0;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    return Math.round((completed / tasks.length) * 100);
  };

  const getSubjectProgress = () => {
    return subjects.map(subject => {
      const subjectTopics = topics.filter(t => t.subjectId === subject.id);
      if (subjectTopics.length === 0) return { name: subject.name, percentage: 0 };
      
      const completedTopics = subjectTopics.filter(t => t.status === 'Completed').length;
      const percentage = Math.round((completedTopics / subjectTopics.length) * 100);
      
      return { name: subject.name, percentage };
    });
  };

  const getWeeklyData = () => {
    // Mock data for the last 7 days
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map(day => ({
      day,
      completed: Math.floor(Math.random() * 5) // Random for demo
    }));
  };

  return { getCompletionPercentage, getSubjectProgress, getWeeklyData };
};
