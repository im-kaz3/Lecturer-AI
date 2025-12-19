import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, Download, Volume2, AlertCircle, Loader2 } from 'lucide-react';
import { AudioState } from '../types';

interface AudioPlayerProps {
  audioState: AudioState;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ audioState }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (audioState.audioUrl && audioRef.current) {
      audioRef.current.src = audioState.audioUrl;
      // Reset state for new audio
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
    }
  }, [audioState.audioUrl]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (audioState.error) {
    return (
      <div className="bg-red-900/20 border border-red-800 rounded-xl p-6 text-center text-red-400">
        <AlertCircle className="w-8 h-8 mx-auto mb-2" />
        <p>{audioState.error}</p>
      </div>
    );
  }

  if (audioState.isLoading) {
    return (
      <div className="bg-slate-800 rounded-xl p-12 text-center border border-slate-700">
        <Loader2 className="w-10 h-10 mx-auto mb-4 text-indigo-500 animate-spin" />
        <h3 className="text-lg font-medium text-slate-200">Generating Lecture...</h3>
        <p className="text-slate-400 mt-2 text-sm">Translating text to doctoral-grade audio.</p>
      </div>
    );
  }

  if (!audioState.audioUrl) {
    return (
      <div className="bg-slate-800/50 rounded-xl p-12 text-center border border-slate-700 border-dashed">
        <Volume2 className="w-12 h-12 mx-auto mb-4 text-slate-600" />
        <h3 className="text-lg font-medium text-slate-400">No Audio Generated Yet</h3>
        <p className="text-slate-500 mt-2 text-sm">Enter text and click generate to begin.</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-xl">
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <div className="flex flex-col space-y-4">
        {/* Progress Bar */}
        <div className="w-full bg-slate-700 rounded-full h-2 relative cursor-pointer group">
           <div 
             className="bg-indigo-500 h-2 rounded-full relative" 
             style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
           >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm" />
           </div>
           <input 
             type="range" 
             min="0" 
             max={duration || 100} 
             value={currentTime} 
             onChange={(e) => {
               const val = Number(e.target.value);
               if(audioRef.current) audioRef.current.currentTime = val;
               setCurrentTime(val);
             }}
             className="absolute inset-0 w-full opacity-0 cursor-pointer"
           />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-mono w-12">{formatTime(currentTime)}</span>
            
            <button
                onClick={togglePlay}
                className="w-14 h-14 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full flex items-center justify-center transition-all shadow-lg shadow-indigo-900/50 active:scale-95"
            >
                {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
            </button>

            <span className="text-xs text-slate-400 font-mono w-12 text-right">{formatTime(duration)}</span>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-700 flex justify-center">
             <a
                href={audioState.audioUrl}
                download="lecture.wav"
                className="flex items-center space-x-2 text-sm text-slate-400 hover:text-indigo-400 transition-colors"
             >
                <Download className="w-4 h-4" />
                <span>Download WAV</span>
             </a>
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;