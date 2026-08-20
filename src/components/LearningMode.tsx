import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Sparkles, 
  Lightbulb, 
  Music, 
  CheckCircle2, 
  XCircle, 
  Volume2, 
  Star, 
  Award, 
  ChevronRight,
  Layers,
  HelpCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { MULTIPLICATION_TABLES } from '../data/multiplicationData';
import { sound } from '../utils/audio';

interface LearningModeProps {
  tableNumber: number;
  initialStep?: 'learn' | 'practice';
  onBack: () => void;
  onFinishPractice: (tableNum: number, correctCount: number, totalCount: number, timeSpentSec: number, weakList: number[]) => void;
}

export const LearningMode: React.FC<LearningModeProps> = ({
  tableNumber,
  initialStep = 'learn',
  onBack,
  onFinishPractice
}) => {
  const table = MULTIPLICATION_TABLES[tableNumber] || MULTIPLICATION_TABLES[1];
  const [activeTab, setActiveTab] = useState<'visual' | 'neuro' | 'song' | 'quiz'>(
    initialStep === 'practice' ? 'quiz' : 'visual'
  );

  // Quiz state
  const [quizQuestions, setQuizQuestions] = useState(() => {
    // Generate 6 questions for this table
    const multipliers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    const shuffled = [...multipliers].sort(() => 0.5 - Math.random()).slice(0, 6);
    return shuffled.map(m => {
      const correct = tableNumber * m;
      const wrong1 = correct + (Math.random() > 0.5 ? tableNumber : -tableNumber || 2);
      const wrong2 = correct + (Math.random() > 0.5 ? 2 : -3);
      const wrong3 = correct + (Math.random() > 0.5 ? 5 : -4);
      const options = Array.from(new Set([correct, wrong1, wrong2, wrong3]))
        .filter(n => n > 0 && n !== correct)
        .slice(0, 3);
      options.push(correct);
      options.sort(() => 0.5 - Math.random());

      return {
        multiplier: m,
        correct,
        options
      };
    });
  });

  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [weakMultipliers, setWeakMultipliers] = useState<number[]>([]);
  const [quizStartTime] = useState(Date.now());
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQ = quizQuestions[currentQIndex];

  const handleSelectOption = (opt: number) => {
    if (isAnswered) return;
    setSelectedOption(opt);
    setIsAnswered(true);

    const isCorrect = opt === currentQ.correct;
    if (isCorrect) {
      sound.playCorrectSound();
      setCorrectCount(prev => prev + 1);
      sound.speak(`¡Correcto! ${tableNumber} por ${currentQ.multiplier} es igual a ${currentQ.correct}`);
    } else {
      sound.playIncorrectSound();
      setWeakMultipliers(prev => [...prev, currentQ.multiplier]);
      sound.speak(`Casi. ${tableNumber} por ${currentQ.multiplier} es ${currentQ.correct}. ¡Recuérdalo!`);
    }
  };

  const handleNextQuestion = () => {
    if (currentQIndex < quizQuestions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Quiz complete!
      const timeSpent = Math.max(10, Math.round((Date.now() - quizStartTime) / 1000));
      setQuizFinished(true);
      sound.playVictoryFanfare();
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
      onFinishPractice(tableNumber, correctCount + (selectedOption === currentQ.correct ? 1 : 0), quizQuestions.length, timeSpent, weakMultipliers);
    }
  };

  const handlePlaySong = () => {
    sound.speak(`${table.songLyric.verse}. ${table.songLyric.rhyme}`);
    // Play a rhythm sequence with synth
    sound.playBeatNote(440, 0.2);
    setTimeout(() => sound.playBeatNote(554.37, 0.2), 300);
    setTimeout(() => sound.playBeatNote(659.25, 0.3), 600);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Top Header Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-3xl border border-indigo-100 shadow-xs">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-black text-xs transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al Mapa</span>
        </button>

        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${table.bgGradient} text-white font-black text-lg flex items-center justify-center shadow-xs`}>
            {table.number}
          </div>
          <div>
            <h2 className="text-base font-black text-slate-900 leading-tight">
              {table.title}
            </h2>
            <span className="text-xs font-bold text-indigo-600">{table.badgeName}</span>
          </div>
        </div>

        {/* Tab Switching Buttons */}
        <div className="flex items-center gap-1 bg-indigo-50/80 p-1 rounded-2xl border border-indigo-100">
          <button
            onClick={() => setActiveTab('visual')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1 transition-all ${
              activeTab === 'visual' ? 'bg-white text-indigo-900 shadow-xs' : 'text-slate-600 hover:text-indigo-700'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-indigo-600" />
            <span>Visual</span>
          </button>

          <button
            onClick={() => setActiveTab('neuro')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1 transition-all ${
              activeTab === 'neuro' ? 'bg-white text-indigo-900 shadow-xs' : 'text-slate-600 hover:text-indigo-700'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            <span>Truco Neuro</span>
          </button>

          <button
            onClick={() => setActiveTab('song')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1 transition-all ${
              activeTab === 'song' ? 'bg-white text-indigo-900 shadow-xs' : 'text-slate-600 hover:text-indigo-700'
            }`}
          >
            <Music className="w-3.5 h-3.5 text-purple-600" />
            <span>Canción</span>
          </button>

          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1 transition-all ${
              activeTab === 'quiz' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-indigo-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Práctica</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Visual Memory Table */}
      {activeTab === 'visual' && (
        <div className="space-y-4">
          <div className="p-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-3xl shadow-md">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-200 uppercase mb-1">
              <Layers className="w-4 h-4" />
              Exploración de Memoria Visual
            </div>
            <h3 className="text-xl font-black">Visualiza los grupos de {table.number}</h3>
            <p className="text-xs text-indigo-100 mt-0.5">
              Toca cada tarjeta para escucharla en voz alta y ver la representación visual de objetos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {table.items.map((it) => (
              <button
                key={it.multiplier}
                onClick={() => {
                  sound.playPopSound(1 + it.multiplier * 0.05);
                  sound.speak(`${table.number} por ${it.multiplier} es igual a ${it.result}`);
                }}
                className="group p-4 bg-white border-2 border-indigo-100 hover:border-indigo-400 rounded-3xl shadow-xs hover:shadow-md transition-all text-left flex flex-col justify-between hover:scale-[1.02]"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-base font-black text-indigo-950">
                    {table.number} × {it.multiplier} = <span className="text-indigo-600 text-lg font-black">{it.result}</span>
                  </span>
                  <span className="text-xs text-slate-400 group-hover:text-indigo-600 font-bold flex items-center gap-1">
                    <Volume2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="p-2.5 bg-indigo-50/70 rounded-2xl flex flex-wrap gap-1 items-center justify-center text-lg min-h-[44px]">
                  {Array.from({ length: it.multiplier }).map((_, i) => (
                    <span key={i} className="animate-pulse" title={`Grupo ${i + 1}`}>
                      {it.visualGroup}
                    </span>
                  ))}
                </div>

                <div className="text-[11px] text-slate-500 font-medium text-center mt-2">
                  {it.visualDescription}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Neuroscience Hack */}
      {activeTab === 'neuro' && (
        <div className="bg-white rounded-3xl p-6 border-2 border-amber-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-amber-400 text-white flex items-center justify-center text-3xl shadow-md">
              💡
            </div>
            <div>
              <span className="text-xs font-black text-amber-700 uppercase tracking-wide">
                Atajo Neurocognitivo
              </span>
              <h3 className="text-2xl font-black text-slate-900">
                {table.neuroTrick.title}
              </h3>
            </div>
          </div>

          <div className="p-5 bg-amber-50/80 rounded-2xl border border-amber-200 space-y-3">
            <p className="text-base font-bold text-amber-950 leading-relaxed">
              {table.neuroTrick.description}
            </p>
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-900 bg-white/80 p-3 rounded-xl border border-amber-200">
              <span className="text-xl">👁️</span>
              <span><strong>Pista Visual: </strong>{table.neuroTrick.visualHint}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
              <h4 className="text-sm font-black text-indigo-900 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                ¿Por qué funciona en tu cerebro?
              </h4>
              <p className="text-xs text-indigo-800 leading-relaxed font-medium">
                La memoria de trabajo humana solo retiene de 4 a 7 elementos a la vez. Cuando usas un patrón lógico (como dobles o simetría), tu cerebro comprime la información y la almacena en la memoria a largo plazo sin esfuerzo de memorización forzada.
              </p>
            </div>

            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
              <h4 className="text-sm font-black text-emerald-900 mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Ley de la Conmutatividad
              </h4>
              <p className="text-xs text-emerald-800 leading-relaxed font-medium">
                ¡Recuerda siempre que <strong>{table.number} × 7</strong> es exactamente igual a <strong>7 × {table.number}</strong>! Al aprender la mitad de las tablas, ¡ya dominas el doble de multiplicaciones automáticamente!
              </p>
            </div>
          </div>

          <button
            onClick={() => sound.speak(`${table.neuroTrick.title}. ${table.neuroTrick.description}`)}
            className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black text-sm rounded-2xl shadow-md flex items-center justify-center gap-2"
          >
            <Volume2 className="w-4 h-4" />
            <span>Escuchar Explicación Completa del Sabio Búho</span>
          </button>
        </div>
      )}

      {/* Tab 3: Rhythm & Song */}
      {activeTab === 'song' && (
        <div className="bg-white rounded-3xl p-6 border-2 border-purple-200 shadow-sm space-y-6 text-center">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-purple-500 to-pink-500 text-white flex items-center justify-center text-3xl mx-auto shadow-md">
            🎵
          </div>

          <div>
            <span className="text-xs font-black text-purple-700 uppercase tracking-wider">
              Ritmo y Rima Mnemotécnica
            </span>
            <h3 className="text-2xl font-black text-slate-900 mt-1">
              La Canción del {table.number}
            </h3>
          </div>

          <div className="p-6 bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 rounded-3xl border-2 border-purple-200 max-w-lg mx-auto shadow-inner space-y-3">
            <p className="text-lg font-black text-purple-950 whitespace-pre-line leading-relaxed">
              "{table.songLyric.verse}"
            </p>
            <div className="p-3 bg-white/90 rounded-2xl border border-purple-200 text-sm font-extrabold text-pink-600">
              🌟 {table.songLyric.rhyme}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handlePlaySong}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-black text-sm rounded-2xl shadow-md flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <Volume2 className="w-5 h-5" />
              <span>Cantar y Reproducir Canción</span>
            </button>
          </div>
        </div>
      )}

      {/* Tab 4: Active Practice Quiz */}
      {activeTab === 'quiz' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-indigo-200 shadow-md space-y-6">
          {!quizFinished ? (
            <>
              {/* Progress bar */}
              <div className="flex items-center justify-between text-xs font-black text-indigo-900 mb-2">
                <span>Pregunta {currentQIndex + 1} de {quizQuestions.length}</span>
                <span className="text-emerald-600">Correctas: {correctCount}</span>
              </div>
              <div className="w-full h-3 bg-indigo-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-300"
                  style={{ width: `${((currentQIndex + 1) / quizQuestions.length) * 100}%` }}
                />
              </div>

              {/* Question Card */}
              <div className="py-8 px-4 bg-gradient-to-tr from-indigo-50 via-purple-50 to-pink-50 rounded-3xl border-2 border-indigo-200 text-center space-y-3">
                <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                  Calcula el producto visual
                </div>
                <div className="text-4xl sm:text-5xl font-black text-indigo-950 tracking-tight">
                  {table.number} × {currentQ.multiplier} = ?
                </div>

                <div className="flex justify-center gap-1 text-2xl pt-2">
                  {Array.from({ length: Math.min(currentQ.multiplier, 8) }).map((_, idx) => (
                    <span key={idx} className="animate-bounce" style={{ animationDelay: `${idx * 100}ms` }}>
                      {table.items[0]?.visualGroup || '⭐'}
                    </span>
                  ))}
                  {currentQ.multiplier > 8 && <span className="text-xs self-center font-bold text-indigo-700">+{currentQ.multiplier - 8} más</span>}
                </div>
              </div>

              {/* Multiple Choice Options */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {currentQ.options.map((opt) => {
                  let btnStyle = 'bg-white hover:bg-indigo-50 border-2 border-indigo-200 text-indigo-950';

                  if (isAnswered) {
                    if (opt === currentQ.correct) {
                      btnStyle = 'bg-emerald-500 text-white border-2 border-emerald-600 shadow-md scale-105';
                    } else if (opt === selectedOption) {
                      btnStyle = 'bg-rose-500 text-white border-2 border-rose-600';
                    } else {
                      btnStyle = 'bg-slate-100 text-slate-400 border-2 border-slate-200 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      onClick={() => handleSelectOption(opt)}
                      disabled={isAnswered}
                      className={`p-4 sm:p-5 rounded-2xl font-black text-2xl sm:text-3xl transition-all shadow-xs flex items-center justify-center gap-2 ${btnStyle}`}
                    >
                      {opt}
                      {isAnswered && opt === currentQ.correct && (
                        <CheckCircle2 className="w-6 h-6 text-white ml-2" />
                      )}
                      {isAnswered && opt === selectedOption && opt !== currentQ.correct && (
                        <XCircle className="w-6 h-6 text-white ml-2" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Next Question Button */}
              {isAnswered && (
                <div className="flex justify-end pt-2">
                  <button
                    onClick={handleNextQuestion}
                    className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-black text-sm rounded-2xl shadow-md flex items-center gap-2 hover:scale-105 transition-transform"
                  >
                    <span>{currentQIndex < quizQuestions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Results Screen */
            <div className="text-center py-6 space-y-5">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-amber-400 to-orange-400 text-white flex items-center justify-center text-4xl mx-auto shadow-lg animate-bounce">
                🏆
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                  ¡Práctica Completada con Éxito!
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Has acertado {correctCount} de {quizQuestions.length} multiplicaciones.
                </p>
              </div>

              {/* Stars Earned */}
              <div className="flex justify-center gap-2">
                {[1, 2, 3].map((starIdx) => {
                  const earned = (correctCount / quizQuestions.length) >= (starIdx / 3) * 0.8;
                  return (
                    <Star
                      key={starIdx}
                      className={`w-10 h-10 ${
                        earned ? 'text-amber-400 fill-amber-400 animate-pulse' : 'text-slate-200 fill-slate-100'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl max-w-md mx-auto text-xs font-bold text-emerald-900">
                ⭐ Ganaste +{correctCount * 15} XP y +{Math.max(1, Math.floor(correctCount / 2))} Gemas Mágicas.
              </div>

              <div className="flex justify-center gap-3 pt-2">
                <button
                  onClick={onBack}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm rounded-2xl shadow-md"
                >
                  Volver al Mapa de Tablas
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
