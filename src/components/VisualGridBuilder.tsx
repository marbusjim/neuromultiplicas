import React, { useState } from 'react';
import { 
  Sparkles, 
  RotateCw, 
  CheckCircle2, 
  HelpCircle, 
  Award,
  Layers,
  ArrowRight,
  RefreshCw
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/audio';

interface VisualGridBuilderProps {
  onEarnReward: (xp: number, stars: number, gems: number) => void;
}

const ICONS = [
  { id: 'star', label: 'Estrellas', emoji: '⭐' },
  { id: 'apple', label: 'Manzanas', emoji: '🍎' },
  { id: 'gem', label: 'Gemas', emoji: '💎' },
  { id: 'rocket', label: 'Cohetes', emoji: '🚀' },
  { id: 'heart', label: 'Corazones', emoji: '💖' },
  { id: 'cookie', label: 'Galletas', emoji: '🍪' }
];

export const VisualGridBuilder: React.FC<VisualGridBuilderProps> = ({ onEarnReward }) => {
  const [rows, setRows] = useState<number>(3);
  const [cols, setCols] = useState<number>(4);
  const [selectedIcon, setSelectedIcon] = useState<string>('⭐');
  const [tappedCells, setTappedCells] = useState<Record<string, boolean>>({});
  const [activeChallenge, setActiveChallenge] = useState<{ targetRows: number; targetCols: number; targetResult: number } | null>({
    targetRows: 4,
    targetCols: 5,
    targetResult: 20
  });
  const [challengeCompleted, setChallengeCompleted] = useState<boolean>(false);

  const total = rows * cols;

  const handleCellClick = (r: number, c: number) => {
    const key = `${r}-${c}`;
    sound.playPopSound(0.8 + ((r * cols + c) % 12) * 0.05);
    setTappedCells(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSwap = () => {
    sound.playPopSound(1.2);
    setRows(cols);
    setCols(rows);
    setTappedCells({});
  };

  const newChallenge = () => {
    const r = Math.floor(Math.random() * 8) + 2; // 2 to 9
    const c = Math.floor(Math.random() * 8) + 2;
    setActiveChallenge({
      targetRows: r,
      targetCols: c,
      targetResult: r * c
    });
    setChallengeCompleted(false);
  };

  const checkChallenge = () => {
    if (!activeChallenge) return;
    if (rows === activeChallenge.targetRows && cols === activeChallenge.targetCols) {
      sound.playVictoryFanfare();
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      setChallengeCompleted(true);
      onEarnReward(30, 1, 5);
      sound.speak(`¡Excelente! ${rows} por ${cols} es igual a ${total}.`);
    } else if (rows === activeChallenge.targetCols && cols === activeChallenge.targetRows) {
      sound.playVictoryFanfare();
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      setChallengeCompleted(true);
      onEarnReward(35, 1, 5);
      sound.speak(`¡Genial! Usaste la propiedad conmutativa: ${rows} por ${cols} también da ${total}.`);
    } else {
      sound.playIncorrectSound();
      sound.speak(`Casi. Ajusta las filas y columnas para que den ${activeChallenge.targetRows} por ${activeChallenge.targetCols}.`);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header Info */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-purple-200 text-xs font-bold uppercase tracking-wider mb-1">
              <Layers className="w-4 h-4 text-amber-300" />
              Neuro-Taller de Memoria Visual
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">
              El Constructor de Matrices
            </h2>
            <p className="text-purple-100 text-sm mt-1 max-w-xl">
              Tu cerebro recuerda mejor los números cuando los ve como bloques espaciales. ¡Toca las celdas y observa cómo se forma el producto!
            </p>
          </div>

          {/* Quick Stats Box */}
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center min-w-[170px]">
            <div className="text-xs text-purple-200 font-bold uppercase">Resultado Visual</div>
            <div className="text-3xl sm:text-4xl font-black text-amber-300 tracking-tight">
              {rows} × {cols} = {total}
            </div>
            <div className="text-[11px] text-white/80 mt-0.5">
              {rows} filas de {cols}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Controls & Visual Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Sidebar */}
        <div className="bg-white rounded-3xl p-5 border border-indigo-100 shadow-sm space-y-5">
          <div>
            <h3 className="text-base font-black text-indigo-950 mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600" />
              Ajusta las Dimensiones
            </h3>

            {/* Rows Slider & Buttons */}
            <div className="space-y-2 mb-4 bg-purple-50/70 p-3 rounded-2xl border border-purple-100">
              <div className="flex items-center justify-between text-xs font-bold text-purple-900">
                <span>Filas (Hileras horizontales):</span>
                <span className="text-base font-black text-purple-700 bg-white px-2 py-0.5 rounded-lg border border-purple-200">
                  {rows}
                </span>
              </div>
              <input
                id="rows-slider"
                type="range"
                min="1"
                max="10"
                value={rows}
                onChange={(e) => {
                  sound.playPopSound(0.9);
                  setRows(Number(e.target.value));
                  setTappedCells({});
                }}
                className="w-full accent-purple-600 cursor-pointer"
              />
              <div className="flex justify-between gap-1">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                  <button
                    key={n}
                    onClick={() => {
                      sound.playPopSound(0.9);
                      setRows(n);
                      setTappedCells({});
                    }}
                    className={`text-[10px] font-extrabold w-6 h-6 rounded-md transition-colors ${
                      rows === n ? 'bg-purple-600 text-white' : 'bg-white text-purple-700 border border-purple-200'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Cols Slider & Buttons */}
            <div className="space-y-2 mb-4 bg-blue-50/70 p-3 rounded-2xl border border-blue-100">
              <div className="flex items-center justify-between text-xs font-bold text-blue-900">
                <span>Columnas (Elementos por fila):</span>
                <span className="text-base font-black text-blue-700 bg-white px-2 py-0.5 rounded-lg border border-blue-200">
                  {cols}
                </span>
              </div>
              <input
                id="cols-slider"
                type="range"
                min="1"
                max="10"
                value={cols}
                onChange={(e) => {
                  sound.playPopSound(1.1);
                  setCols(Number(e.target.value));
                  setTappedCells({});
                }}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between gap-1">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                  <button
                    key={n}
                    onClick={() => {
                      sound.playPopSound(1.1);
                      setCols(n);
                      setTappedCells({});
                    }}
                    className={`text-[10px] font-extrabold w-6 h-6 rounded-md transition-colors ${
                      cols === n ? 'bg-blue-600 text-white' : 'bg-white text-blue-700 border border-blue-200'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Commutative Flip Button */}
            <button
              id="flip-matrix-btn"
              onClick={handleSwap}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-xs transition-transform hover:scale-[1.02]"
            >
              <RotateCw className="w-4 h-4" />
              <span>Girar Matriz ({cols} × {rows} = {total})</span>
            </button>
          </div>

          {/* Theme Icon selector */}
          <div>
            <div className="text-xs font-bold text-slate-700 mb-2">Elige tus objetos visuales:</div>
            <div className="grid grid-cols-3 gap-2">
              {ICONS.map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    sound.playPopSound(1.3);
                    setSelectedIcon(item.emoji);
                  }}
                  className={`p-2 rounded-xl text-center border text-sm font-bold flex flex-col items-center gap-1 transition-all ${
                    selectedIcon === item.emoji 
                      ? 'border-purple-500 bg-purple-50 text-purple-900 shadow-xs' 
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span className="text-xl">{item.emoji}</span>
                  <span className="text-[10px]">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Grid Stage */}
        <div className="lg:col-span-2 bg-slate-50 border-2 border-indigo-100 rounded-3xl p-5 flex flex-col justify-between shadow-xs">
          {/* Top Formula Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-white rounded-2xl border border-indigo-100 shadow-2xs mb-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-purple-800 bg-purple-100 px-2.5 py-1 rounded-lg">
                Suma Repetida:
              </span>
              <span className="text-xs font-bold text-slate-700">
                {Array.from({ length: rows }, () => cols).join(' + ')} = <strong className="text-purple-700">{total}</strong>
              </span>
            </div>
            <button
              onClick={() => sound.speak(`${rows} veces ${cols} es igual a ${total}`)}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline"
            >
              🔊 Escuchar fórmula
            </button>
          </div>

          {/* Grid Canvas */}
          <div className="flex-1 flex items-center justify-center min-h-[300px] p-2 sm:p-4 overflow-auto">
            <div 
              className="grid gap-2 sm:gap-3 p-4 bg-white rounded-3xl border-2 border-purple-200/80 shadow-md transition-all"
              style={{
                gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
                gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`
              }}
            >
              {Array.from({ length: rows }).map((_, rIdx) => (
                <React.Fragment key={`row-${rIdx}`}>
                  {Array.from({ length: cols }).map((_, cIdx) => {
                    const isTapped = tappedCells[`${rIdx}-${cIdx}`];
                    return (
                      <button
                        key={`cell-${rIdx}-${cIdx}`}
                        onClick={() => handleCellClick(rIdx, cIdx)}
                        className={`w-9 h-9 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center text-xl sm:text-2xl transition-all select-none ${
                          isTapped
                            ? 'bg-amber-300 scale-110 rotate-6 shadow-md border-2 border-amber-500'
                            : 'bg-indigo-50/80 hover:bg-indigo-100 hover:scale-105 border border-indigo-200'
                        }`}
                        title={`Fila ${rIdx + 1}, Columna ${cIdx + 1}`}
                      >
                        {selectedIcon}
                      </button>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Explanation Footer */}
          <div className="mt-4 p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-emerald-900 font-medium">
              <strong className="text-emerald-950 font-black">Principio de Neuro-Memoria Espacial: </strong>
              Al asociar la multiplicación con un rectángulo ({rows} × {cols}), tu cerebro activa la corteza parietal dedicada a la geometría y el cálculo mental. ¡Toca cada icono para contarlos!
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Challenge Card */}
      {activeChallenge && (
        <div className="bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 border-2 border-amber-300 rounded-3xl p-5 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-white flex items-center justify-center text-2xl shadow-sm">
                🎯
              </div>
              <div>
                <span className="text-xs font-black text-amber-800 uppercase tracking-wide">
                  Reto de la Matriz
                </span>
                <h4 className="text-lg font-black text-slate-900">
                  ¡Construye una matriz de {activeChallenge.targetRows} × {activeChallenge.targetCols} para obtener {activeChallenge.targetResult}!
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={newChallenge}
                className="p-2.5 bg-white border border-amber-300 hover:bg-amber-100 text-amber-800 font-bold rounded-2xl text-xs transition-colors flex items-center gap-1"
                title="Generar otro reto"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Otro reto</span>
              </button>

              <button
                id="check-challenge-btn"
                onClick={checkChallenge}
                disabled={challengeCompleted}
                className={`px-5 py-2.5 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md ${
                  challengeCompleted
                    ? 'bg-emerald-600 text-white cursor-default'
                    : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white hover:scale-105'
                }`}
              >
                {challengeCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>¡Completado! (+30 XP)</span>
                  </>
                ) : (
                  <>
                    <Award className="w-4 h-4" />
                    <span>¡Verificar Matriz!</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
