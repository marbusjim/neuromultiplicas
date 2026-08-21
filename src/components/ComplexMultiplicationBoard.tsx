import React, { useState, useEffect, useRef } from 'react';
import { 
  Calculator, 
  Sparkles, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  Lightbulb, 
  Volume2, 
  Flame,
  Shuffle,
  Eraser,
  HelpCircle,
  Settings2,
  Play,
  ArrowRight,
  Eye,
  Trophy
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/audio';

interface ComplexMultiplicationBoardProps {
  onEarnReward: (xp: number, stars: number, gems: number) => void;
}

export type DifficultyLevel = 'easy_2x1' | 'medium_2x2' | 'medium_3x2' | 'notebook_3x3' | 'hard_4x2' | 'expert_4x3' | 'million_5x2' | 'custom';

interface DifficultyConfig {
  id: DifficultyLevel;
  label: string;
  badge: string;
  topDigits: number;
  bottomDigits: number;
  example: string;
  description: string;
  color: string;
}

const DIFFICULTIES: DifficultyConfig[] = [
  {
    id: 'easy_2x1',
    label: 'Nivel 1: Básico',
    badge: '2 cifras × 1 cifra',
    topDigits: 2,
    bottomDigits: 1,
    example: '48 × 6',
    description: 'Aprende las llevadas iniciales en una sola fila.',
    color: 'from-emerald-500 to-teal-600'
  },
  {
    id: 'medium_2x2',
    label: 'Nivel 2: Dos Cifras',
    badge: '2 cifras × 2 cifras',
    topDigits: 2,
    bottomDigits: 2,
    example: '74 × 23',
    description: 'Dos filas de productos parciales y suma final.',
    color: 'from-blue-500 to-cyan-600'
  },
  {
    id: 'medium_3x2',
    label: 'Nivel 3: Tres Cifras',
    badge: '3 cifras × 2 cifras',
    topDigits: 3,
    bottomDigits: 2,
    example: '346 × 25',
    description: 'Multiplicando de tres cifras con dos productos.',
    color: 'from-indigo-500 to-purple-600'
  },
  {
    id: 'notebook_3x3',
    label: 'Nivel 4: Cuaderno Escolar 📖',
    badge: '3 cifras × 3 cifras',
    topDigits: 3,
    bottomDigits: 3,
    example: '346 × 213',
    description: '¡El ejercicio del cuaderno! 3 productos parciales escalonados.',
    color: 'from-amber-500 to-orange-600'
  },
  {
    id: 'hard_4x2',
    label: 'Nivel 5: Cuatro Cifras',
    badge: '4 cifras × 2 cifras',
    topDigits: 4,
    bottomDigits: 2,
    example: '2,450 × 36',
    description: 'Miles con multiplicador de dos cifras.',
    color: 'from-purple-500 to-pink-600'
  },
  {
    id: 'expert_4x3',
    label: 'Nivel 6: Avanzado',
    badge: '4 cifras × 3 cifras',
    topDigits: 4,
    bottomDigits: 3,
    example: '1,842 × 135',
    description: 'Cuatro cifras por tres con suma de 3 filas.',
    color: 'from-rose-500 to-red-600'
  },
  {
    id: 'million_5x2',
    label: 'Nivel 7: El Millón 🌟',
    badge: '5 cifras × 2 cifras',
    topDigits: 5,
    bottomDigits: 2,
    example: '43,210 × 23',
    description: '¡Supera los 6 dígitos y alcanza el 1,000,000!',
    color: 'from-fuchsia-600 to-rose-600'
  },
  {
    id: 'custom',
    label: 'Personalizado ⚙️',
    badge: 'Crea tu Ejercicio',
    topDigits: 3,
    bottomDigits: 3,
    example: 'Tus Números',
    description: 'Escribe cualquier multiplicando y multiplicador.',
    color: 'from-slate-700 to-indigo-900'
  }
];

export const ComplexMultiplicationBoard: React.FC<ComplexMultiplicationBoardProps> = ({
  onEarnReward
}) => {
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('notebook_3x3');
  const [topNumber, setTopNumber] = useState<number>(346);
  const [bottomNumber, setBottomNumber] = useState<number>(213);
  
  // Custom inputs modal/state
  const [customTopInput, setCustomTopInput] = useState<string>('346');
  const [customBottomInput, setCustomBottomInput] = useState<string>('213');
  const [showCustomModal, setShowCustomModal] = useState<boolean>(false);

  // Active highlighted cell (e.g. "partial-0-col-2" or "final-col-1")
  const [activeCellKey, setActiveCellKey] = useState<string | null>(null);

  // User input cells
  const [userInputs, setUserInputs] = useState<Record<string, string>>({});
  // Carries input cells
  const [userCarries, setUserCarries] = useState<Record<string, string>>({});
  const [showCarriesRow, setShowCarriesRow] = useState<boolean>(true);

  // Status & hints
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [selectedDigitPalette, setSelectedDigitPalette] = useState<string | null>(null);
  const [showAutoSolution, setShowAutoSolution] = useState<boolean>(false);

  // Generate numbers for preset difficulty
  const generateProblem = (diff: DifficultyLevel) => {
    sound.playPopSound(1.0);
    setUserInputs({});
    setUserCarries({});
    setIsCompleted(false);
    setShowAutoSolution(false);
    setActiveCellKey(null);

    let top = 346;
    let bottom = 213;

    if (diff === 'easy_2x1') {
      top = Math.floor(Math.random() * 75) + 15; // 15 to 89
      bottom = Math.floor(Math.random() * 8) + 2; // 2 to 9
    } else if (diff === 'medium_2x2') {
      top = Math.floor(Math.random() * 75) + 20; // 20 to 94
      bottom = Math.floor(Math.random() * 70) + 12; // 12 to 81
    } else if (diff === 'medium_3x2') {
      top = Math.floor(Math.random() * 700) + 125; // 125 to 824
      bottom = Math.floor(Math.random() * 70) + 12; // 12 to 81
    } else if (diff === 'notebook_3x3') {
      // Default to the exact notebook example if first click, otherwise fresh 3x3
      top = Math.random() > 0.4 ? 346 : Math.floor(Math.random() * 600) + 215;
      bottom = top === 346 ? 213 : Math.floor(Math.random() * 600) + 124;
    } else if (diff === 'hard_4x2') {
      top = Math.floor(Math.random() * 6000) + 1200; // 1,200 to 7,199
      bottom = Math.floor(Math.random() * 70) + 14; // 14 to 83
    } else if (diff === 'expert_4x3') {
      top = Math.floor(Math.random() * 5000) + 1250;
      bottom = Math.floor(Math.random() * 300) + 115;
    } else if (diff === 'million_5x2') {
      top = Math.floor(Math.random() * 35000) + 15200; // 15,200 to 50,199
      bottom = Math.floor(Math.random() * 30) + 18; // 18 to 47 -> product up to 1,000,000+
    } else if (diff === 'custom') {
      top = parseInt(customTopInput, 10) || 346;
      bottom = parseInt(customBottomInput, 10) || 213;
    }

    setTopNumber(top);
    setBottomNumber(bottom);
  };

  useEffect(() => {
    generateProblem(difficulty);
  }, [difficulty]);

  // Derived mathematical components
  const topDigits = topNumber.toString().split('').map(Number);
  const bottomDigits = bottomNumber.toString().split('').map(Number);
  const bottomDigitsReversed = [...bottomDigits].reverse(); // units, tens, hundreds

  const partialProducts = bottomDigitsReversed.map((digit) => topNumber * digit);
  const finalProduct = topNumber * bottomNumber;
  const finalProductDigits = finalProduct.toString().split('');

  // Total columns needed for perfect alignment
  const totalCols = Math.max(
    topDigits.length + bottomDigits.length,
    finalProductDigits.length,
    6
  );

  // Return expected digit string for a partial product cell
  // colFromRight: 0 = units column of board, 1 = tens, etc.
  const getExpectedPartialDigit = (rowIdx: number, colFromRight: number): string | null => {
    // If col is before the row shift (e.g. row 1 tens starts at col 1), in Spanish worksheets we leave blank or 0
    if (colFromRight < rowIdx) {
      return null; // Empty slot like in standard Spanish textbooks
    }
    const val = partialProducts[rowIdx];
    const valDigitsReversed = val.toString().split('').reverse();
    const digitIdx = colFromRight - rowIdx;
    if (digitIdx < valDigitsReversed.length) {
      return valDigitsReversed[digitIdx];
    }
    return null;
  };

  // Expected digit for final total sum
  const getExpectedFinalDigit = (colFromRight: number): string | null => {
    const rev = [...finalProductDigits].reverse();
    return colFromRight < rev.length ? rev[colFromRight] : null;
  };

  // Cell key assignment logic
  const handleAssignDigit = (digit: string, cellKey: string) => {
    sound.playPopSound(1.2);
    setUserInputs(prev => {
      const next = { ...prev, [cellKey]: digit };
      checkCompletion(next);
      return next;
    });
  };

  // Check if student completed all expected final and partial digits
  const checkCompletion = (inputs: Record<string, string>) => {
    // 1. Check all partial rows
    for (let r = 0; r < bottomDigitsReversed.length; r++) {
      for (let c = 0; c < totalCols; c++) {
        const expected = getExpectedPartialDigit(r, c);
        if (expected !== null) {
          const key = `partial-${r}-col-${c}`;
          if (inputs[key] !== expected) {
            return; // not yet completed
          }
        }
      }
    }

    // 2. Check final sum
    for (let c = 0; c < totalCols; c++) {
      const expected = getExpectedFinalDigit(c);
      if (expected !== null) {
        const key = `final-col-${c}`;
        if (inputs[key] !== expected) {
          return; // not yet completed
        }
      }
    }

    // If we reach here, EVERYTHING is correct!
    if (!isCompleted) {
      setIsCompleted(true);
      sound.playVictoryFanfare();
      confetti({ particleCount: 120, spread: 90, origin: { y: 0.6 } });
      const xp = difficulty === 'million_5x2' ? 150 : difficulty === 'expert_4x3' ? 100 : 70;
      const gems = difficulty === 'million_5x2' ? 10 : 5;
      onEarnReward(xp, 1, gems);
      sound.speak(`¡Excelente trabajo! Has completado la multiplicación vertical de ${topNumber} por ${bottomNumber} dando ${finalProduct.toLocaleString('es-ES')}.`);
    }
  };

  // Click on a cell to select it
  const handleCellClick = (cellKey: string) => {
    setActiveCellKey(cellKey);
    if (selectedDigitPalette !== null) {
      handleAssignDigit(selectedDigitPalette, cellKey);
    }
  };

  // Drag & drop handlers
  const handleDragStart = (e: React.DragEvent, digit: string) => {
    e.dataTransfer.setData('text/plain', digit);
  };

  const handleDrop = (e: React.DragEvent, cellKey: string) => {
    e.preventDefault();
    const digit = e.dataTransfer.getData('text/plain');
    if (digit && /^[0-9]$/.test(digit)) {
      handleAssignDigit(digit, cellKey);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  // Handle number click on palette
  const handlePaletteNumberClick = (digit: string) => {
    if (activeCellKey) {
      handleAssignDigit(digit, activeCellKey);
    } else {
      setSelectedDigitPalette(digit);
      sound.playPopSound(1.1);
    }
  };

  // Clear active cell
  const handleClearActiveCell = () => {
    if (activeCellKey) {
      sound.playPopSound(0.9);
      setUserInputs(prev => {
        const next = { ...prev };
        delete next[activeCellKey];
        return next;
      });
    }
  };

  // Fill in auto solution for learning
  const handleRevealSolution = () => {
    sound.playPopSound(1.2);
    const solved: Record<string, string> = {};
    for (let r = 0; r < bottomDigitsReversed.length; r++) {
      for (let c = 0; c < totalCols; c++) {
        const exp = getExpectedPartialDigit(r, c);
        if (exp !== null) {
          solved[`partial-${r}-col-${c}`] = exp;
        }
      }
    }
    for (let c = 0; c < totalCols; c++) {
      const exp = getExpectedFinalDigit(c);
      if (exp !== null) {
        solved[`final-col-${c}`] = exp;
      }
    }
    setUserInputs(solved);
    setShowAutoSolution(true);
    setIsCompleted(true);
    sound.speak(`Aquí tienes el desglose paso a paso de la multiplicación.`);
  };

  // Apply custom numbers
  const handleApplyCustomNumbers = (e: React.FormEvent) => {
    e.preventDefault();
    const top = Math.min(Math.max(parseInt(customTopInput, 10) || 12, 2), 999999);
    const bottom = Math.min(Math.max(parseInt(customBottomInput, 10) || 2, 2), 999);
    setTopNumber(top);
    setBottomNumber(bottom);
    setDifficulty('custom');
    setShowCustomModal(false);
    setUserInputs({});
    setUserCarries({});
    setIsCompleted(false);
    setShowAutoSolution(false);
    sound.speak(`Cargando ejercicio personalizado: ${top} por ${bottom}.`);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* 3D Comic Styled Header Matching the Image */}
      <div className="bg-gradient-to-br from-amber-400 via-orange-400 to-amber-500 rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-amber-300 text-center relative overflow-hidden">
        {/* Playful background decorative shapes */}
        <div className="absolute top-2 left-6 text-white/30 text-4xl select-none font-black">×</div>
        <div className="absolute bottom-2 right-8 text-white/30 text-5xl select-none font-black">+</div>
        <div className="absolute top-4 right-16 text-white/30 text-3xl select-none font-black">=</div>

        {/* 3D Stylized Title matching the photo */}
        <h1 
          className="text-4xl sm:text-6xl font-black tracking-wider text-amber-300 uppercase select-none drop-shadow-[0_4px_0_rgba(180,83,9,1)]"
          style={{
            WebkitTextStroke: '2px #78350f',
            textShadow: '3px 3px 0px #b45309, 5px 5px 0px #78350f, 7px 7px 10px rgba(0,0,0,0.3)'
          }}
        >
          MULTIPLICACIÓN
        </h1>
        <p className="text-amber-950 font-extrabold text-xs sm:text-sm mt-2 max-w-xl mx-auto drop-shadow-xs">
          ¡Aprende a resolver multiplicaciones de varias cifras paso a paso exactamente como en tu cuaderno escolar!
        </p>

        {/* Action Controls in Header */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => generateProblem(difficulty)}
            className="px-4 py-2 bg-white hover:bg-amber-50 text-amber-950 font-black text-xs rounded-2xl shadow-md flex items-center gap-1.5 transition-transform hover:scale-105 active:scale-95 border-2 border-amber-600"
          >
            <Shuffle className="w-4 h-4 text-orange-600" />
            <span>Generar Nuevo Problema</span>
          </button>

          <button
            onClick={() => setShowCustomModal(true)}
            className="px-4 py-2 bg-amber-900 hover:bg-amber-950 text-amber-100 font-black text-xs rounded-2xl shadow-md flex items-center gap-1.5 transition-transform hover:scale-105 border-2 border-amber-950"
          >
            <Settings2 className="w-4 h-4 text-amber-300" />
            <span>Personalizar Cifras (hasta 1M)</span>
          </button>

          <button
            onClick={handleRevealSolution}
            className="px-4 py-2 bg-amber-200/80 hover:bg-amber-200 text-amber-900 font-black text-xs rounded-2xl shadow-xs flex items-center gap-1.5 transition-transform hover:scale-105"
          >
            <Eye className="w-4 h-4 text-amber-800" />
            <span>Ver Paso a Paso</span>
          </button>
        </div>
      </div>

      {/* Difficulty Selector Bar */}
      <div className="bg-white rounded-3xl p-4 border-2 border-amber-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black text-slate-800 flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-orange-500" />
            Elige la Dificultad del Ejercicio:
          </span>
          <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
            Objetivo Actual: {topNumber.toLocaleString('es-ES')} × {bottomNumber.toLocaleString('es-ES')}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-2">
          {DIFFICULTIES.map((d) => (
            <button
              key={d.id}
              onClick={() => {
                if (d.id === 'custom') {
                  setShowCustomModal(true);
                } else {
                  setDifficulty(d.id);
                }
              }}
              className={`p-3 rounded-2xl border-2 text-left transition-all relative ${
                difficulty === d.id
                  ? 'border-orange-500 bg-amber-50/90 shadow-md ring-2 ring-orange-300'
                  : 'border-slate-200 hover:border-amber-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900">{d.label}</span>
                {d.id === 'notebook_3x3' && <span className="text-sm">🎯</span>}
                {d.id === 'million_5x2' && <span className="text-sm">🌟</span>}
              </div>
              <div className="text-[10px] font-bold text-orange-600 mt-0.5">{d.badge}</div>
              <div className="text-[10px] text-slate-500 mt-0.5 truncate">Ej: {d.example}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Worksheet */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Number Palette & Assistant */}
        <div className="bg-white rounded-3xl p-5 border-2 border-amber-200 shadow-sm space-y-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-black text-slate-900 mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-orange-500" />
              Paleta de Números (Toca o Arrastra)
            </h3>
            <p className="text-xs text-slate-500 mb-3">
              Selecciona una casilla en el cuaderno y toca el número, o arrastra los números directamente a sus casillas.
            </p>

            {/* Digits 0 to 9 in playful worksheet style */}
            <div className="grid grid-cols-5 gap-2.5">
              {['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  draggable
                  onDragStart={(e) => handleDragStart(e, digit)}
                  onClick={() => handlePaletteNumberClick(digit)}
                  className={`h-12 rounded-2xl font-black text-2xl border-2 transition-all flex items-center justify-center cursor-grab active:cursor-grabbing hover:scale-105 active:scale-95 select-none ${
                    selectedDigitPalette === digit
                      ? 'bg-amber-500 text-white border-amber-600 shadow-md ring-2 ring-amber-300 scale-105'
                      : 'bg-amber-50/80 hover:bg-amber-100 text-amber-950 border-amber-300 shadow-xs'
                  }`}
                  title={`Colocar número ${digit}`}
                >
                  {digit}
                </button>
              ))}
            </div>

            {/* Clear button */}
            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={handleClearActiveCell}
                className="flex-1 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 border border-slate-200 transition-colors"
              >
                <Eraser className="w-4 h-4" />
                <span>Borrar Casilla Activa</span>
              </button>
            </div>
          </div>

          {/* Neuro Step Explanation */}
          <div className="p-4 bg-amber-50/90 rounded-2xl border-2 border-amber-300 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-black text-amber-900 uppercase">
              <Lightbulb className="w-4 h-4 text-orange-600" />
              <span>Reglas del Cuaderno Escolar</span>
            </div>
            <div className="text-xs text-amber-950 font-bold space-y-1 leading-relaxed">
              <p>1. <strong>Fila 1:</strong> Multiplica {topNumber} por las unidades ({bottomDigitsReversed[0]}).</p>
              {bottomDigitsReversed.length > 1 && (
                <p>2. <strong>Fila 2:</strong> Multiplica {topNumber} por las decenas ({bottomDigitsReversed[1]}). ¡Desplaza 1 espacio a la izquierda!</p>
              )}
              {bottomDigitsReversed.length > 2 && (
                <p>3. <strong>Fila 3:</strong> Multiplica {topNumber} por las centenas ({bottomDigitsReversed[2]}). ¡Desplaza 2 espacios a la izquierda!</p>
              )}
              <p>4. <strong>Resultado:</strong> Suma todas las columnas para el gran producto final.</p>
            </div>

            <button
              onClick={() => sound.speak(`Para resolver ${topNumber} por ${bottomNumber}, primero multiplicamos ${topNumber} por ${bottomDigitsReversed[0]}, luego por las siguientes cifras desplazándonos hacia la izquierda y sumamos todo al final.`)}
              className="text-xs font-bold text-orange-800 flex items-center gap-1 hover:underline pt-1"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Escuchar Explicación en Voz Alta</span>
            </button>
          </div>
        </div>

        {/* Center/Right: The Authentic Worksheet Grid (Exact Photo Design) */}
        <div className="lg:col-span-2 bg-white border-4 border-amber-300 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between overflow-x-auto min-h-[460px]">
          {/* Top Status */}
          <div className="flex items-center justify-between border-b-2 border-amber-100 pb-3 mb-4">
            <div className="flex items-center gap-2 text-xs font-black text-amber-900 uppercase tracking-wide">
              <span>Hoja de Cálculo Vertical</span>
              <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full text-[10px]">
                {topDigits.length} × {bottomDigits.length} cifras
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="flex items-center gap-1 text-emerald-600">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Correcto
              </span>
              <span className="flex items-center gap-1 text-rose-600">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> Incorrecto
              </span>
            </div>
          </div>

          {/* THE ARITHMETIC WORKSHEET */}
          <div className="flex flex-col items-end max-w-md mx-auto py-2 space-y-3 select-none">
            {/* Llevadas / Carries (Optional Helper Row) */}
            <div className="flex items-center gap-2 mb-1 opacity-80">
              <span className="text-[10px] font-black text-amber-700 uppercase tracking-widest mr-2">
                Llevadas:
              </span>
              {Array.from({ length: totalCols }).map((_, cIdx) => {
                const colFromRight = totalCols - 1 - cIdx;
                const carryKey = `carry-${colFromRight}`;
                const val = userCarries[carryKey] || '';
                return (
                  <input
                    key={carryKey}
                    type="text"
                    maxLength={1}
                    value={val}
                    onChange={(e) => {
                      const v = e.target.value;
                      setUserCarries(prev => ({ ...prev, [carryKey]: v }));
                    }}
                    placeholder=" "
                    className="w-10 h-8 sm:w-12 sm:h-9 text-center text-xs font-black text-orange-600 bg-amber-50/80 border border-amber-300 rounded-lg outline-none focus:bg-white focus:border-orange-500"
                    title={`Llevada de la columna ${colFromRight + 1}`}
                  />
                );
              })}
            </div>

            {/* Row 1: Top Number (Multiplicando) - Big Bold Dark Charcoal */}
            <div className="flex items-center gap-2">
              <div className="w-8"></div>
              {Array.from({ length: totalCols }).map((_, cIdx) => {
                const colFromRight = totalCols - 1 - cIdx;
                const topDigitIdx = topDigits.length - 1 - colFromRight;
                const digit = topDigitIdx >= 0 && topDigitIdx < topDigits.length ? topDigits[topDigitIdx] : '';

                return (
                  <div
                    key={`top-${cIdx}`}
                    className="w-10 h-14 sm:w-12 sm:h-16 flex items-center justify-center font-black text-3xl sm:text-4xl text-slate-800"
                  >
                    {digit}
                  </div>
                );
              })}
            </div>

            {/* Row 2: Bottom Number (Multiplicador) with Orange '×' Sign */}
            <div className="flex items-center gap-2">
              <div className="w-8 text-3xl sm:text-4xl font-black text-orange-500 flex items-center justify-center">
                ×
              </div>
              {Array.from({ length: totalCols }).map((_, cIdx) => {
                const colFromRight = totalCols - 1 - cIdx;
                const botDigitIdx = bottomDigits.length - 1 - colFromRight;
                const digit = botDigitIdx >= 0 && botDigitIdx < bottomDigits.length ? bottomDigits[botDigitIdx] : '';

                return (
                  <div
                    key={`bot-${cIdx}`}
                    className="w-10 h-14 sm:w-12 sm:h-16 flex items-center justify-center font-black text-3xl sm:text-4xl text-slate-800"
                  >
                    {digit}
                  </div>
                );
              })}
            </div>

            {/* First Solid Orange Horizontal Bar (Matching Photo) */}
            <div className="w-full h-1.5 bg-orange-400 rounded-full my-1" />

            {/* Partial Product Rows in Rounded Yellow/Amber Cards */}
            {bottomDigitsReversed.map((multiplierDigit, rowIdx) => {
              return (
                <div key={`partial-row-${rowIdx}`} className="flex items-center gap-2">
                  <div className="w-8 text-2xl font-black text-orange-500 flex items-center justify-center">
                    {rowIdx === 1 ? '+' : ''}
                  </div>

                  {Array.from({ length: totalCols }).map((_, cIdx) => {
                    const colFromRight = totalCols - 1 - cIdx;
                    const cellKey = `partial-${rowIdx}-col-${colFromRight}`;
                    const expectedDigit = getExpectedPartialDigit(rowIdx, colFromRight);
                    const userVal = userInputs[cellKey] || '';
                    const isCellActive = activeCellKey === cellKey;

                    // If slot is outside valid digits for this row, keep blank
                    if (expectedDigit === null) {
                      return (
                        <div
                          key={cellKey}
                          className="w-10 h-14 sm:w-12 sm:h-16 bg-transparent"
                        />
                      );
                    }

                    // Card style matching the exact yellow/orange outline from photo:
                    // border-2 border-amber-400 bg-white rounded-xl text-orange-500
                    let cardBorderClass = 'border-2 border-amber-400 bg-white text-orange-600 hover:border-amber-500';
                    if (userVal !== '') {
                      if (userVal === expectedDigit) {
                        cardBorderClass = 'border-2 border-emerald-500 bg-emerald-50 text-emerald-700 shadow-xs';
                      } else {
                        cardBorderClass = 'border-2 border-rose-500 bg-rose-50 text-rose-700 shadow-xs animate-shake';
                      }
                    } else if (isCellActive) {
                      cardBorderClass = 'border-2 border-orange-500 bg-amber-50 ring-2 ring-orange-300';
                    }

                    return (
                      <button
                        key={cellKey}
                        onClick={() => handleCellClick(cellKey)}
                        onDrop={(e) => handleDrop(e, cellKey)}
                        onDragOver={handleDragOver}
                        className={`w-10 h-14 sm:w-12 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center font-black text-2xl sm:text-3xl transition-all cursor-pointer shadow-xs hover:scale-105 active:scale-95 ${cardBorderClass}`}
                        title={`Fila parcial ${rowIdx + 1}, columna ${colFromRight + 1}`}
                      >
                        {userVal || (isCellActive ? '?' : '')}
                      </button>
                    );
                  })}
                </div>
              );
            })}

            {/* Second Solid Orange Horizontal Bar (Matching Photo) */}
            <div className="w-full h-1.5 bg-orange-400 rounded-full my-1" />

            {/* Final Product Sum Row (Yellow Rounded Cards) */}
            <div className="flex items-center gap-2">
              <div className="w-8 text-2xl font-black text-emerald-600 flex items-center justify-center">
                =
              </div>

              {Array.from({ length: totalCols }).map((_, cIdx) => {
                const colFromRight = totalCols - 1 - cIdx;
                const cellKey = `final-col-${colFromRight}`;
                const expectedDigit = getExpectedFinalDigit(colFromRight);
                const userVal = userInputs[cellKey] || '';
                const isCellActive = activeCellKey === cellKey;

                if (expectedDigit === null) {
                  return (
                    <div
                      key={cellKey}
                      className="w-10 h-14 sm:w-12 sm:h-16 bg-transparent"
                    />
                  );
                }

                let cardBorderClass = 'border-2 border-amber-400 bg-amber-50/50 text-orange-600';
                if (userVal !== '') {
                  if (userVal === expectedDigit) {
                    cardBorderClass = 'border-2 border-emerald-500 bg-emerald-500 text-white shadow-md';
                  } else {
                    cardBorderClass = 'border-2 border-rose-500 bg-rose-500 text-white shadow-md';
                  }
                } else if (isCellActive) {
                  cardBorderClass = 'border-2 border-orange-500 bg-amber-100 ring-2 ring-orange-300';
                }

                return (
                  <button
                    key={cellKey}
                    onClick={() => handleCellClick(cellKey)}
                    onDrop={(e) => handleDrop(e, cellKey)}
                    onDragOver={handleDragOver}
                    className={`w-10 h-14 sm:w-12 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center font-black text-2xl sm:text-3xl transition-all cursor-pointer shadow-xs hover:scale-105 active:scale-95 ${cardBorderClass}`}
                    title={`Resultado final columna ${colFromRight + 1}`}
                  >
                    {userVal || (isCellActive ? '?' : '')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Victory Banner */}
          {isCompleted && (
            <div className="mt-4 p-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg animate-bounce">
              <div className="flex items-center gap-2">
                <Trophy className="w-7 h-7 text-amber-300" />
                <div>
                  <div className="text-sm font-black">
                    ¡Completado con Éxito! {topNumber.toLocaleString('es-ES')} × {bottomNumber.toLocaleString('es-ES')} = {finalProduct.toLocaleString('es-ES')}
                  </div>
                  <div className="text-xs text-emerald-100">
                    ¡Has dominado el algoritmo de multiplicación vertical escolar!
                  </div>
                </div>
              </div>
              <button
                onClick={() => generateProblem(difficulty)}
                className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black text-xs rounded-xl shadow-xs hover:scale-105 transition-transform shrink-0"
              >
                Siguiente Reto
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Custom Numbers Modal */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border-2 border-amber-300 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-amber-100 pb-3">
              <div className="flex items-center gap-2 text-amber-950 font-black text-lg">
                <Settings2 className="w-5 h-5 text-orange-500" />
                <span>Personalizar Cifras</span>
              </div>
              <button
                onClick={() => setShowCustomModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold p-1"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Escribe cualquier número arriba (hasta 6 cifras para llegar al 1,000,000) y el multiplicador abajo (hasta 3 cifras).
            </p>

            <form onSubmit={handleApplyCustomNumbers} className="space-y-4">
              <div>
                <label className="block text-xs font-black text-slate-800 mb-1">
                  Número Superior (Multiplicando):
                </label>
                <input
                  type="number"
                  min={2}
                  max={999999}
                  value={customTopInput}
                  onChange={(e) => setCustomTopInput(e.target.value)}
                  className="w-full px-4 py-2.5 bg-amber-50/50 border-2 border-amber-300 rounded-xl font-black text-lg text-slate-800 outline-none focus:border-orange-500"
                  placeholder="Ej: 346 o 45230"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-black text-slate-800 mb-1">
                  Número Inferior (Multiplicador):
                </label>
                <input
                  type="number"
                  min={2}
                  max={999}
                  value={customBottomInput}
                  onChange={(e) => setCustomBottomInput(e.target.value)}
                  className="w-full px-4 py-2.5 bg-amber-50/50 border-2 border-amber-300 rounded-xl font-black text-lg text-slate-800 outline-none focus:border-orange-500"
                  placeholder="Ej: 213 o 45"
                  required
                />
              </div>

              {/* Sample Quick Preset: 346 x 213 (from the photo) */}
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-slate-500">¿Quieres el del cuaderno?</span>
                <button
                  type="button"
                  onClick={() => {
                    setCustomTopInput('346');
                    setCustomBottomInput('213');
                  }}
                  className="text-orange-600 font-bold hover:underline"
                >
                  Probar 346 × 213
                </button>
              </div>

              <div className="flex items-center gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowCustomModal(false)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs rounded-xl shadow-md"
                >
                  Cargar Ejercicio
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
