import React from 'react';
import { Mic2, GraduationCap } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 p-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-100">Lecturer AI</h1>
            <p className="text-xs text-slate-400">Doctoral-Level Audio Generator</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-slate-500 text-sm">
          <Mic2 className="w-4 h-4" />
          <span>Gemini 2.5 TTS</span>
        </div>
      </div>
    </header>
  );
};

export default Header;