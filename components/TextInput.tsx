import React from 'react';
import { TextState, VoiceName } from '../types';
import { Settings2, AlignLeft, FileText } from 'lucide-react';

interface TextInputProps {
  state: TextState;
  onChange: (key: keyof TextState, value: string) => void;
  voice: VoiceName;
  onVoiceChange: (voice: VoiceName) => void;
  disabled: boolean;
}

const TextInput: React.FC<TextInputProps> = ({ state, onChange, voice, onVoiceChange, disabled }) => {
  return (
    <div className="space-y-6">
      {/* Voice Selection */}
      <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
        <div className="flex items-center space-x-2 mb-3 text-indigo-400">
          <Settings2 className="w-5 h-5" />
          <h2 className="font-semibold text-sm uppercase tracking-wide">Voice Settings</h2>
        </div>
        
        <div className="flex gap-4 flex-wrap">
           {Object.values(VoiceName).map((v) => (
             <button
               key={v}
               onClick={() => onVoiceChange(v)}
               disabled={disabled}
               className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                 voice === v
                   ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50'
                   : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
               }`}
             >
               {v}
             </button>
           ))}
        </div>
      </div>

      {/* Style Instructions */}
      <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
        <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2 text-indigo-400">
                <AlignLeft className="w-5 h-5" />
                <h2 className="font-semibold text-sm uppercase tracking-wide">Style Instruction</h2>
            </div>
            <span className="text-xs text-slate-500">How should the lecturer read?</span>
        </div>
        <textarea
          value={state.styleInstruction}
          onChange={(e) => onChange('styleInstruction', e.target.value)}
          disabled={disabled}
          className="w-full h-32 bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none leading-relaxed"
          placeholder="Enter instructions for the AI lecturer..."
        />
      </div>

      {/* Main Content */}
      <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex-grow flex flex-col">
        <div className="flex items-center justify-between mb-3">
             <div className="flex items-center space-x-2 text-indigo-400">
                <FileText className="w-5 h-5" />
                <h2 className="font-semibold text-sm uppercase tracking-wide">Course Material</h2>
            </div>
            <span className="text-xs text-slate-500">Paste text to be read</span>
        </div>
        <textarea
          value={state.content}
          onChange={(e) => onChange('content', e.target.value)}
          disabled={disabled}
          className="w-full min-h-[300px] bg-slate-900 border border-slate-700 rounded-lg p-4 text-slate-100 placeholder-slate-600 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-y"
          placeholder="Paste your doctoral-level course material here..."
        />
      </div>
    </div>
  );
};

export default TextInput;