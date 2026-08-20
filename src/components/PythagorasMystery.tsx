import React, { useState } from 'react';
import { 
  Brain, 
  Sparkles, 
  Eye, 
  HelpCircle, 
  CheckCircle2, 
  Award,
  Layers,
  Search
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/audio';

interface PythagorasMysteryProps {
  onEarnReward: (xp: number, stars: number, gems: number) => void;
}

type PatternMode = 'free' | 'symmetry' | 'squares' | 'even-odd' | 'detective';

export const PythagorasMystery: React.FC<PythagorasMysteryProps> = ({ onEarnReward }) => {
  const [size, setSize] = useState<number>(10); // 10x10 or 12x12
  const [activeMode, setActiveMode] = useState<PatternMode>('symmetry');
  const [hoveredCell, setHoveredCell] = useState<{ r: number; c: number } | null>(null);
  const [selectedCell, setSelectedCell] = useState<{ r: number; c: number } | null>({ r: 6, c: 7 });

  // Detective Mini Game State
  const [detectiveTarget, setDetectiveTarget] = useState<{ r: number; c: number; value: number } | null>({
    r: 8,
    c: 7,
    value: 56
  });
  const [detectiveFound, setDetectiveFound] = useState<boolean>(false);

  const handleCellClick = (r: number, c: number) => {
    sound.playPopSound(0.8 + ((r + c) % 12) * 0.05);
    setSelectedCell({ r, c });

    if (activeMode === 'detective' && detectiveTarget && !detectiveFound) {
      if (r === detectiveTarget.r && c === detectiveTarget.c) {
        sound.playVictoryFanfare();
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
        setDetectiveFound(true);
        onEarnReward(40, 1, 5);
        sound.speak(`¡Excelente detective! Encontraste ${r} por ${c} igual a ${detectiveTarget.value}.`);
      } else if (r === detectiveTarget.c && c === detectiveTarget.r) {
        sound.playVictoryFanfare();
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
        setDetectiveFound(true);
        onEarnReward(40, 1, 5);
        sound.speak(`¡Genial! Usaste la celda simétrica: ${r} por ${c} también es ${detectiveTarget.value}.`);
      } else {
        sound.playIncorrectSound();
      }
    } else {
      sound.speak(`${r} por ${c} es igual a ${r * c}`);
    }
  };

  const newDetectiveTarget = () => {
    const r = Math.floor(Math.random() * (size - 1)) + 2;
    const c = Math.floor(Math.random() * (size - 1)) + 2;
    setDetectiveTarget({ r, c, value: r * c });
    setDetectiveFound(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 via-emerald-600 to-indigo-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-teal-200 text-xs font-bold uppercase tracking-wider mb-1">
              <Brain className="w-4 h-4 text-amber-300" />
              La Tabla Pitagórica de los Secretos
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">
              El Mapa Secreto de las Matemáticas
            </h2>
            <p className="text-teal-100 text-sm mt-1 max-w-xl">
              Descubre cómo todos los números están conectados por simetrías y patrones geométricos asombrosos.
            </p>
          </div>

          {/* Size & Active Inspector */}
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-3 sm:p-4 border border-white/20 text-center min-w-[170px]">
            <div className="text-[10px] text-teal-200 font-bold uppercase">Celda Seleccionada</div>
            {selectedCell ? (
              <>
                <div className="text-2xl sm:text-3xl font-black text-amber-300">
                  {selectedCell.r} × {selectedCell.c} = {selectedCell.r * selectedCell.c}
                </div>
                <div className="text-[10px] text-white/80 mt-0.5">
                  Simétrico: {selectedCell.c} × {selectedCell.r} = {selectedCell.r * selectedCell.c}
                </div>
              </>
            ) : (
              <div className="text-sm font-bold text-white">Toca una celda</div>
            )}
          </div>
        </div>
      </div>

      {/* Pattern Selector Modes */}
      <div className="flex flex-wrap items-center justify-center gap-2 bg-white p-3 rounded-2xl border border-indigo-100 shadow-xs">
        <button
          onClick={() => setActiveMode('symmetry')}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
            activeMode === 'symmetry'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-100 text-slate-700 hover:bg-indigo-50'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Espejo y Simetría (4×7 = 7×4)</span>
        </button>

        <button
          onClick={() => setActiveMode('squares')}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
            activeMode === 'squares'
              ? 'bg-amber-500 text-white shadow-md'
              : 'bg-slate-100 text-slate-700 hover:bg-amber-50'
          }`}
        >
          <span>⬛ Diagonal de Cuadrados (N×N)</span>
        </button>

        <button
          onClick={() => setActiveMode('even-odd')}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
            activeMode === 'even-odd'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'bg-slate-100 text-slate-700 hover:bg-emerald-50'
          }`}
        >
          <span>🎨 Mapa Pares / Impares</span>
        </button>

        <button
          onClick={() => {
            setActiveMode('detective');
            newDetectiveTarget();
          }}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
            activeMode === 'detective'
              ? 'bg-purple-600 text-white shadow-md'
              : 'bg-slate-100 text-slate-700 hover:bg-purple-50'
          }`}
        >
          <Search className="w-4 h-4 text-pink-300" />
          <span>Juego Detective de Celdas</span>
        </button>
      </div>

      {/* Detective Mission Banner */}
      {activeMode === 'detective' && detectiveTarget && (
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-300 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🕵️‍♂️</span>
            <div>
              <div className="text-xs font-black text-purple-800 uppercase">Misión de Detective</div>
              <div className="text-base font-black text-slate-900">
                ¡Encuentra en la tabla la celda donde el resultado sea <span className="text-purple-600 text-xl font-black">{detectiveTarget.value}</span> ({detectiveTarget.r} × {detectiveTarget.c})!
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {detectiveFound && (
              <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-3 py-1.5 rounded-xl flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> ¡Encontrado!
              </span>
            )}
            <button
              onClick={newDetectiveTarget}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-xs"
            >
              Nuevo Objetivo
            </button>
          </div>
        </div>
      )}

      {/* The Pythagorean Grid */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-indigo-100 shadow-md overflow-x-auto">
        <div className="inline-block min-w-full">
          <table className="w-full border-collapse text-center select-none">
            <thead>
              <tr>
                <th className="p-1.5 sm:p-2.5 font-black text-xs text-indigo-900 bg-indigo-100 rounded-tl-2xl">
                  ×
                </th>
                {Array.from({ length: size }, (_, i) => i + 1).map((col) => (
                  <th
                    key={`th-col-${col}`}
                    className={`p-1.5 sm:p-2 text-xs sm:text-sm font-black text-indigo-900 ${
                      selectedCell?.c === col ? 'bg-indigo-200' : 'bg-indigo-50'
                    }`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: size }, (_, i) => i + 1).map((row) => (
                <tr key={`tr-row-${row}`}>
                  {/* Row Header */}
                  <th
                    className={`p-1.5 sm:p-2 text-xs sm:text-sm font-black text-indigo-900 ${
                      selectedCell?.r === row ? 'bg-indigo-200' : 'bg-indigo-50'
                    }`}
                  >
                    {row}
                  </th>

                  {/* Row Cells */}
                  {Array.from({ length: size }, (_, j) => j + 1).map((col) => {
                    const product = row * col;
                    const isSquare = row === col;
                    const isEven = product % 2 === 0;
                    const isSelected = selectedCell?.r === row && selectedCell?.c === col;
                    const isMirror = selectedCell?.r === col && selectedCell?.c === row && !isSquare;
                    const isHovered = hoveredCell?.r === row && hoveredCell?.c === col;
                    const isHoveredMirror = hoveredCell?.r === col && hoveredCell?.c === row;

                    // Compute cell styling based on active pattern mode
                    let cellBg = 'bg-white hover:bg-indigo-50 text-slate-800';

                    if (activeMode === 'squares') {
                      if (isSquare) {
                        cellBg = 'bg-amber-400 font-black text-amber-950 shadow-xs ring-2 ring-amber-500 scale-105';
                      } else {
                        cellBg = 'bg-slate-50/70 text-slate-400';
                      }
                    } else if (activeMode === 'even-odd') {
                      if (isEven) {
                        cellBg = 'bg-cyan-100 font-bold text-cyan-900';
                      } else {
                        cellBg = 'bg-pink-200 font-black text-pink-900';
                      }
                    } else if (activeMode === 'symmetry') {
                      if (isSelected) {
                        cellBg = 'bg-indigo-600 font-black text-white scale-110 shadow-md ring-2 ring-indigo-300';
                      } else if (isMirror) {
                        cellBg = 'bg-purple-500 font-black text-white scale-105 shadow-xs ring-2 ring-purple-300';
                      } else if (isHovered || isHoveredMirror) {
                        cellBg = 'bg-indigo-100 text-indigo-900 font-bold';
                      }
                    }

                    return (
                      <td key={`cell-${row}-${col}`} className="p-0.5 sm:p-1">
                        <button
                          onClick={() => handleCellClick(row, col)}
                          onMouseEnter={() => setHoveredCell({ r: row, c: col })}
                          onMouseLeave={() => setHoveredCell(null)}
                          className={`w-8 h-8 sm:w-11 sm:h-11 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center transition-all ${cellBg}`}
                          title={`${row} × ${col} = ${product}`}
                        >
                          {product}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pattern Explanation Footer */}
        <div className="mt-5 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-700 leading-relaxed">
          {activeMode === 'symmetry' && (
            <p>
              🌟 <strong>El Espejo Mágico de la Conmutatividad:</strong> Observa cómo la tabla es exactamente igual a ambos lados de la diagonal. Al tocar <strong className="text-indigo-600">{selectedCell?.r} × {selectedCell?.c}</strong> ({selectedCell ? selectedCell.r * selectedCell.c : 0}), su gemelo en el espejo <strong className="text-purple-600">{selectedCell?.c} × {selectedCell?.r}</strong> da el mismo resultado exacto.
            </p>
          )}
          {activeMode === 'squares' && (
            <p>
              ⬛ <strong>La Diagonal de Números Cuadrados:</strong> Esta línea dorada representa multiplicar un número por sí mismo (1×1=1, 2×2=4, 3×3=9, 4×4=16...). ¡Se llaman "cuadrados" porque forman un cuadrado perfecto geométrico en el espacio!
            </p>
          )}
          {activeMode === 'even-odd' && (
            <p>
              🎨 <strong>El 75% es Par:</strong> Las celdas celestes son números pares y las rosas son impares. ¡Observa que para obtener un impar (rosa) necesitas multiplicar dos números impares obligatoriamente!
            </p>
          )}
          {activeMode === 'detective' && (
            <p>
              🕵️‍♂️ <strong>Truco de Búsqueda:</strong> Si buscas un resultado como {detectiveTarget?.value}, recuerda qué números multiplicados dan esa cifra o busca en las filas de las tablas que ya dominas.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
