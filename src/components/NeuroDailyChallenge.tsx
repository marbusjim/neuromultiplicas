import React, { useState } from 'react';
import { 
  Sparkles, 
  Flame, 
  CheckCircle2, 
  XCircle, 
  Award, 
  RotateCcw, 
  Brain, 
  Star,
  Timer
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserProgress } from '../types';
import { sound } from '../utils/audio';

interface NeuroDailyChallengeProps {
  progress: UserProgress;
  onCompleteDaily: (correct: number, total: number, timeSec: number) => void;
}

interface Question {
  factorA: number;
  factorB: number;
  correct: number;
  options: number[];
}

export const NeuroDailyChallenge: React.FC<NeuroDailyChallengeProps> = ({
  progress,
  onCompleteDaily
}) => {
  // Find weak multipliers from progress or pick diverse ones (especially tables 6, 7, 8, 9)
  const generateQuestions = (): Question[] => {
    const list: Question[] = [];
    const pool = [
      { a: 7, b: 8 },
      { a: 6, b: 7 },
      { a: 8, b: 9 },
      { a: 4, b: 6 },
      { a: 9, b: 6 },
      { a: 3, b: 8 },
      { a: 8, b: 8 }
    ];

    const chosen = [...pool].sort(() => 0.5 - Math.random()).slice(0, 5);

    chosen.forEach(item => {
      const correct = item.a * item.b;
      const fake1 = correct + (Math.random() > 0.5 ? item.a : -item.b || 4);
      const fake2 = correct + (Math.random() > 0.5 ? 6 : -6);
      const fake3 = correct + (Math.random() > 0.5 ? 10 : -8);

      const opts = Array.from(new Set([correct, fake1, fake2, fake3]))
        .filter(n => n > 0 && n !== correct)
        .slice(0, 3);
      opts.push(correct);
      opts.sort(() => 0.5 - Math.random());

      list.push({
        factorA: item.a,
        factorB: item.b,
        correct,
        options: opts
      });
    });

    return list;
  };

  const [questions, setQuestions] = useState<Question[]>(generateQuestions);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [scoreCorrect, setScoreCorrect] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [startTime] = useState<number>(Date.now());

  const currentQ = questions[currentIdx];

  const handleSelect = (opt: number) => {
    if (isAnswered) return;
    setSelectedOpt(opt);
    setIsAnswered(true);

    if (opt === currentQ.correct) {
      sound.playCorrectSound();
      setScoreCorrect(prev => prev + 1);
      sound.speak(`¡Excelente memoria! ${currentQ.factorA} por ${currentQ.factorB} es ${currentQ.correct}`);
    } else {
      sound.playIncorrectSound();
      sound.speak(`Recuerda: ${currentQ.factorA} por ${currentQ.factorB} da ${currentQ.correct}. ¡Sigue practicando!`);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      const totalTime = Math.max(10, Math.round((Date.now() - startTime) / 1000));
      sound.playVictoryFanfare();
      confetti({ particleCount: 80, spread: 75, origin: { y: 0.6 } });
      onCompleteDaily(scoreCorrect + (selectedOpt === currentQ.correct ? 1 : 0), questions.length, totalTime);
    }
  };

  const resetChallenge = () => {
    setQuestions(generateQuestions());
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScoreCorrect(0);
    setIsFinished(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-rose-200 text-xs font-bold uppercase tracking-wider mb-1">
              <Brain className="w-4 h-4 text-amber-300" />
              Algoritmo de Retención Espaciada
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">
              Neuro-Reto Diario de 5 Minutos
            </h2>
            <p className="text-rose-100 text-sm mt-1">
              Refuerza las multiplicaciones clave para evitar la curva del olvido.
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/20">
            <Flame className="w-5 h-5 text-amber-300 fill-amber-300 animate-pulse" />
            <div className="text-xs font-black text-white">Racha: {progress.streakDays} Días</div>
          </div>
        </div>
      </div>

      {/* Challenge Stage */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-rose-200 shadow-md space-y-6">
        {!isFinished ? (
          <>
            <div className="flex items-center justify-between text-xs font-black text-rose-950 mb-1">
              <span>Misión {currentIdx + 1} de {questions.length}</span>
              <span className="text-emerald-600">Aciertos: {scoreCorrect}</span>
            </div>
            <div className="w-full h-3 bg-rose-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-rose-500 to-purple-600 transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
              />
            </div>

            {/* Question Card */}
            <div className="py-10 px-4 bg-gradient-to-tr from-rose-50 via-pink-50 to-purple-50 rounded-3xl border-2 border-rose-200 text-center space-y-2">
              <span className="text-xs font-black text-rose-700 uppercase tracking-widest">
                Retención Activa
              </span>
              <div className="text-5xl sm:text-6xl font-black text-slate-900 tracking-tight">
                {currentQ.factorA} × {currentQ.factorB} = ?
              </div>
            </div>

            {/* Options */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {currentQ.options.map((opt) => {
                let btnStyle = 'bg-white hover:bg-rose-50 border-2 border-rose-200 text-slate-900';

                if (isAnswered) {
                  if (opt === currentQ.correct) {
                    btnStyle = 'bg-emerald-500 text-white border-2 border-emerald-600 shadow-md scale-105';
                  } else if (opt === selectedOpt) {
                    btnStyle = 'bg-rose-500 text-white border-2 border-rose-600';
                  } else {
                    btnStyle = 'bg-slate-100 text-slate-400 border-2 border-slate-200 opacity-60';
                  }
                }

                return (
                  <button
                    key={opt}
                    onClick={() => handleSelect(opt)}
                    disabled={isAnswered}
                    className={`p-4 sm:p-5 rounded-2xl font-black text-2xl sm:text-3xl transition-all shadow-xs flex items-center justify-center gap-2 ${btnStyle}`}
                  >
                    {opt}
                    {isAnswered && opt === currentQ.correct && (
                      <CheckCircle2 className="w-6 h-6 text-white ml-2" />
                    )}
                    {isAnswered && opt === selectedOpt && opt !== currentQ.correct && (
                      <XCircle className="w-6 h-6 text-white ml-2" />
                    )}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="flex justify-end pt-2">
                <button
                  onClick={handleNext}
                  className="px-6 py-3 bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white font-black text-sm rounded-2xl shadow-md"
                >
                  {currentIdx < questions.length - 1 ? 'Siguiente Pregunta' : 'Completar Reto Diario'}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-6 space-y-5">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-amber-400 to-orange-400 text-white flex items-center justify-center text-4xl mx-auto shadow-lg animate-bounce">
              🔥
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                ¡Reto Diario Completado!
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Obtuviste {scoreCorrect} de {questions.length} respuestas correctas.
              </p>
            </div>

            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl max-w-md mx-auto text-xs font-bold text-amber-900">
              🎉 Tu racha diaria ha aumentado y tus neuronas están más fuertes que nunca.
            </div>

            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={resetChallenge}
                className="px-6 py-3 bg-gradient-to-r from-rose-500 to-purple-600 text-white font-black text-sm rounded-2xl shadow-md flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Practicar de Nuevo</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
