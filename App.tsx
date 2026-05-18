
import React, { useState, useEffect, useRef } from 'react';
import { View, Message, Lesson, Idea } from './types';
import { gemini } from './services/geminiService';
import Sidebar from './components/Sidebar';
import ChatView from './components/ChatView';
import DebugView from './components/DebugView';
import AcademyView from './components/AcademyView';
import ForgeView from './components/ForgeView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.CHAT);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hello! I'm DevMind AI. How can I help you code today?", timestamp: new Date() }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = { role: 'user', content: text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }));
      const response = await gemini.getChatResponse(text, history);
      
      const aiMsg: Message = { 
        role: 'model', 
        content: response || "I'm sorry, I couldn't generate a response.", 
        timestamp: new Date() 
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { 
        role: 'model', 
        content: "Oops! Something went wrong with the connection. Please try again.", 
        timestamp: new Date() 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const renderView = () => {
    switch (currentView) {
      case View.CHAT:
        return <ChatView messages={messages} onSend={handleSendMessage} isLoading={isLoading} />;
      case View.DEBUG:
        return <DebugView />;
      case View.ACADEMY:
        return <AcademyView />;
      case View.FORGE:
        return <ForgeView />;
      default:
        return <ChatView messages={messages} onSend={handleSendMessage} isLoading={isLoading} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <header className="h-16 border-b border-slate-800 flex items-center px-6 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <i className={`fas ${
                currentView === View.CHAT ? 'fa-comments' : 
                currentView === View.DEBUG ? 'fa-bug' : 
                currentView === View.ACADEMY ? 'fa-graduation-cap' : 'fa-lightbulb'
              } text-white`}></i>
            </div>
            <h1 className="font-bold text-lg tracking-tight">
              {currentView === View.CHAT && 'AI Coding Companion'}
              {currentView === View.DEBUG && 'Debug Laboratory'}
              {currentView === View.ACADEMY && 'Dev Academy'}
              {currentView === View.FORGE && 'Innovation Forge'}
            </h1>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
