
import React, { useState } from 'react';
import { gemini } from '../services/geminiService';

const DebugView: React.FC = () => {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [result, setResult] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!code.trim()) return;
    setIsAnalyzing(true);
    setResult('');
    try {
      const analysis = await gemini.analyzeCode(code, language);
      setResult(analysis || 'No issues found! Great job.');
    } catch (err) {
      setResult('Error analyzing code. Please check your connection.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      <div className="grid md:grid-cols-2 gap-6 h-[calc(100vh-200px)]">
        {/* Editor Side */}
        <div className="flex flex-col space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-indigo-400">Input Code</h2>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="javascript">JavaScript</option>
              <option value="typescript">TypeScript</option>
              <option value="python">Python</option>
              <option value="react">React (JSX/TSX)</option>
              <option value="cpp">C++</option>
              <option value="java">Java</option>
              <option value="rust">Rust</option>
            </select>
          </div>
          <div className="flex-1 relative group">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="// Paste your problematic code here..."
              className="w-full h-full bg-slate-900 border border-slate-800 rounded-xl p-6 code-font text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none placeholder-slate-700"
            />
          </div>
          <button
            onClick={handleAnalyze}
            disabled={!code.trim() || isAnalyzing}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 font-bold text-white shadow-lg hover:shadow-indigo-500/20 disabled:opacity-50 transition-all active:scale-95"
          >
            {isAnalyzing ? (
              <><i className="fas fa-spinner fa-spin mr-2"></i> Analyzing Performance & Bugs...</>
            ) : (
              <><i className="fas fa-microchip mr-2"></i> Run Deep Analysis</>
            )}
          </button>
        </div>

        {/* Results Side */}
        <div className="flex flex-col space-y-4">
          <h2 className="text-xl font-semibold text-emerald-400">Diagnostics</h2>
          <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl p-6 overflow-y-auto overflow-x-hidden relative">
            {!result && !isAnalyzing && (
              <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-4">
                <i className="fas fa-stethoscope text-5xl"></i>
                <p className="text-center italic">Waiting for code input to diagnose...</p>
              </div>
            )}
            {isAnalyzing && (
              <div className="h-full flex flex-col items-center justify-center space-y-6">
                <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
                <p className="text-indigo-400 font-medium animate-pulse">Checking syntax trees and logical flow...</p>
              </div>
            )}
            {result && (
              <div className="prose prose-invert prose-emerald max-w-none whitespace-pre-wrap leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-500">
                {result}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DebugView;
