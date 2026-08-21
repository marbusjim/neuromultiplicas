import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Flame, 
  Trophy, 
  Volume2, 
  VolumeX, 
  Lock, 
  Wifi, 
  WifiOff, 
  Grid, 
  Rocket, 
  Music, 
  Brain, 
  Compass, 
  HelpCircle,
  Volume1,
  Calculator
} from 'lucide-react';
import { UserProgress, GameTab, Mascot } from '../types';
import { sound } from '../utils/audio';
import { MASCOTS } from '../data/multiplicationData';

interface NavbarProps {
  progress: UserProgress;
  activeTab: GameTab;
  onTabChange: (tab: GameTab) => void;
  onOpenRewards: () => void;
  onOpenParentGate: () => void;
  onSelectMascotModal: () => void;
  onToggleSound: () => void;
  soundMuted: boolean;
  speechEnabled: boolean;
  onToggleSpeech: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  progress,
  activeTab,
  onTabChange,
  onOpenRewards,
  onOpenParentGate,
  onSelectMascotModal,
  onToggleSound,
  soundMuted,
  speechEnabled,
  onToggleSpeech
}) => {
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const [syncNotice, setSyncNotice] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setSyncNotice(true);
      setTimeout(() => setSyncNotice(false), 3000);
    };
    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const currentMascot = MASCOTS.find(m => m.id === progress.selectedMascotId) || MASCOTS[0];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-indigo-100 shadow-sm">
      {/* Top Banner for Sync / Offline */}
      {syncNotice && (
        <div className="bg-emerald-500 text-white text-xs font-semibold py-1 px-4 text-center animate-bounce">
          ✨ ¡Conexión restablecida! Tus datos de aprendizaje se han sincronizado automáticamente.
        </div>
      )}

      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2">
        {/* Brand & Mascot Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            id="mascot-avatar-btn"
            onClick={onSelectMascotModal}
            className="group relative flex items-center gap-2 p-1.5 pr-3 bg-gradient-to-r from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100 border border-indigo-200/80 rounded-2xl transition-all shadow-xs hover:scale-105"
            title="Cambiar Mascota o Compañero"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-orange-400 flex items-center justify-center text-2xl shadow-inner group-hover:rotate-6 transition-transform">
              {currentMascot.avatar}
            </div>
            <div className="text-left hidden xs:block">
              <div className="text-xs font-bold text-indigo-950 flex items-center gap-1">
                {currentMascot.name}
                <span className="text-[10px] bg-indigo-200/70 text-indigo-800 px-1.5 py-0.2 rounded-full font-extrabold">
                  Nv.{progress.level}
                </span>
              </div>
              <div className="text-[10px] text-indigo-600 font-medium truncate max-w-[90px]">
                {progress.playerName}
              </div>
            </div>
          </button>

          <div className="hidden md:flex flex-col">
            <h1 className="text-base font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              NeuroMultiplicas
            </h1>
            <span className="text-[10px] text-slate-500 font-medium">Aprende con memoria visual</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 overflow-x-auto py-1 px-1 no-scrollbar max-w-full order-3 lg:order-2">
          <button
            id="nav-map-btn"
            onClick={() => onTabChange('map')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${
              activeTab === 'map' || activeTab === 'learn'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Islas 1-12</span>
          </button>

          <button
            id="nav-matrix-btn"
            onClick={() => onTabChange('visual-matrix')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${
              activeTab === 'visual-matrix'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-200'
                : 'text-slate-600 hover:bg-purple-50 hover:text-purple-700'
            }`}
          >
            <Grid className="w-4 h-4" />
            <span>Matriz Visual</span>
          </button>

          <button
            id="nav-cosmic-btn"
            onClick={() => onTabChange('cosmic-game')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${
              activeTab === 'cosmic-game'
                ? 'bg-pink-600 text-white shadow-md shadow-pink-200'
                : 'text-slate-600 hover:bg-pink-50 hover:text-pink-700'
            }`}
          >
            <Rocket className="w-4 h-4" />
            <span>Juego Cósmico</span>
          </button>

          <button
            id="nav-pythagoras-btn"
            onClick={() => onTabChange('pythagoras')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${
              activeTab === 'pythagoras'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200'
                : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
            }`}
          >
            <Brain className="w-4 h-4" />
            <span>Pitágoras</span>
          </button>

          <button
            id="nav-rhythm-btn"
            onClick={() => onTabChange('rhythm-songs')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${
              activeTab === 'rhythm-songs'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-200'
                : 'text-slate-600 hover:bg-amber-50 hover:text-amber-700'
            }`}
          >
            <Music className="w-4 h-4" />
            <span>Canciones</span>
          </button>

          <button
            id="nav-complex-btn"
            onClick={() => onTabChange('complex-board')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm transition-all whitespace-nowrap ${
              activeTab === 'complex-board'
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-orange-200 ring-2 ring-amber-300'
                : 'text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200'
            }`}
          >
            <Calculator className="w-4 h-4 text-orange-600" />
            <span>Varias Cifras (1M) 📖</span>
          </button>

          <button
            id="nav-daily-btn"
            onClick={() => onTabChange('daily-challenge')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${
              activeTab === 'daily-challenge'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-200'
                : 'text-slate-600 hover:bg-rose-50 hover:text-rose-700'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Reto Diario</span>
          </button>
        </nav>

        {/* Stats Pill & Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 order-2 lg:order-3">
          {/* Streaks */}
          <div 
            className="flex items-center gap-1 px-2.5 py-1 bg-amber-50 border border-amber-200 rounded-xl text-xs font-black text-amber-700 shadow-2xs"
            title="Días seguidos de práctica"
          >
            <Flame className="w-4 h-4 text-orange-500 animate-pulse fill-orange-500" />
            <span>{progress.streakDays}</span>
          </div>

          {/* Stars */}
          <div 
            className="flex items-center gap-1 px-2.5 py-1 bg-yellow-50 border border-yellow-200 rounded-xl text-xs font-black text-yellow-800 shadow-2xs"
            title="Estrellas ganadas"
          >
            <span className="text-sm">⭐</span>
            <span>{progress.stars}</span>
          </div>

          {/* Gems */}
          <div 
            className="flex items-center gap-1 px-2.5 py-1 bg-cyan-50 border border-cyan-200 rounded-xl text-xs font-black text-cyan-800 shadow-2xs"
            title="Gemas mágicas"
          >
            <span className="text-sm">💎</span>
            <span>{progress.gems}</span>
          </div>

          {/* Rewards Modal button */}
          <button
            id="rewards-trophy-btn"
            onClick={onOpenRewards}
            className="p-1.5 bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-700 rounded-xl transition-all hover:scale-105"
            title="Trofeos y Accesorios"
          >
            <Trophy className="w-4 h-4" />
          </button>

          {/* Voice Prompt Toggle */}
          <button
            id="speech-toggle-btn"
            onClick={onToggleSpeech}
            className={`p-1.5 border rounded-xl transition-all ${
              speechEnabled 
                ? 'bg-blue-50 border-blue-200 text-blue-700' 
                : 'bg-slate-100 border-slate-200 text-slate-400'
            }`}
            title={speechEnabled ? "Voz activada (Español)" : "Voz desactivada"}
          >
            <Volume1 className="w-4 h-4" />
          </button>

          {/* Sound Synthesizer Toggle */}
          <button
            id="sound-toggle-btn"
            onClick={onToggleSound}
            className={`p-1.5 border rounded-xl transition-all ${
              !soundMuted 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                : 'bg-slate-100 border-slate-200 text-slate-400'
            }`}
            title={!soundMuted ? "Sonidos activados" : "Sonido silenciado"}
          >
            {!soundMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Offline / Online indicator */}
          <div 
            className={`p-1.5 rounded-xl border flex items-center justify-center text-xs ${
              isOnline 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                : 'bg-amber-100 border-amber-300 text-amber-800'
            }`}
            title={isOnline ? "Modo Online: Sincronizado" : "Modo Offline: Practica sin internet"}
          >
            {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
          </div>

          {/* Parent Gate Button */}
          <button
            id="parent-gate-btn"
            onClick={onOpenParentGate}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs transition-all shadow-xs"
            title="Panel de Padres y Progreso"
          >
            <Lock className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Padres</span>
          </button>
        </div>
      </div>
    </header>
  );
};
