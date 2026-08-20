import React, { useState, useEffect, useRef } from 'react';
import { 
  Music, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  Sparkles, 
  Flame, 
  Disc3,
  Heart
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { MULTIPLICATION_TABLES } from '../data/multiplicationData';
import { sound } from '../utils/audio';

interface RhythmSongPlayerProps {
  onEarnReward: (xp: number, stars: number, gems: number) => void;
}

export const RhythmSongPlayer: React.FC<RhythmSongPlayerProps> = ({ onEarnReward }) => {
  const [selectedTableNum, setSelectedTableNum] = useState<number>(5);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentBeat, setCurrentBeat] = useState<number>(0);
  const [drumTaps, setDrumTaps] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<'normal' | 'fast' | 'slow'>('normal');

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const table = MULTIPLICATION_TABLES[selectedTableNum] || MULTIPLICATION_TABLES[5];

  const lines = table.songLyric.verse.split('\n');

  useEffect(() => {
    if (isPlaying) {
      const intervalMs = playbackSpeed === 'slow' ? 600 : playbackSpeed === 'fast' ? 350 : 450;

      timerRef.current = setInterval(() => {
        setCurrentBeat((prev) => {
          const next = (prev + 1) % 8;
          // Play rhythmic synthesized notes
          const pitch = next % 2 === 0 ? 523.25 : 659.25;
          sound.playBeatNote(pitch, 0.15, 'triangle');
          return next;
        });
      }, intervalMs);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, playbackSpeed]);

  const togglePlay = () => {
    if (!isPlaying) {
      setIsPlaying(true);
      sound.speak(`¡Vamos a cantar la tabla del ${selectedTableNum}! ${table.songLyric.verse}. ${table.songLyric.rhyme}`);
    } else {
      setIsPlaying(false);
    }
  };

  const handleDrumTap = () => {
    sound.playPopSound(1.5);
    setDrumTaps((prev) => {
      const next = prev + 1;
      if (next % 10 === 0) {
        sound.playVictoryFanfare();
        confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
        onEarnReward(20, 0, 2);
      }
      return next;
    });
  };

  const selectNewTable = (num: number) => {
    setSelectedTableNum(num);
    setIsPlaying(false);
    setCurrentBeat(0);
    sound.playPopSound(1.1);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-amber-200 text-xs font-bold uppercase tracking-wider mb-1">
              <Music className="w-4 h-4 text-yellow-300" />
              Sinfonía de la Memoria Auditiva
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">
              Canciones y Rimas Rítmicas
            </h2>
            <p className="text-pink-100 text-sm mt-1 max-w-xl">
              La neurociencia demuestra que asociar ritmos musicales con números estimula el lóbulo temporal para una retención duradera.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md p-3 rounded-2xl border border-white/20 text-center">
            <Disc3 className={`w-8 h-8 text-amber-300 ${isPlaying ? 'animate-spin' : ''}`} />
            <div className="text-left">
              <div className="text-[10px] text-pink-200 font-bold uppercase">Ritmo del {selectedTableNum}</div>
              <div className="text-base font-black text-white">{table.songLyric.bpm} BPM</div>
            </div>
          </div>
        </div>
      </div>

      {/* Table Selector Pills */}
      <div className="bg-white rounded-3xl p-4 border border-indigo-100 shadow-xs">
        <div className="text-xs font-black text-slate-800 mb-2">Selecciona la canción de la tabla:</div>
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {Object.values(MULTIPLICATION_TABLES).map((t) => (
            <button
              key={t.number}
              onClick={() => selectNewTable(t.number)}
              className={`px-3 py-2 rounded-2xl text-xs font-black transition-all flex items-center gap-1 flex-shrink-0 ${
                selectedTableNum === t.number
                  ? 'bg-gradient-to-r from-amber-500 to-pink-500 text-white shadow-md scale-105'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span>Tabla del {t.number}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Music Stage & Lyrics Card */}
      <div className="bg-gradient-to-b from-indigo-900 via-purple-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border-2 border-purple-500/30 text-center space-y-6">
        {/* Animated Beat Visualizer */}
        <div className="flex items-center justify-center gap-2 py-2">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((b) => (
            <div
              key={b}
              className={`h-8 w-3 sm:w-4 rounded-full transition-all duration-150 ${
                currentBeat === b && isPlaying
                  ? 'bg-amber-300 h-14 shadow-lg shadow-amber-300/50 scale-110'
                  : 'bg-purple-800/60'
              }`}
            />
          ))}
        </div>

        {/* Singing Lyrics Bubble */}
        <div className="p-6 sm:p-8 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 max-w-lg mx-auto shadow-2xl space-y-4">
          <div className="text-xs font-bold text-amber-300 uppercase tracking-widest">
            🎵 Canta con nosotros
          </div>

          <div className="space-y-2">
            {lines.map((line, idx) => (
              <p
                key={idx}
                className="text-lg sm:text-2xl font-black text-white tracking-wide leading-relaxed drop-shadow-md"
              >
                {line}
              </p>
            ))}
          </div>

          <div className="p-3 bg-pink-500/20 border border-pink-400/40 rounded-2xl text-sm sm:text-base font-black text-pink-300">
            ✨ {table.songLyric.rhyme}
          </div>
        </div>

        {/* Music Controls & Drum Pad */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            id="play-song-btn"
            onClick={togglePlay}
            className={`px-8 py-3.5 rounded-2xl font-black text-sm sm:text-base flex items-center gap-2 transition-all shadow-lg hover:scale-105 ${
              isPlaying
                ? 'bg-rose-500 hover:bg-rose-600 text-white'
                : 'bg-gradient-to-r from-amber-400 to-pink-500 hover:from-amber-500 hover:to-pink-600 text-white'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-5 h-5 fill-current" />
                <span>Pausar Canción</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current" />
                <span>¡Cantar y Reproducir!</span>
              </>
            )}
          </button>

          {/* Interactive Drum Pad for Kinesthetic Rhythm Memory */}
          <button
            id="drum-tap-btn"
            onClick={handleDrumTap}
            className="px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-black text-sm sm:text-base rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border border-cyan-300/40"
          >
            <span className="text-xl">🥁</span>
            <span>¡Toca el Tambor! ({drumTaps})</span>
          </button>
        </div>

        {/* Speed Controls */}
        <div className="flex items-center justify-center gap-2 text-xs font-bold text-indigo-200">
          <span>Velocidad:</span>
          {(['slow', 'normal', 'fast'] as const).map((spd) => (
            <button
              key={spd}
              onClick={() => setPlaybackSpeed(spd)}
              className={`px-3 py-1 rounded-xl text-xs font-black transition-all ${
                playbackSpeed === spd
                  ? 'bg-white text-indigo-900 shadow-xs'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              {spd === 'slow' ? 'Lento 🐢' : spd === 'normal' ? 'Normal 🎵' : 'Rápido ⚡'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
