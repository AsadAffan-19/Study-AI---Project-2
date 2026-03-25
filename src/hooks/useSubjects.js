/**
 * @file useSubjects.js
 * @description Hook for managing subjects and topics.
 */

import { useStudy } from '../context/StudyContext';
import { generateId, scheduleRevision } from '../utils/helpers';

export const useSubjects = () => {
  const { subjects, setSubjects, topics, setTopics, setRevisionSessions } = useStudy();

  const addSubject = (subjectData) => {
    const newSubject = {
      id: generateId(),
      ...subjectData
    };
    setSubjects(prev => [...prev, newSubject]);
    return newSubject;
  };

  const deleteSubject = (id) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
    setTopics(prev => prev.filter(t => t.subjectId !== id));
  };

  const addTopic = (topicData) => {
    const newTopic = {
      id: generateId(),
      status: 'Not Started',
      notes: '',
      ...topicData
    };
    setTopics(prev => [...prev, newTopic]);
    return newTopic;
  };

  const updateTopicStatus = (topicId, newStatus) => {
    setTopics(prev => prev.map(t => {
      if (t.id === topicId) {
        // If completed, schedule revision
        if (newStatus === 'Completed' && t.status !== 'Completed') {
          const subject = subjects.find(s => s.id === t.subjectId);
          const newRevision = {
            id: generateId(),
            topicId: t.id,
            topicName: t.name,
            subjectName: subject ? subject.name : 'Unknown',
            revisionDate: scheduleRevision(3),
            completed: false
          };
          setRevisionSessions(revs => [...revs, newRevision]);
        }
        return { ...t, status: newStatus };
      }
      return t;
    }));
  };

  return { subjects, topics, addSubject, deleteSubject, addTopic, updateTopicStatus };
};
