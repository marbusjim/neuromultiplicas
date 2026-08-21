import React, { useState, useEffect } from 'react';
import { 
  loadUserProgress, 
  saveUserProgress, 
  updateStreakAndDailyActivity, 
  addXPAndStars 
} from './utils/storage';
import { UserProgress, GameTab, Accessory } from './types';
import { MASCOTS, MULTIPLICATION_TABLES } from './data/multiplicationData';
import { sound } from './utils/audio';

import { Navbar } from './components/Navbar';
import { MascotDialogue } from './components/MascotDialogue';
import { TableSelector } from './components/TableSelector';
import { LearningMode } from './components/LearningMode';
import { VisualGridBuilder } from './components/VisualGridBuilder';
import { CosmicRaceGame } from './components/CosmicRaceGame';
import { PythagorasMystery } from './components/PythagorasMystery';
import { RhythmSongPlayer } from './components/RhythmSongPlayer';
import { ComplexMultiplicationBoard } from './components/ComplexMultiplicationBoard';
import { NeuroDailyChallenge } from './components/NeuroDailyChallenge';
import { ParentalDashboard } from './components/ParentalDashboard';
import { BadgesAndRewardsModal } from './components/BadgesAndRewardsModal';
import { NotificationBanner } from './components/NotificationBanner';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadUserProgress());
  const [activeTab, setActiveTab] = useState<GameTab>('map');
  const [selectedTableForLearning, setSelectedTableForLearning] = useState<number>(2);
  const [learningInitialStep, setLearningInitialStep] = useState<'learn' | 'practice'>('learn');

  // Modals
  const [isRewardsOpen, setIsRewardsOpen] = useState<boolean>(false);
  const [isParentGateOpen, setIsParentGateOpen] = useState<boolean>(false);

  // Sound & Speech settings
  const [soundMuted, setSoundMuted] = useState<boolean>(false);
  const [speechEnabled, setSpeechEnabled] = useState<boolean>(true);

  // Save progress automatically whenever it changes
  useEffect(() => {
    saveUserProgress(progress);
  }, [progress]);

  const currentMascot = MASCOTS.find(m => m.id === progress.selectedMascotId) || MASCOTS[0];
  const currentAccessory = progress.accessories.find(a => a.id === progress.equippedAccessory);

  const handleSelectTable = (tableNum: number, mode: 'learn' | 'practice') => {
    setSelectedTableForLearning(tableNum);
    setLearningInitialStep(mode);
    setActiveTab('learn');
  };

  const handleEarnReward = (xpGained: number, starsGained: number, gemsGained: number) => {
    setProgress(prev => {
      const { progress: updated } = addXPAndStars(prev, xpGained, starsGained, gemsGained);
      return updated;
    });
  };

  const handleFinishPractice = (
    tableNum: number,
    correctCount: number,
    totalCount: number,
    timeSpentSec: number,
    weakList: number[]
  ) => {
    const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    let earnedStars = 1;
    if (accuracy >= 90) earnedStars = 3;
    else if (accuracy >= 65) earnedStars = 2;

    const xp = correctCount * 15;
    const gems = Math.max(1, Math.floor(correctCount / 2));

    setProgress(prev => {
      // Update mastery for this table
      const existingMastery = prev.mastery[tableNum] || {
        tableNumber: tableNum,
        stars: 0,
        accuracy: 0,
        completedAttempts: 0,
        averageTimeSeconds: 0,
        weakMultipliers: []
      };

      const updatedMastery = {
        ...existingMastery,
        stars: Math.max(existingMastery.stars, earnedStars),
        accuracy: Math.max(existingMastery.accuracy, accuracy),
        completedAttempts: existingMastery.completedAttempts + 1,
        averageTimeSeconds: Math.round((existingMastery.averageTimeSeconds + timeSpentSec) / 2),
        weakMultipliers: Array.from(new Set(weakList)),
        lastPracticed: new Date().toISOString().split('T')[0]
      };

      const updatedProgressWithMastery = {
        ...prev,
        mastery: {
          ...prev.mastery,
          [tableNum]: updatedMastery
        }
      };

      // Check for table 5 hero badge or all tables champion
      const updatedBadges = updatedProgressWithMastery.badges.map(b => {
        if (b.id === 'table_5_hero' && tableNum === 5 && earnedStars === 3) {
          return { ...b, unlocked: true, unlockedAt: new Date().toISOString().split('T')[0] };
        }
        return b;
      });

      const updatedWithActivity = updateStreakAndDailyActivity(
        { ...updatedProgressWithMastery, badges: updatedBadges },
        timeSpentSec,
        totalCount,
        correctCount,
        tableNum
      );

      const { progress: finalProgress } = addXPAndStars(updatedWithActivity, xp, earnedStars, gems);
      return finalProgress;
    });
  };

  const handleCompleteDaily = (correct: number, total: number, timeSec: number) => {
    setProgress(prev => {
      const withActivity = updateStreakAndDailyActivity(prev, timeSec, total, correct, 0);
      const { progress: finalProgress } = addXPAndStars(withActivity, 50, 1, 5);
      return finalProgress;
    });
  };

  const handleToggleSound = () => {
    const next = !soundMuted;
    setSoundMuted(next);
    sound.setMuted(next);
  };

  const handleToggleSpeech = () => {
    const next = !speechEnabled;
    setSpeechEnabled(next);
    sound.setSpeechEnabled(next);
    if (next) {
      sound.speak('Voz en español activada.');
    }
  };

  const handleSelectMascot = (mascotId: string) => {
    setProgress(prev => ({
      ...prev,
      selectedMascotId: mascotId
    }));
  };

  const handleEquipAccessory = (accessoryId: string) => {
    setProgress(prev => ({
      ...prev,
      equippedAccessory: prev.equippedAccessory === accessoryId ? undefined : accessoryId
    }));
  };

  const handleBuyAccessory = (accessory: Accessory) => {
    setProgress(prev => ({
      ...prev,
      gems: prev.gems - accessory.costGems,
      equippedAccessory: accessory.id,
      accessories: prev.accessories.map(a => a.id === accessory.id ? { ...a, unlocked: true } : a)
    }));
  };

  const handleSendPushTest = () => {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      new Notification('🦊 ¡Reto de NeuroMultiplicas!', {
        body: '¡Hola pequeño genio! 5 minutos de práctica hoy mantendrán tu cerebro invencible.',
        icon: '⭐'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50/60 via-purple-50/40 to-pink-50/40 text-slate-900 flex flex-col font-sans selection:bg-purple-200 selection:text-purple-900">
      {/* Top Interactive Navbar */}
      <Navbar
        progress={progress}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenRewards={() => setIsRewardsOpen(true)}
        onOpenParentGate={() => setIsParentGateOpen(true)}
        onSelectMascotModal={() => setIsRewardsOpen(true)}
        onToggleSound={handleToggleSound}
        soundMuted={soundMuted}
        speechEnabled={speechEnabled}
        onToggleSpeech={handleToggleSpeech}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 space-y-6">
        {/* Push Notification Banner */}
        <NotificationBanner />

        {/* Mascot Dialogue Header */}
        <MascotDialogue
          mascot={currentMascot}
          accessoryIcon={currentAccessory?.icon}
          neuroTip={
            activeTab === 'visual-matrix' 
              ? 'Multiplicar es como construir un rectángulo: Filas × Columnas = Área total.'
              : activeTab === 'pythagoras'
              ? 'La tabla de multiplicar tiene simetría de espejo: 4 × 7 y 7 × 4 son gemelos idénticos.'
              : activeTab === 'rhythm-songs'
              ? 'Cantar en voz alta activa tu memoria auditiva y motora a la vez.'
              : activeTab === 'complex-board'
              ? 'En multiplicaciones en columna, no olvides dejar el espacio de las decenas antes de multiplicar la segunda fila.'
              : 'Practica 5 a 10 minutos cada día para transformar números en recuerdos indestructibles.'
          }
        />

        {/* Tab Views */}
        {activeTab === 'map' && (
          <TableSelector
            progress={progress}
            onSelectTable={handleSelectTable}
            onOpenComplexBoard={() => setActiveTab('complex-board')}
          />
        )}

        {activeTab === 'learn' && (
          <LearningMode
            tableNumber={selectedTableForLearning}
            initialStep={learningInitialStep}
            onBack={() => setActiveTab('map')}
            onFinishPractice={handleFinishPractice}
          />
        )}

        {activeTab === 'visual-matrix' && (
          <VisualGridBuilder
            onEarnReward={handleEarnReward}
          />
        )}

        {activeTab === 'cosmic-game' && (
          <CosmicRaceGame
            onEarnReward={handleEarnReward}
          />
        )}

        {activeTab === 'pythagoras' && (
          <PythagorasMystery
            onEarnReward={handleEarnReward}
          />
        )}

        {activeTab === 'rhythm-songs' && (
          <RhythmSongPlayer
            onEarnReward={handleEarnReward}
          />
        )}

        {activeTab === 'complex-board' && (
          <ComplexMultiplicationBoard
            onEarnReward={handleEarnReward}
          />
        )}

        {activeTab === 'daily-challenge' && (
          <NeuroDailyChallenge
            progress={progress}
            onCompleteDaily={handleCompleteDaily}
          />
        )}
      </main>

      {/* Parental Dashboard Modal */}
      {isParentGateOpen && (
        <ParentalDashboard
          progress={progress}
          onUpdateSettings={setProgress}
          onClose={() => setIsParentGateOpen(false)}
          onRequestPushNotification={handleSendPushTest}
        />
      )}

      {/* Rewards & Customization Modal */}
      {isRewardsOpen && (
        <BadgesAndRewardsModal
          progress={progress}
          onClose={() => setIsRewardsOpen(false)}
          onSelectMascot={handleSelectMascot}
          onEquipAccessory={handleEquipAccessory}
          onBuyAccessory={handleBuyAccessory}
        />
      )}

      {/* Accessible Footer */}
      <footer className="mt-auto py-4 px-6 border-t border-indigo-100/80 bg-white/70 text-center text-xs text-slate-500">
        <p className="font-semibold text-slate-700">
          NeuroMultiplicas • Basado en principios de memoria visual, codificación dual y retención espaciada.
        </p>
        <p className="text-[11px] text-slate-400 mt-0.5">
          Modo Offline Activo • Datos guardados localmente • Acceso Parental con PIN (1234)
        </p>
      </footer>
    </div>
  );
}
