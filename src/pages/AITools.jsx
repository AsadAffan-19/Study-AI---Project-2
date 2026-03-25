/**
 * @file AITools.jsx
 * @description AI-powered study tools using Gemini API.
 */

import React, { useState } from 'react';
import { generateSummary, generateQuestions, generateFlashcards } from '../services/aiService';
import { Sparkles, Loader2, Copy, History, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import Markdown from 'react-markdown';

export default function AITools() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('ai_history');
    return saved ? JSON.parse(saved) : [];
  });

  const handleGenerate = async (type) => {
    if (!topic.trim()) {
      toast.error('Please enter a topic name');
      return;
    }

    setLoading(true);
    setResult(null);
    
    try {
      let responseText = '';
      if (type === 'summary') responseText = await generateSummary(topic);
      if (type === 'questions') responseText = await generateQuestions(topic);
      if (type === 'flashcards') responseText = await generateFlashcards(topic);

      const newResult = {
        id: Date.now(),
        topic,
        type,
        content: responseText,
        timestamp: new Date().toISOString()
      };

      setResult(newResult);
      
      // Update history (keep last 3)
      const updatedHistory = [newResult, ...history].slice(0, 3);
      setHistory(updatedHistory);
      localStorage.setItem('ai_history', JSON.stringify(updatedHistory));
      
      toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} generated!`);
    } catch (error) {
      toast.error(error.message || 'AI generation failed');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.info('Copied to clipboard!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center justify-center gap-2">
          <Sparkles className="text-indigo-600" /> AI Study Assistant
        </h1>
        <p className="text-gray-500">Enter a topic and let AI help you study smarter.</p>
      </div>

      {/* Input Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">What are you studying?</label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-4 py-3 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            placeholder="e.g. Photosynthesis, World War II, React Hooks..."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            disabled={loading}
            onClick={() => handleGenerate('summary')}
            className="flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-md active:scale-95"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Generate Summary'}
          </button>
          <button
            disabled={loading}
            onClick={() => handleGenerate('questions')}
            className="flex items-center justify-center gap-2 bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 disabled:opacity-50 transition-all shadow-md active:scale-95"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Generate Questions'}
          </button>
          <button
            disabled={loading}
            onClick={() => handleGenerate('flashcards')}
            className="flex items-center justify-center gap-2 bg-amber-600 text-white py-3 rounded-xl font-bold hover:bg-amber-700 disabled:opacity-50 transition-all shadow-md active:scale-95"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Generate Flashcards'}
          </button>
        </div>
      </div>

      {/* Result Section */}
      {result && (
        <div className="bg-white rounded-2xl shadow-lg border border-indigo-100 overflow-hidden animate-in slide-in-from-bottom-8 duration-500">
          <div className="bg-indigo-50 px-6 py-4 flex items-center justify-between border-b border-indigo-100">
            <h3 className="font-bold text-indigo-900 flex items-center gap-2">
              <Sparkles size={18} /> {result.topic} - {result.type.toUpperCase()}
            </h3>
            <button 
              onClick={() => copyToClipboard(result.content)}
              className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-colors"
            >
              <Copy size={18} />
            </button>
          </div>
          <div className="p-8 prose prose-indigo max-w-none">
            <Markdown>{result.content}</Markdown>
          </div>
        </div>
      )}

      {/* History Section */}
      {history.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <History size={16} /> Recent Results
          </h3>
          <div className="grid gap-4">
            {history.map(item => (
              <button
                key={item.id}
                onClick={() => setResult(item)}
                className="w-full text-left bg-white p-4 rounded-xl border border-gray-100 hover:border-indigo-300 transition-all flex items-center justify-between group"
              >
                <div>
                  <p className="font-bold text-gray-900">{item.topic}</p>
                  <p className="text-xs text-gray-500 uppercase">{item.type}</p>
                </div>
                <Sparkles className="text-gray-300 group-hover:text-indigo-400 transition-colors" size={20} />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Error Info */}
      <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 flex gap-3">
        <AlertCircle className="text-amber-600 shrink-0" size={20} />
        <p className="text-xs text-amber-800">
          AI results are generated based on general knowledge. Always verify critical information from your textbooks.
        </p>
      </div>
    </div>
  );
}
