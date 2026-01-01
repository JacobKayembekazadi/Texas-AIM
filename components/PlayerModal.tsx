
import React, { useState, useEffect, useRef } from 'react';
// Added BookOpen to the lucide-react import list
import { LogOut, Pause, Play, SkipBack, SkipForward, Settings, Sparkles, Loader2, Volume2, Maximize2, Headphones, BookOpen } from 'lucide-react';
import { Book, PlayerState } from '../types';
import { getSimulatedChapter, getBookSummary, generateAudio, decodeAudioData } from '../services/geminiService';

interface PlayerModalProps {
  book: Book;
  onClose: () => void;
}

const PlayerModal: React.FC<PlayerModalProps> = ({ book, onClose }) => {
  const [content, setContent] = useState<string>('');
  const [summary, setSummary] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [playerState, setPlayerState] = useState<PlayerState>(PlayerState.IDLE);
  const [activeTab, setActiveTab] = useState<'reader' | 'summary'>('reader');
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const [chapterText, bookSum] = await Promise.all([
        getSimulatedChapter(book.title),
        getBookSummary(book.title, book.author)
      ]);
      setContent(chapterText);
      setSummary(bookSum);
      setLoading(false);
    };
    loadData();
    
    return () => {
      if (sourceNodeRef.current) sourceNodeRef.current.stop();
      if (audioContextRef.current) audioContextRef.current.close();
    };
  }, [book]);

  const handlePlayAudio = async () => {
    if (playerState === PlayerState.PLAYING) {
      if (sourceNodeRef.current) sourceNodeRef.current.stop();
      setPlayerState(PlayerState.PAUSED);
      return;
    }

    setPlayerState(PlayerState.LOADING);
    
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }

      const textToRead = activeTab === 'reader' ? content : summary;
      const audioBytes = await generateAudio(textToRead.replace(/[#*`]/g, ''));
      
      if (audioBytes && audioContextRef.current) {
        const audioBuffer = await decodeAudioData(audioBytes, audioContextRef.current);
        const source = audioContextRef.current.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioContextRef.current.destination);
        
        source.onended = () => {
          setPlayerState(PlayerState.IDLE);
        };

        source.start();
        sourceNodeRef.current = source;
        setPlayerState(PlayerState.PLAYING);
      } else {
        alert("Audio generation failed. Please try again.");
        setPlayerState(PlayerState.IDLE);
      }
    } catch (err) {
      console.error(err);
      setPlayerState(PlayerState.IDLE);
    }
  };

  if (!book) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-sm flex items-center justify-center z-50 p-4 md:p-8">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden border border-white/20">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shrink-0 border-b border-white/10">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center">
              {book.format.includes("DAISY") ? <Headphones className="w-6 h-6" /> : <BookOpen className="w-6 h-6" />}
            </div>
            <div>
              <h2 className="text-base font-bold leading-tight">{book.title}</h2>
              <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">{book.format} Secure Player</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
             <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-400">
                <Maximize2 className="w-5 h-5" />
             </button>
             <div className="h-6 w-px bg-white/10 mx-1"></div>
             <button onClick={onClose} className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-all group">
               <LogOut className="w-5 h-5 group-hover:scale-110" />
             </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Side Navigation for AI Tabs */}
          <div className="w-full md:w-64 bg-slate-50 border-r border-slate-200 p-4 flex md:flex-col space-x-2 md:space-x-0 md:space-y-2 overflow-x-auto shrink-0">
             <button 
              onClick={() => setActiveTab('reader')}
              className={`flex items-center px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'reader' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-400'}`}
             >
                <BookOpen className="w-4 h-4 mr-3" />
                Reader View
             </button>
             <button 
              onClick={() => setActiveTab('summary')}
              className={`flex items-center px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'summary' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white border border-slate-200 text-slate-600 hover:border-indigo-400'}`}
             >
                <Sparkles className="w-4 h-4 mr-3" />
                AI Summary
             </button>
             
             <div className="hidden md:block mt-auto bg-blue-50 p-4 rounded-xl border border-blue-100">
                <p className="text-[10px] font-bold text-blue-700 uppercase mb-2">Accessibility Check</p>
                <div className="space-y-2">
                   <div className="flex items-center text-xs text-blue-800">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                      Alt Text: Verified
                   </div>
                   <div className="flex items-center text-xs text-blue-800">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                      Structure: Valid
                   </div>
                </div>
             </div>
          </div>

          {/* Main Display */}
          <div className="flex-1 p-6 md:p-10 overflow-y-auto bg-white relative">
            {loading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 z-10">
                <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
                <p className="text-sm font-bold text-slate-500 animate-pulse">Initializing AI Enhanced Material...</p>
              </div>
            ) : (
              <div className="max-w-2xl mx-auto">
                {activeTab === 'reader' ? (
                  <div className="prose prose-slate max-w-none">
                     <div className="font-serif text-lg leading-relaxed text-slate-800 whitespace-pre-wrap">
                        {content}
                     </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center space-x-2 mb-6">
                       <Sparkles className="w-5 h-5 text-indigo-500" />
                       <h3 className="text-xl font-bold text-slate-900">AI Educational Overview</h3>
                    </div>
                    <div className="bg-indigo-50/50 p-6 rounded-2xl border border-indigo-100 italic text-slate-700 leading-relaxed">
                       {summary}
                    </div>
                    <p className="mt-4 text-xs text-slate-400 text-center uppercase tracking-widest font-bold">Generated by Gemini Educational Assistant</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Playback Controls */}
        <div className="bg-slate-100 p-6 border-t border-slate-200 shrink-0">
           <div className="max-w-3xl mx-auto flex flex-col items-center space-y-4">
             {/* Progress Bar (Mock) */}
             <div className="w-full flex items-center space-x-3 group">
               <span className="text-[10px] font-mono text-slate-400">00:00</span>
               <div className="flex-1 bg-slate-300 h-1.5 rounded-full overflow-hidden cursor-pointer relative">
                 <div className={`bg-blue-600 h-full transition-all duration-300 ${playerState === PlayerState.PLAYING ? 'w-1/3' : 'w-0'}`}></div>
               </div>
               <span className="text-[10px] font-mono text-slate-400">02:15</span>
             </div>
             
             <div className="flex items-center space-x-12">
               <button className="text-slate-400 hover:text-blue-600 transition-colors" aria-label="Previous Chapter">
                 <SkipBack className="w-6 h-6" />
               </button>
               
               <button 
                onClick={handlePlayAudio}
                disabled={loading}
                className={`p-5 rounded-full shadow-xl transition-all active:scale-95 flex items-center justify-center ${playerState === PlayerState.PLAYING ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
               >
                 {playerState === PlayerState.LOADING ? (
                   <Loader2 className="w-8 h-8 animate-spin" />
                 ) : playerState === PlayerState.PLAYING ? (
                   <Pause className="w-8 h-8 fill-current" />
                 ) : (
                   <Play className="w-8 h-8 fill-current translate-x-0.5" />
                 )}
               </button>

               <button className="text-slate-400 hover:text-blue-600 transition-colors" aria-label="Next Chapter">
                 <SkipForward className="w-6 h-6" />
               </button>

               <div className="flex items-center space-x-4 border-l border-slate-300 pl-8">
                  <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
                    <Volume2 className="w-4 h-4 text-slate-400" />
                    <span className="text-xs font-bold text-slate-600">75%</span>
                  </div>
                  <button className="flex items-center text-slate-600 font-bold text-xs bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm hover:border-blue-400 transition-colors">
                    <Settings className="w-4 h-4 mr-2" />
                    Playback
                  </button>
               </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}

export default PlayerModal;
