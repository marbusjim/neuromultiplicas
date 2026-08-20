import React from 'react';
import { Volume2, Sparkles, Lightbulb } from 'lucide-react';
import { Mascot } from '../types';
import { sound } from '../utils/audio';

interface MascotDialogueProps {
  mascot: Mascot;
  message?: string;
  neuroTip?: string;
  mood?: 'happy' | 'celebrating' | 'thinking' | 'teaching';
  onSpeak?: () => void;
  accessoryIcon?: string;
}

export const MascotDialogue: React.FC<MascotDialogueProps> = ({
  mascot,
  message,
  neuroTip,
  mood = 'happy',
  onSpeak,
  accessoryIcon
}) => {
  const displayMessage = message || mascot.catchphrase;

  const handleSpeak = () => {
    if (onSpeak) {
      onSpeak();
    } else {
      sound.speak(displayMessage + (neuroTip ? `. Truco cerebral: ${neuroTip}` : ''));
    }
  };

  return (
    <div className="relative flex flex-col sm:flex-row items-center gap-3 sm:gap-4 p-4 bg-gradient-to-r from-indigo-50/90 via-purple-50/90 to-pink-50/90 border-2 border-indigo-200/90 rounded-3xl shadow-sm transition-all">
      {/* Mascot Character Avatar Box */}
      <div className="relative flex-shrink-0">
        <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr ${mascot.color} flex items-center justify-center text-4xl sm:text-5xl shadow-md border-2 border-white relative transition-transform hover:scale-105`}>
          {mascot.avatar}
          {accessoryIcon && (
            <span className="absolute -top-3 -right-2 text-2xl animate-bounce">
              {accessoryIcon}
            </span>
          )}
        </div>
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-indigo-900 text-white text-[10px] font-black px-2 py-0.5 rounded-full whitespace-nowrap shadow-xs">
          {mascot.name}
        </div>
      </div>

      {/* Bubble Content */}
      <div className="flex-1 text-center sm:text-left">
        <div className="flex flex-wrap items-center justify-center sm:justify-between gap-1 mb-1">
          <span className="text-xs font-black text-indigo-900 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            {mascot.title}
          </span>
          <button
            onClick={handleSpeak}
            className="flex items-center gap-1 text-xs font-bold text-indigo-600 bg-white/90 hover:bg-white px-2.5 py-1 rounded-xl border border-indigo-200 shadow-2xs hover:scale-105 transition-transform"
            title="Escuchar consejo"
          >
            <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
            <span>Escuchar</span>
          </button>
        </div>

        <p className="text-sm font-extrabold text-slate-800 leading-snug">
          "{displayMessage}"
        </p>

        {neuroTip && (
          <div className="mt-2 flex items-start gap-1.5 p-2 bg-amber-100/80 border border-amber-300 rounded-xl text-left">
            <Lightbulb className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 font-semibold leading-tight">
              <span className="font-black text-amber-950">Tip Neuro: </span>
              {neuroTip}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
