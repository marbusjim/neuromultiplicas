import React, { useState, useEffect } from 'react';
import { 
  Rocket, 
  Sparkles, 
  Shield, 
  Zap, 
  Trophy, 
  RotateCcw, 
  Star,
  CheckCircle2,
  XCircle,
  HelpCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/audio';

interface CosmicRaceGameProps {
  onEarnReward: (xp: number, stars: number, gems: number) => void;
}

interface CosmicQuestion {
  factorA: number;
  factorB: number;
  correct: number;
  options: number[];
}

export const CosmicRaceGame: React.FC<CosmicRaceGameProps> = ({ onEarnReward }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [shields, setShields] = useState<number>(3);
  const [distanceKm, setDistanceKm] = useState<number>(0);
  const [currentQuestion, setCurrentQuestion] = useState<CosmicQuestion | null>(null);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isFeedback, setIsFeedback] = useState<boolean>(false);

  const generateQuestion = (): CosmicQuestion => {
    const a = Math.floor(Math.random() * 9) + 2; // 2 to 10
    const b = Math.floor(Math.random() * 9) + 2;
    const correct = a * b;

    const fake1 = correct + (Math.random() > 0.5 ? a : -a || 2);
    const fake2 = correct + (Math.random() > 0.5 ? 4 : -4);
    const fake3 = correct + (Math.random() > 0.5 ? 10 : -10);

    const opts = Array.from(new Set([correct, fake1, fake2, fake3]))
      .filter(n => n > 0 && n !== correct)
      .slice(0, 2);
    opts.push(correct);
    opts.sort(() => 0.5 - Math.random());

    return { factorA: a, factorB: b, correct, options: opts };
  };

  const startGame = () => {
    sound.playPopSound(1.2);
    setScore(0);
    setCombo(0);
    setShields(3);
    setDistanceKm(0);
    setGameOver(false);
    setSelectedAnswer(null);
    setIsFeedback(false);
    setCurrentQuestion(generateQuestion());
    setIsPlaying(true);
  };

  const handleAnswer = (ans: number) => {
    if (!currentQuestion || isFeedback) return;
    setSelectedAnswer(ans);
    setIsFeedback(true);

    if (ans === currentQuestion.correct) {
      sound.playCorrectSound();
      const newCombo = combo + 1;
      const points = 100 + newCombo * 25;
      setScore(prev => prev + points);
      setCombo(newCombo);
      setDistanceKm(prev => prev + 150);

      // Speak if high combo
      if (newCombo % 3 === 0) {
        sound.speak(`¡Súper combo espacial de ${newCombo}!`);
      }

      setTimeout(() => {
        setIsFeedback(false);
        setSelectedAnswer(null);
        setCurrentQuestion(generateQuestion());
      }, 700);
    } else {
      sound.playIncorrectSound();
      setCombo(0);
      const newShields = shields - 1;
      setShields(newShields);

      if (newShields <= 0) {
        // Game Over
        setTimeout(() => {
          setIsPlaying(false);
          setGameOver(true);
          sound.playVictoryFanfare();
          const xp = Math.floor(score / 10) + 20;
          const gems = Math.floor(score / 200) + 1;
          confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
          onEarnReward(xp, 1, gems);
        }, 800);
      } else {
        setTimeout(() => {
          setIsFeedback(false);
          setSelectedAnswer(null);
          setCurrentQuestion(generateQuestion());
        }, 900);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Game Header / Arena */}
      <div className="bg-gradient-to-b from-slate-950 via-indigo-950 to-purple-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border-2 border-indigo-500/30 relative overflow-hidden min-h-[460px] flex flex-col justify-between">
        {/* Animated Background stars */}
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#818cf8_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        {/* Top HUD */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-indigo-800/60 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-pink-500/20 rounded-xl border border-pink-500/40 text-pink-400">
              <Rocket className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-indigo-300">Nave Apolo Cósmico</div>
              <div className="text-sm font-black text-amber-300">{distanceKm} km recorridos</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Combo */}
            <div className="flex items-center gap-1 bg-purple-900/60 border border-purple-500/50 px-3 py-1 rounded-xl text-xs font-black text-purple-200">
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>Combo: x{combo}</span>
            </div>

            {/* Score */}
            <div className="text-right">
              <div className="text-[10px] text-indigo-300 font-bold uppercase">Puntaje</div>
              <div className="text-xl font-black text-white">{score}</div>
            </div>

            {/* Shields / Lives */}
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((s) => (
                <Shield
                  key={s}
                  className={`w-5 h-5 ${
                    s <= shields ? 'text-cyan-400 fill-cyan-400 animate-pulse' : 'text-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Center Stage: Start Screen or Active Game or Game Over */}
        <div className="relative z-10 my-auto text-center py-6">
          {!isPlaying && !gameOver && (
            <div className="space-y-5 max-w-md mx-auto">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-pink-500 to-indigo-600 text-white flex items-center justify-center text-4xl mx-auto shadow-lg shadow-pink-500/30 animate-bounce">
                🚀
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  Carrera Cósmica de Multiplicación
                </h3>
                <p className="text-xs sm:text-sm text-indigo-200 mt-2">
                  Atrapa los orbes de energía con el producto correcto para propulsar tu cohete hacia galaxias lejanas.
                </p>
              </div>

              <button
                id="start-cosmic-game-btn"
                onClick={startGame}
                className="px-8 py-3.5 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white font-black text-base rounded-2xl shadow-lg hover:scale-105 transition-transform"
              >
                ¡Despegar Nave! 🚀
              </button>
            </div>
          )}

          {isPlaying && currentQuestion && (
            <div className="space-y-6">
              {/* Question Banner */}
              <div className="inline-block p-4 sm:p-6 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-2xl">
                <span className="text-xs font-bold text-pink-300 uppercase tracking-widest block mb-1">
                  Combustible Requerido
                </span>
                <div className="text-4xl sm:text-6xl font-black text-amber-300 tracking-tight">
                  {currentQuestion.factorA} × {currentQuestion.factorB} = ?
                </div>
              </div>

              {/* Options as Floating Cosmic Orbs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-xl mx-auto">
                {currentQuestion.options.map((opt) => {
                  let orbStyle = 'bg-indigo-900/70 hover:bg-indigo-800/90 border-indigo-400 text-white hover:scale-105';

                  if (isFeedback) {
                    if (opt === currentQuestion.correct) {
                      orbStyle = 'bg-emerald-500 border-emerald-300 text-white scale-110 shadow-lg shadow-emerald-500/50';
                    } else if (opt === selectedAnswer) {
                      orbStyle = 'bg-rose-600 border-rose-400 text-white';
                    } else {
                      orbStyle = 'bg-slate-900/50 border-slate-700 text-slate-500 opacity-40';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      onClick={() => handleAnswer(opt)}
                      disabled={isFeedback}
                      className={`p-4 sm:p-5 rounded-2xl border-2 font-black text-2xl sm:text-3xl transition-all shadow-md flex items-center justify-center gap-2 ${orbStyle}`}
                    >
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {gameOver && (
            <div className="space-y-4 max-w-md mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-amber-400 text-white flex items-center justify-center text-3xl mx-auto shadow-md">
                🏆
              </div>
              <h3 className="text-2xl font-black text-white">¡Gran Misión Espacial!</h3>
              <p className="text-xs text-indigo-200">
                Llegaste a {distanceKm} km con {score} puntos de energía estelar.
              </p>

              <div className="p-3 bg-white/10 rounded-2xl border border-white/20 text-xs font-bold text-amber-300">
                ✨ Has ganado +{Math.floor(score / 10) + 20} XP y gemas cósmicas.
              </div>

              <button
                onClick={startGame}
                className="px-6 py-3 bg-gradient-to-r from-pink-500 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white font-black text-sm rounded-2xl shadow-md flex items-center gap-2 mx-auto hover:scale-105 transition-transform"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Jugar Otra Partida Cósmica</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer tips */}
        <div className="relative z-10 text-center text-[11px] text-indigo-300/80 font-medium">
          🌟 Tip Neuro: Responde con agilidad para mantener el escudo cargado y multiplicar tus combos.
        </div>
      </div>
    </div>
  );
};
