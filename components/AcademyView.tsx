
import React, { useState } from 'react';
import { gemini } from '../services/geminiService';
import { Lesson } from '../types';

const AcademyView: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const startSession = async () => {
    if (!topic.trim()) return;
    setIsLoading(true);
    setLesson(null);
    try {
      const data = await gemini.generateStudyPath(topic);
      setLesson(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const topics = [
    { name: 'React Hooks', icon: 'fa-atom', color: 'text-blue-400' },
    { name: 'Rust Memory Safety', icon: 'fa-shield-halved', color: 'text-orange-400' },
    { name: 'System Design', icon: 'fa-diagram-project', color: 'text-purple-400' },
    { name: 'Data Structures', icon: 'fa-network-wired', color: 'text-emerald-400' },
  ];

  return (
    <div className="max-w-4xl mx-auto pb-12">
      {!lesson && !isLoading && (
        <div className="text-center space-y-12 py-12">
          <div className="space-y-4">
            <h2 className="text-4xl font-extrabold tracking-tight">What do you want to master today?</h2>
            <p className="text-slate-400 text-lg">Enter any technology or concept to generate a custom-tailored study session.</p>
          </div>

          <div className="max-w-xl mx-auto flex items-center bg-slate-900 border border-slate-700 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Kubernetes, WebGL, Docker internals..."
              className="flex-1 bg-transparent border-none focus:ring-0 text-slate-100 px-4 py-2"
            />
            <button
              onClick={startSession}
              disabled={!topic.trim()}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 px-6 py-2 rounded-xl font-bold transition-colors"
            >
              Start Learning
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
            {topics.map((t, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setTopic(t.name);
                  // We don't trigger immediately to allow user to edit
                }}
                className="p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-indigo-500/50 transition-all group"
              >
                <i className={`fas ${t.icon} ${t.color} text-3xl mb-4 group-hover:scale-110 transition-transform`}></i>
                <p className="text-sm font-semibold">{t.name}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {isLoading && (
        <div className="flex flex-col items-center justify-center py-32 space-y-8 text-center">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <i className="fas fa-graduation-cap text-indigo-500 text-2xl"></i>
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold animate-pulse">Curating Your Session...</h3>
            <p className="text-slate-500">Scanning documentation and building learning modules.</p>
          </div>
        </div>
      )}

      {lesson && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <header className="flex justify-between items-start">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-500">Module Complete</span>
              <h2 className="text-4xl font-black text-white">{lesson.title}</h2>
            </div>
            <button 
              onClick={() => setLesson(null)}
              className="text-slate-500 hover:text-white transition-colors"
            >
              <i className="fas fa-arrow-left mr-2"></i> Pick another topic
            </button>
          </header>

          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 backdrop-blur-sm space-y-8">
            <section className="prose prose-invert prose-indigo max-w-none">
              <div className="whitespace-pre-wrap leading-relaxed text-slate-300">
                {lesson.content}
              </div>
            </section>

            {lesson.codeExample && (
              <section className="space-y-4">
                <h3 className="text-lg font-bold flex items-center">
                  <i className="fas fa-code mr-2 text-indigo-400"></i> Code Lab
                </h3>
                <pre className="bg-slate-950 p-6 rounded-2xl border border-slate-800 code-font text-sm overflow-x-auto">
                  <code className="text-emerald-400">{lesson.codeExample}</code>
                </pre>
              </section>
            )}

            <section className="space-y-4">
              <h3 className="text-lg font-bold flex items-center">
                <i className="fas fa-tasks mr-2 text-indigo-400"></i> Practice Challenges
              </h3>
              <div className="grid gap-3">
                {lesson.exercises.map((ex, i) => (
                  <div key={i} className="flex items-start space-x-4 bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                    <span className="w-6 h-6 rounded-full bg-indigo-600/20 text-indigo-400 flex items-center justify-center text-xs font-bold shrink-0">
                      {i + 1}
                    </span>
                    <p className="text-slate-200 text-sm leading-relaxed">{ex}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
          
          <div className="flex justify-center pt-8">
            <button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-10 py-4 rounded-2xl shadow-xl shadow-emerald-600/20 transition-all flex items-center">
              <i className="fas fa-check-circle mr-2"></i> Mark Lesson as Complete
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AcademyView;
