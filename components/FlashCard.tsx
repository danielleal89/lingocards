
import React from 'react';
import { Card } from '../types';

interface FlashCardProps {
  card: Card;
  isFlipped: boolean;
  onFlip: () => void;
}

export const FlashCard: React.FC<FlashCardProps> = ({ card, isFlipped, onFlip }) => {
  if (!card) return null;

  // Simple check for dark mode context (manual)
  const isDark = document.body.parentElement?.querySelector('.bg-zinc-950') !== null;

  const highlightSentence = (text: string, word: string) => {
    if (!text) return "";
    if (!word) return text;
    const parts = text.split(new RegExp(`(${word})`, 'gi'));
    return (
      <>
        {parts.map((part, i) => 
          part.toLowerCase() === word.toLowerCase() ? 
          <span key={i} className="text-blue-500 font-black underline decoration-blue-500/30 underline-offset-4">{part}</span> : 
          part
        )}
      </>
    );
  };

  return (
    <div 
      className="relative w-full h-80 perspective-1000 cursor-pointer mb-8"
      onClick={onFlip}
    >
      <div className={`relative w-full h-full transition-transform duration-700 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* Front */}
        <div className={`absolute w-full h-full rounded-[2.5rem] shadow-2xl flex flex-col items-center justify-center p-8 backface-hidden transition-colors border ${isFlipped ? 'pointer-events-none' : ''} ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-100'}`}>
          <span className={`text-[10px] font-black uppercase tracking-widest mb-6 ${isDark ? 'text-zinc-600' : 'text-gray-400'}`}>Sentence</span>
          <p className={`text-2xl text-center leading-relaxed font-bold ${isDark ? 'text-zinc-200' : 'text-gray-800'}`}>
            {highlightSentence(card.sentence || '', card.highlightedWord || '')}
          </p>
          <div className={`absolute bottom-8 text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-zinc-700' : 'text-gray-300'}`}>
            <i className="fa-solid fa-rotate mr-2"></i> Toque para virar
          </div>
        </div>

        {/* Back */}
        <div className={`absolute w-full h-full rounded-[2.5rem] shadow-2xl flex flex-col items-center justify-center p-8 backface-hidden rotate-y-180 transition-colors border ${!isFlipped ? 'pointer-events-none' : ''} ${isDark ? 'bg-zinc-900 border-zinc-800 shadow-blue-500/5' : 'bg-blue-50/50 border-blue-100'}`}>
          <div className="mb-8 text-center">
            <span className={`text-[10px] font-black uppercase tracking-widest mb-2 block ${isDark ? 'text-blue-400' : 'text-blue-500'}`}>Translation</span>
            <p className={`text-xl font-black ${isDark ? 'text-zinc-100' : 'text-gray-900'}`}>{card.translation || ''}</p>
          </div>
          
          <div className={`text-center w-full pt-6 border-t ${isDark ? 'border-zinc-800' : 'border-blue-100'}`}>
            <span className={`text-[10px] font-black uppercase tracking-widest mb-2 block ${isDark ? 'text-zinc-600' : 'text-blue-400'}`}>Meaning</span>
            <p className={`text-sm leading-relaxed font-medium ${isDark ? 'text-zinc-400' : 'text-gray-600'}`}>{card.meaning || ''}</p>
          </div>
          <div className={`absolute bottom-8 text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-zinc-700' : 'text-blue-300'}`}>
            <i className="fa-solid fa-rotate mr-2"></i> Toque para virar
          </div>
        </div>

      </div>
    </div>
  );
};
