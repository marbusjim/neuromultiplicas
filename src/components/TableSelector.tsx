import React from 'react';
import { 
  Star, 
  Sparkles, 
  BookOpen, 
  Play, 
  Lightbulb, 
  Music, 
  CheckCircle, 
  AlertCircle,
  Calculator,
  ArrowRight
} from 'lucide-react';
import { UserProgress, TableMastery } from '../types';
import { MULTIPLICATION_TABLES } from '../data/multiplicationData';
import { sound } from '../utils/audio';

interface TableSelectorProps {
  progress: UserProgress;
  onSelectTable: (tableNum: number, mode: 'learn' | 'practice') => void;
  onOpenComplexBoard?: () => void;
}

export const TableSelector: React.FC<TableSelectorProps> = ({
  progress,
  onSelectTable,
  onOpenComplexBoard
}) => {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Featured Banner: Cuaderno de Multiplicación de Varias Cifras */}
      {onOpenComplexBoard && (
        <div 
          onClick={onOpenComplexBoard}
          className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-3xl p-5 sm:p-6 text-white shadow-xl hover:shadow-2xl transition-all cursor-pointer transform hover:-translate-y-0.5 border-4 border-amber-300 relative overflow-hidden group"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl sm:text-4xl shadow-inner group-hover:scale-110 transition-transform">
                📖
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-white text-orange-700 text-[11px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                    ¡Nuevo Modo Escolar!
                  </span>
                  <span className="text-amber-100 text-xs font-bold">2, 3, 4 y 5 Cifras hasta 1,000,000</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black mt-1 text-white">
                  Multiplicación en Columna Vertical (Cuaderno)
                </h3>
                <p className="text-amber-100 text-xs sm:text-sm mt-0.5 max-w-xl">
                  Practica con ejercicios como 346 × 213, llenando los casilleros de productos parciales y sumas con retroalimentación instantánea.
                </p>
              </div>
            </div>
            <button className="px-5 py-2.5 bg-amber-950 hover:bg-black text-amber-300 font-black rounded-2xl shadow-md text-xs sm:text-sm flex items-center gap-2 transition-all shrink-0">
              <span>Abrir Cuaderno</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Title & Introduction */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-200 rounded-full text-xs font-black text-indigo-700">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>El Archipiélago de las 12 Tablas</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Elige una Tabla Mágica para Dominar
        </h2>
        <p className="text-sm text-slate-600 max-w-xl mx-auto">
          Cada isla contiene trucos cerebrales de memoria visual, canciones con ritmo y juegos interactivos para que nunca las olvides.
        </p>
      </div>

      {/* Grid of 12 Islands */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
        {Object.values(MULTIPLICATION_TABLES).map((item) => {
          const mastery: TableMastery = progress.mastery[item.number] || {
            tableNumber: item.number,
            stars: 0,
            accuracy: 0,
            completedAttempts: 0,
            averageTimeSeconds: 0,
            weakMultipliers: []
          };

          const isDominant = mastery.stars === 3;
          const needsReinforcement = mastery.weakMultipliers.length > 0;

          return (
            <div
              key={item.number}
              className="group relative bg-white border-2 border-indigo-100 hover:border-indigo-400 rounded-3xl p-5 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Island Header */}
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${item.bgGradient} text-white font-black text-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                    {item.number}
                  </div>

                  {/* Stars Pill */}
                  <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-xl">
                    {[1, 2, 3].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className={`w-4 h-4 ${
                          starIdx <= mastery.stars
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-200 fill-slate-100'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="font-extrabold text-base text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {item.title}
                </h3>

                <div className="mt-2 flex items-start gap-1.5 p-2 bg-indigo-50/60 rounded-xl text-[11px] text-indigo-900 font-medium leading-relaxed">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>{item.neuroTrick.title}</span>
                </div>

                {/* Status Tags */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {isDominant && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                      <CheckCircle className="w-3 h-3" /> Dominado
                    </span>
                  )}
                  {needsReinforcement && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-black bg-rose-100 text-rose-800 px-2 py-0.5 rounded-md">
                      <AlertCircle className="w-3 h-3" /> Repasar ({mastery.weakMultipliers.map(m => `${item.number}×${m}`).join(', ')})
                    </span>
                  )}
                  <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                    {item.badgeName}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
                <button
                  id={`learn-table-${item.number}-btn`}
                  onClick={() => {
                    sound.playPopSound(1.0);
                    onSelectTable(item.number, 'learn');
                  }}
                  className="flex items-center justify-center gap-1 py-2 px-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-black text-xs rounded-xl border border-indigo-200 transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Aprender</span>
                </button>

                <button
                  id={`practice-table-${item.number}-btn`}
                  onClick={() => {
                    sound.playPopSound(1.2);
                    onSelectTable(item.number, 'practice');
                  }}
                  className="flex items-center justify-center gap-1 py-2 px-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-black text-xs rounded-xl shadow-xs transition-transform hover:scale-[1.02]"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Jugar Reto</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
