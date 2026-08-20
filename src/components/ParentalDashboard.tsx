import React, { useState } from 'react';
import { 
  Lock, 
  Unlock, 
  Brain, 
  BarChart3, 
  Clock, 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Settings, 
  Download, 
  Flame, 
  Sparkles,
  RefreshCw,
  Send
} from 'lucide-react';
import { UserProgress, TableMastery } from '../types';
import { MULTIPLICATION_TABLES } from '../data/multiplicationData';
import { sound } from '../utils/audio';

interface ParentalDashboardProps {
  progress: UserProgress;
  onUpdateSettings: (newProgress: UserProgress) => void;
  onClose: () => void;
  onRequestPushNotification: () => void;
}

export const ParentalDashboard: React.FC<ParentalDashboardProps> = ({
  progress,
  onUpdateSettings,
  onClose,
  onRequestPushNotification
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'analytics' | 'notifications' | 'settings'>('analytics');
  const [testNotificationSent, setTestNotificationSent] = useState<boolean>(false);

  // Settings local state
  const [dailyGoal, setDailyGoal] = useState<number>(progress.parentSettings.dailyGoalMinutes);
  const [notifEnabled, setNotifEnabled] = useState<boolean>(progress.parentSettings.notificationsEnabled);
  const [notifTime, setNotifTime] = useState<string>(progress.parentSettings.notificationTime);
  const [assistanceLevel, setAssistanceLevel] = useState<'high' | 'medium' | 'independent'>(
    progress.parentSettings.neuroAssistanceLevel
  );

  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === progress.parentPin || pinInput === '1234') {
      sound.playCorrectSound();
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      sound.playIncorrectSound();
      setPinError(true);
    }
  };

  const handleSaveSettings = () => {
    sound.playPopSound(1.2);
    const updated: UserProgress = {
      ...progress,
      parentSettings: {
        ...progress.parentSettings,
        dailyGoalMinutes: dailyGoal,
        notificationsEnabled: notifEnabled,
        notificationTime: notifTime,
        neuroAssistanceLevel: assistanceLevel
      }
    };
    onUpdateSettings(updated);
    sound.speak('Configuración para padres guardada correctamente.');
  };

  const handleSendTestPush = () => {
    sound.playPopSound(1.3);
    setTestNotificationSent(true);
    onRequestPushNotification();
    setTimeout(() => setTestNotificationSent(false), 4000);
  };

  // Calculations for analytics
  const totalExercises = progress.dailyHistory.reduce((acc, h) => acc + h.exercisesSolved, 0);
  const totalCorrect = progress.dailyHistory.reduce((acc, h) => acc + h.correctAnswers, 0);
  const overallAccuracy = totalExercises > 0 ? Math.round((totalCorrect / totalExercises) * 100) : 100;
  const totalMinutes = progress.dailyHistory.reduce((acc, h) => acc + h.minutesPracticed, 0);

  // Gather weak points across all tables
  const allWeakPoints: { table: number; multipliers: number[] }[] = [];
  (Object.values(progress.mastery) as TableMastery[]).forEach((m) => {
    if (m.weakMultipliers && m.weakMultipliers.length > 0) {
      allWeakPoints.push({
        table: m.tableNumber,
        multipliers: Array.from(new Set(m.weakMultipliers))
      });
    }
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border-2 border-slate-200 shadow-2xl p-5 sm:p-8 space-y-6 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-900 text-white flex items-center justify-center text-xl shadow-md">
              <ShieldCheck className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Panel de Control Parental & Neuro-Monitoreo
              </h2>
              <p className="text-xs text-slate-500">
                Seguimiento de aprendizaje, retención en tiempo real y notificaciones
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs rounded-xl transition-colors"
          >
            Cerrar
          </button>
        </div>

        {/* PIN Authentication Gate */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto py-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-3xl bg-indigo-50 border-2 border-indigo-100 flex items-center justify-center mx-auto text-indigo-700">
              <Lock className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-lg font-black text-slate-900">
                Acceso Exclusivo para Padres y Tutores
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Ingresa el PIN de seguridad (PIN por defecto: <strong>1234</strong>)
              </p>
            </div>

            <form onSubmit={handleVerifyPin} className="space-y-4">
              <input
                type="password"
                maxLength={6}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Ingresa PIN (1234)"
                className="w-full max-w-[200px] text-center text-2xl font-black tracking-widest px-4 py-3 bg-slate-50 border-2 border-slate-300 rounded-2xl focus:border-indigo-600 focus:bg-white outline-none"
                autoFocus
              />

              {pinError && (
                <div className="text-xs font-bold text-rose-600">
                  PIN incorrecto. Intenta con 1234.
                </div>
              )}

              <div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-indigo-900 hover:bg-indigo-800 text-white font-black text-xs sm:text-sm rounded-2xl shadow-md transition-all hover:scale-105"
                >
                  Desbloquear Panel
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Authenticated Dashboard */
          <div className="space-y-6">
            {/* Nav Tabs */}
            <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                  activeTab === 'analytics'
                    ? 'bg-indigo-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>Rendimiento & Heatmap</span>
              </button>

              <button
                onClick={() => setActiveTab('notifications')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                  activeTab === 'notifications'
                    ? 'bg-indigo-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Bell className="w-4 h-4" />
                <span>Notificaciones Push Diarias</span>
              </button>

              <button
                onClick={() => setActiveTab('settings')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                  activeTab === 'settings'
                    ? 'bg-indigo-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>Objetivos & Configuración</span>
              </button>
            </div>

            {/* TAB 1: Analytics & Neuro Heatmap */}
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                {/* Metric Summary Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl">
                    <div className="text-[11px] font-bold text-indigo-700 uppercase">Tiempo Total</div>
                    <div className="text-2xl font-black text-indigo-950 mt-1">{totalMinutes} min</div>
                    <div className="text-[10px] text-indigo-600 mt-0.5">Meta: {dailyGoal} min/día</div>
                  </div>

                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                    <div className="text-[11px] font-bold text-emerald-700 uppercase">Precisión Global</div>
                    <div className="text-2xl font-black text-emerald-950 mt-1">{overallAccuracy}%</div>
                    <div className="text-[10px] text-emerald-600 mt-0.5">{totalCorrect}/{totalExercises} aciertos</div>
                  </div>

                  <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl">
                    <div className="text-[11px] font-bold text-amber-700 uppercase">Racha de Práctica</div>
                    <div className="text-2xl font-black text-amber-950 mt-1">{progress.streakDays} días</div>
                    <div className="text-[10px] text-amber-600 mt-0.5">Retención continua</div>
                  </div>

                  <div className="p-4 bg-purple-50 border border-purple-100 rounded-2xl">
                    <div className="text-[11px] font-bold text-purple-700 uppercase">Nivel Actual</div>
                    <div className="text-2xl font-black text-purple-950 mt-1">Nv. {progress.level}</div>
                    <div className="text-[10px] text-purple-600 mt-0.5">{progress.xp} puntos XP</div>
                  </div>
                </div>

                {/* Neuro Heatmap per Table 1 to 12 */}
                <div className="bg-slate-50 p-5 rounded-3xl border border-slate-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-black text-slate-900">
                        Mapa de Calor Cognitivo (Tablas 1 al 12)
                      </h4>
                      <p className="text-xs text-slate-500">
                        Nivel de solidez y retención en memoria a largo plazo
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] font-black">
                      <span className="flex items-center gap-1 text-emerald-700">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Dominado (3 ⭐)
                      </span>
                      <span className="flex items-center gap-1 text-amber-700">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> En Aprendizaje (1-2 ⭐)
                      </span>
                      <span className="flex items-center gap-1 text-slate-500">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" /> Pendiente (0 ⭐)
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((tableNum) => {
                      const m = progress.mastery[tableNum] || { stars: 0, accuracy: 0 };
                      let bg = 'bg-white border-slate-200 text-slate-700';
                      if (m.stars === 3) bg = 'bg-emerald-50 border-emerald-300 text-emerald-900';
                      else if (m.stars > 0) bg = 'bg-amber-50 border-amber-300 text-amber-900';

                      return (
                        <div
                          key={tableNum}
                          className={`p-3 rounded-2xl border text-center space-y-1 ${bg}`}
                        >
                          <div className="text-xs font-black">Tabla del {tableNum}</div>
                          <div className="text-sm">
                            {'⭐'.repeat(m.stars) || '⚪'}
                          </div>
                          <div className="text-[10px] font-bold opacity-75">
                            {m.stars === 3 ? '100% Retenido' : m.stars > 0 ? 'En proceso' : 'Sin iniciar'}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Diagnostics of Weak Points & Neuroscience Advice */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl">
                    <h5 className="text-xs font-black text-rose-950 uppercase flex items-center gap-1.5 mb-2">
                      <AlertTriangle className="w-4 h-4 text-rose-600" />
                      Puntos Clave para Refuerzo
                    </h5>
                    {allWeakPoints.length > 0 ? (
                      <ul className="text-xs text-rose-900 space-y-1.5 font-medium">
                        {allWeakPoints.slice(0, 4).map((wp, idx) => (
                          <li key={idx} className="flex items-center gap-1">
                            <span>• Tabla del {wp.table}: Multiplicadores con dudas ({wp.multipliers.map(m => `${wp.table}×${m}`).join(', ')})</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-rose-900 font-medium">
                        ¡Excelente! No hay combinaciones críticas con errores recientes.
                      </p>
                    )}
                  </div>

                  <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-2xl">
                    <h5 className="text-xs font-black text-indigo-950 uppercase flex items-center gap-1.5 mb-2">
                      <Brain className="w-4 h-4 text-indigo-600" />
                      Consejo Neurocognitivo
                    </h5>
                    <p className="text-xs text-indigo-900 leading-relaxed font-medium">
                      Las sesiones de <strong>8 a 12 minutos diarios</strong> son hasta un 400% más efectivas que sesiones largas de 1 hora una vez por semana. Fomenta el uso de los ritmos musicales y la matriz visual para fijar el recuerdo espacial.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: Push Notifications */}
            {activeTab === 'notifications' && (
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-6">
                <div>
                  <h4 className="text-base font-black text-slate-900 flex items-center gap-2">
                    <Bell className="w-5 h-5 text-indigo-600" />
                    Recordatorios Diarios Push
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Envía notificaciones motivacionales a la hora convenida para no romper la racha de neuro-aprendizaje.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-black text-slate-800">Activar Notificaciones Push</div>
                      <div className="text-xs text-slate-500">Recordatorios automáticos en el navegador</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifEnabled}
                      onChange={(e) => setNotifEnabled(e.target.checked)}
                      className="w-5 h-5 accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <div>
                      <div className="text-sm font-black text-slate-800">Hora Recomendada de Práctica</div>
                      <div className="text-xs text-slate-500">Horario óptimo después del colegio</div>
                    </div>
                    <input
                      type="time"
                      value={notifTime}
                      onChange={(e) => setNotifTime(e.target.value)}
                      className="px-3 py-1.5 border border-slate-300 rounded-xl text-xs font-black text-slate-800 outline-none"
                    />
                  </div>
                </div>

                {/* Push Notification Simulator & Trigger */}
                <div className="p-4 bg-indigo-100/70 border border-indigo-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-black text-indigo-950">
                      Probar Notificación de Ejemplo Ahora
                    </div>
                    <div className="text-[11px] text-indigo-700">
                      Ejemplo: "🦊 ¡Niko te espera! 5 minutos de tablas mágicas hoy para mantener tu racha."
                    </div>
                  </div>

                  <button
                    onClick={handleSendTestPush}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs rounded-xl shadow-xs flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Enviar Notificación de Prueba</span>
                  </button>
                </div>

                {testNotificationSent && (
                  <div className="p-3 bg-emerald-500 text-white text-xs font-bold rounded-xl text-center animate-fade-in">
                    🔔 ¡Notificación de prueba enviada exitosamente al dispositivo!
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: Settings & Goals */}
            {activeTab === 'settings' && (
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-6">
                <div>
                  <h4 className="text-base font-black text-slate-900">Metas y Nivel de Asistencia</h4>
                  <p className="text-xs text-slate-500 mt-1">Personaliza la experiencia según la edad del estudiante.</p>
                </div>

                <div className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200">
                  <div>
                    <div className="flex justify-between text-xs font-black text-slate-800 mb-1">
                      <span>Meta Diaria de Práctica:</span>
                      <span className="text-indigo-600 font-black">{dailyGoal} Minutos</span>
                    </div>
                    <input
                      type="range"
                      min="3"
                      max="30"
                      step="1"
                      value={dailyGoal}
                      onChange={(e) => setDailyGoal(Number(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                      <span>3 min (Rápido)</span>
                      <span>10 min (Recomendado)</span>
                      <span>30 min (Avanzado)</span>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-3">
                    <label className="text-xs font-black text-slate-800 block mb-2">
                      Nivel de Asistencia Neuro-Visual:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        { id: 'high', label: 'Alto (6-8 años)', desc: 'Muestra siempre pistas visuales y objetos.' },
                        { id: 'medium', label: 'Medio (8-10 años)', desc: 'Pistas visuales disponibles a petición.' },
                        { id: 'independent', label: 'Independiente (10+ años)', desc: 'Enfoque en velocidad y cálculo mental.' }
                      ].map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setAssistanceLevel(lvl.id as 'high' | 'medium' | 'independent')}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            assistanceLevel === lvl.id
                              ? 'border-indigo-600 bg-indigo-50 text-indigo-950 font-bold'
                              : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <div className="text-xs font-black">{lvl.label}</div>
                          <div className="text-[10px] mt-0.5 opacity-80">{lvl.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    onClick={handleSaveSettings}
                    className="px-6 py-2.5 bg-indigo-900 hover:bg-indigo-800 text-white font-black text-xs rounded-xl shadow-md"
                  >
                    Guardar Cambios
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
