
import React, { useState } from 'react';
import { gemini } from '../services/geminiService';
import { Idea } from '../types';

const ForgeView: React.FC = () => {
  const [skills, setSkills] = useState('');
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [isForging, setIsForging] = useState(false);

  const forgeIdeas = async () => {
    if (!skills.trim()) return;
    setIsForging(true);
    setIdeas([]);
    try {
      const result = await gemini.generateProjectIdeas(skills);
      setIdeas(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsForging(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20">
      <div className="text-center space-y-6">
        <h2 className="text-4xl font-black tracking-tight">The Innovation Forge</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Unstuck your creativity. Tell us your current stack or what you're interested in, and we'll blueprint 3 unique, challenging project ideas for you.
        </p>
      </div>

      <div className="max-w-2xl mx-auto space-y-4">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block ml-2">Current Stack & Interests</label>
        <div className="flex space-x-2">
          <input
            type="text"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="e.g. Next.js, FastAPI, WebAssembly, AI, Blockchain..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-2xl px-6 py-4 text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-xl"
          />
          <button
            onClick={forgeIdeas}
            disabled={!skills.trim() || isForging}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-4 rounded-2xl font-bold text-white shadow-xl hover:shadow-purple-500/30 transition-all active:scale-95 disabled:opacity-50"
          >
            {isForging ? <i className="fas fa-hammer fa-spin"></i> : 'Forge'}
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 pt-12">
        {isForging ? (
          [1, 2, 3].map(n => (
            <div key={n} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 h-80 animate-pulse flex flex-col space-y-4">
              <div className="w-2/3 h-6 bg-slate-800 rounded"></div>
              <div className="w-full h-24 bg-slate-800 rounded"></div>
              <div className="flex space-x-2">
                <div className="w-12 h-6 bg-slate-800 rounded"></div>
                <div className="w-12 h-6 bg-slate-800 rounded"></div>
              </div>
            </div>
          ))
        ) : (
          ideas.map((idea, idx) => (
            <div 
              key={idx} 
              className="group bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/5 flex flex-col h-full animate-in zoom-in-95 duration-500"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  idea.complexity === 'Beginner' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' :
                  idea.complexity === 'Intermediate' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                  'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                }`}>
                  {idea.complexity}
                </div>
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <i className="fas fa-rocket"></i>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors">{idea.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-1">{idea.description}</p>
              
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {idea.stack.map((tech, i) => (
                    <span key={i} className="text-[10px] font-medium bg-slate-800 text-slate-300 px-2 py-1 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
                <button className="w-full py-3 rounded-xl border border-slate-700 text-slate-400 font-bold text-xs hover:bg-slate-800 hover:text-white transition-all">
                  Generate Roadmap <i className="fas fa-chevron-right ml-1"></i>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {!isForging && ideas.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-slate-600 opacity-50">
          <i className="fas fa-hat-wizard text-6xl mb-4"></i>
          <p className="italic">The forge is cool. Input your skills to light the furnace.</p>
        </div>
      )}
    </div>
  );
};

export default ForgeView;
