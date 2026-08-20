import React, { useState } from 'react';
import { 
  Trophy, 
  Sparkles, 
  Award, 
  ShoppingBag, 
  Check, 
  Lock, 
  X, 
  Star,
  Users
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserProgress, Mascot, Accessory } from '../types';
import { MASCOTS } from '../data/multiplicationData';
import { sound } from '../utils/audio';

interface BadgesAndRewardsModalProps {
  progress: UserProgress;
  onClose: () => void;
  onSelectMascot: (mascotId: string) => void;
  onEquipAccessory: (accessoryId: string) => void;
  onBuyAccessory: (accessory: Accessory) => void;
}

export const BadgesAndRewardsModal: React.FC<BadgesAndRewardsModalProps> = ({
  progress,
  onClose,
  onSelectMascot,
  onEquipAccessory,
  onBuyAccessory
}) => {
  const [activeTab, setActiveTab] = useState<'mascots' | 'accessories' | 'badges'>('mascots');

  const currentMascot = MASCOTS.find(m => m.id === progress.selectedMascotId) || MASCOTS[0];

  const handleBuy = (acc: Accessory) => {
    if (progress.gems >= acc.costGems) {
      sound.playVictoryFanfare();
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      onBuyAccessory(acc);
      sound.speak(`¡Genial! Has desbloqueado ${acc.name}.`);
    } else {
      sound.playIncorrectSound();
      sound.speak(`Necesitas ${acc.costGems - progress.gems} gemas más para este accesorio.`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border-2 border-indigo-100 shadow-2xl p-5 sm:p-8 space-y-6 my-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 text-white flex items-center justify-center text-2xl shadow-md">
              👑
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900">
                Salón de Trofeos y Guardarropa Mágico
              </h2>
              <p className="text-xs text-slate-500">
                Personaliza tus compañeros y admira tus medallas ganadas
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Currency summary */}
        <div className="flex items-center justify-between p-3.5 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{currentMascot.avatar}</span>
            <div>
              <div className="text-xs font-black text-indigo-950">{currentMascot.title}</div>
              <div className="text-[10px] text-indigo-600 font-bold">Nivel {progress.level} • {progress.xp} XP</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-yellow-100 text-yellow-900 px-3 py-1 rounded-xl text-xs font-black">
              <span>⭐ {progress.stars} Estrellas</span>
            </div>
            <div className="flex items-center gap-1 bg-cyan-100 text-cyan-900 px-3 py-1 rounded-xl text-xs font-black">
              <span>💎 {progress.gems} Gemas</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveTab('mascots')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
              activeTab === 'mascots' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Compañeros Mascota</span>
          </button>

          <button
            onClick={() => setActiveTab('accessories')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
              activeTab === 'accessories' ? 'bg-purple-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Accesorios & Vestuario</span>
          </button>

          <button
            onClick={() => setActiveTab('badges')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
              activeTab === 'badges' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Medallas de Maestría</span>
          </button>
        </div>

        {/* TAB 1: Mascots */}
        {activeTab === 'mascots' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MASCOTS.map((m) => {
              const isSelected = progress.selectedMascotId === m.id;
              return (
                <div
                  key={m.id}
                  onClick={() => {
                    sound.playPopSound(1.2);
                    onSelectMascot(m.id);
                  }}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-start gap-3 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/80 shadow-md ring-2 ring-indigo-200'
                      : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                  }`}
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${m.color} text-white flex items-center justify-center text-3xl shadow-sm`}>
                    {m.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-black text-slate-900">{m.name}</h4>
                      {isSelected && (
                        <span className="text-[10px] font-black bg-indigo-600 text-white px-2 py-0.5 rounded-full flex items-center gap-0.5">
                          <Check className="w-3 h-3" /> Activo
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-bold text-indigo-600 mt-0.5">{m.title}</div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">{m.personality}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: Accessories */}
        {activeTab === 'accessories' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {progress.accessories.map((acc) => {
              const isEquipped = progress.equippedAccessory === acc.id;
              return (
                <div
                  key={acc.id}
                  className={`p-4 rounded-2xl border-2 text-center flex flex-col justify-between ${
                    isEquipped ? 'border-purple-600 bg-purple-50 ring-2 ring-purple-200' : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="text-4xl my-2">{acc.icon}</div>
                  <div>
                    <h5 className="text-xs font-black text-slate-900">{acc.name}</h5>
                  </div>

                  <div className="mt-3">
                    {acc.unlocked ? (
                      <button
                        onClick={() => {
                          sound.playPopSound(1.1);
                          onEquipAccessory(acc.id);
                        }}
                        className={`w-full py-1.5 px-2 rounded-xl text-xs font-black transition-all ${
                          isEquipped
                            ? 'bg-purple-600 text-white'
                            : 'bg-slate-100 hover:bg-purple-100 text-purple-700'
                        }`}
                      >
                        {isEquipped ? 'Equipado' : 'Equipar'}
                      </button>
                    ) : (
                      <button
                        onClick={() => handleBuy(acc)}
                        disabled={progress.gems < acc.costGems}
                        className={`w-full py-1.5 px-2 rounded-xl text-xs font-black flex items-center justify-center gap-1 transition-all ${
                          progress.gems >= acc.costGems
                            ? 'bg-gradient-to-r from-amber-500 to-pink-500 hover:from-amber-600 hover:to-pink-600 text-white shadow-xs'
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <Lock className="w-3 h-3" />
                        <span>{acc.costGems} 💎</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 3: Badges */}
        {activeTab === 'badges' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {progress.badges.map((b) => (
              <div
                key={b.id}
                className={`p-4 rounded-2xl border flex items-start gap-3 ${
                  b.unlocked ? 'border-amber-300 bg-amber-50/70 shadow-xs' : 'border-slate-200 bg-slate-50 opacity-60'
                }`}
              >
                <div className="text-3xl p-2 bg-white rounded-2xl border border-amber-200 shadow-2xs">
                  {b.unlocked ? b.icon : '🔒'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h5 className="text-xs font-black text-slate-900">{b.title}</h5>
                    {b.unlocked && (
                      <span className="text-[9px] font-bold text-amber-800 bg-amber-200 px-1.5 py-0.2 rounded-full">
                        Desbloqueado
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
