import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import TextInput from './components/TextInput';
import AudioPlayer from './components/AudioPlayer';
import { generateLectureAudio } from './services/geminiService';
import { base64ToUint8Array, createWavUrl } from './utils/audioUtils';
import { AudioState, TextState, VoiceName } from './types';
import { Wand2 } from 'lucide-react';

const INITIAL_STYLE = `Read this doctoral-level course material as an engaging academic lecturer explaining complex physiological and molecular concepts to PhD students. 

Use a clear, measured pace with natural pauses between concepts. Emphasize technical terms appropriately and maintain an instructional tone that balances professionalism with accessibility. 

When encountering acronyms (like Rubisco, RCA, SBPase, TPT), pronounce them as individual letters or their full forms naturally. Add slight vocal emphasis when introducing new concepts or mechanisms.`;

const App: React.FC = () => {
  const [textState, setTextState] = useState<TextState>({
    content: '',
    styleInstruction: INITIAL_STYLE,
  });

  const [voice, setVoice] = useState<VoiceName>(VoiceName.Fenrir);

  const [audioState, setAudioState] = useState<AudioState>({
    isPlaying: false,
    isLoading: false,
    audioUrl: null,
    error: null,
  });

  const handleTextChange = (key: keyof TextState, value: string) => {
    setTextState((prev) => ({ ...prev, [key]: value }));
  };

  const handleGenerate = useCallback(async () => {
    if (!textState.content.trim()) {
      setAudioState(prev => ({ ...prev, error: "Please enter some course material content." }));
      return;
    }

    setAudioState({
      isPlaying: false,
      isLoading: true,
      audioUrl: null,
      error: null,
    });

    try {
      const base64Audio = await generateLectureAudio(
        textState.content,
        textState.styleInstruction,
        voice
      );

      const pcmData = base64ToUint8Array(base64Audio);
      // Create a playable WAV file from the raw PCM data (24kHz Mono)
      const wavUrl = createWavUrl(pcmData, 24000);

      setAudioState({
        isPlaying: false,
        isLoading: false,
        audioUrl: wavUrl,
        error: null,
      });

    } catch (error: any) {
      console.error(error);
      setAudioState({
        isPlaying: false,
        isLoading: false,
        audioUrl: null,
        error: error.message || "Failed to generate audio. Please try again.",
      });
    }
  }, [textState, voice]);

  return (
    <div className="min-h-screen bg-slate-900 pb-20">
      <Header />

      <main className="max-w-6xl mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column: Input */}
          <section className="flex flex-col space-y-6">
            <TextInput
              state={textState}
              onChange={handleTextChange}
              voice={voice}
              onVoiceChange={setVoice}
              disabled={audioState.isLoading}
            />
            
            <button
              onClick={handleGenerate}
              disabled={audioState.isLoading || !textState.content.trim()}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-semibold rounded-xl shadow-lg shadow-indigo-900/50 flex items-center justify-center space-x-2 transition-all transform active:scale-99"
            >
              <Wand2 className="w-5 h-5" />
              <span>{audioState.isLoading ? 'Generating Lecture...' : 'Generate Audio Lecture'}</span>
            </button>
          </section>

          {/* Right Column: Output & Visualization */}
          <section className="lg:sticky lg:top-24 space-y-6 h-fit">
            <div className="prose prose-invert max-w-none">
                <h3 className="text-xl font-bold text-slate-200">Lecture Hall</h3>
                <p className="text-slate-400">Generated audio will appear here ready for playback or download.</p>
            </div>
            
            <AudioPlayer audioState={audioState} />

            {/* Hint / Instructions */}
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 text-sm text-slate-400">
               <h4 className="text-indigo-400 font-semibold mb-2">Tips for best results:</h4>
               <ul className="list-disc list-inside space-y-1 ml-1">
                   <li>Paste the full doctoral text in the content box.</li>
                   <li>The default style instruction is tuned for academic pacing.</li>
                   <li>Choose <strong>Fenrir</strong> for a deeper, authoritative tone.</li>
                   <li>Choose <strong>Puck</strong> or <strong>Kore</strong> for a clearer, lighter tone.</li>
               </ul>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};

export default App;