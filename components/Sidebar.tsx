
import React from 'react';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: View.CHAT, icon: 'fa-comments', label: 'Chat Assistant' },
    { id: View.DEBUG, icon: 'fa-bug', label: 'Debug Lab' },
    { id: View.ACADEMY, icon: 'fa-graduation-cap', label: 'Dev Academy' },
    { id: View.FORGE, icon: 'fa-lightbulb', label: 'Idea Forge' },
  ];

  return (
    <aside className="w-20 md:w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 transition-all duration-300">
      <div className="p-6 mb-4 flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <i className="fas fa-code text-white text-xl"></i>
        </div>
        <span className="hidden md:block font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          DevMind AI
        </span>
      </div>

      <nav className="flex-1 px-3 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              currentView === item.id
                ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <i className={`fas ${item.icon} text-lg w-6 transition-transform group-hover:scale-110`}></i>
            <span className="hidden md:block font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="hidden md:flex items-center space-x-3 p-3 rounded-lg bg-slate-800/50">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
            <i className="fas fa-user text-slate-400 text-sm"></i>
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-semibold text-slate-200 truncate">Pro Developer</p>
            <p className="text-[10px] text-slate-500 truncate">DevMind Premium</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
