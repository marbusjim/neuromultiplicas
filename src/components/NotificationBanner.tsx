import React, { useState, useEffect } from 'react';
import { Bell, Sparkles, X, CheckCircle2 } from 'lucide-react';
import { sound } from '../utils/audio';

interface NotificationBannerProps {
  onDismiss?: () => void;
}

export const NotificationBanner: React.FC<NotificationBannerProps> = ({ onDismiss }) => {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const result = await Notification.requestPermission();
        setPermission(result);
        if (result === 'granted') {
          sound.playVictoryFanfare();
          setToastMessage('🎉 ¡Notificaciones push activadas! Recibirás tu motivación diaria para las tablas.');
          // Fire a sample greeting notification
          new Notification('🦊 NeuroMultiplicas', {
            body: '¡Hola! Tus neuronas están listas para aprender las tablas con memoria visual y diversión.',
            icon: '⭐'
          });
        }
      } catch {
        // Handled
      }
    }
  };

  if (!isVisible || permission === 'granted') return null;

  return (
    <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white px-4 py-2.5 rounded-2xl shadow-md flex flex-wrap items-center justify-between gap-3 text-xs">
      <div className="flex items-center gap-2">
        <div className="p-1.5 bg-white/20 rounded-xl">
          <Bell className="w-4 h-4 text-amber-300 animate-bounce" />
        </div>
        <div>
          <span className="font-black">¡Mantén tu cerebro despierto! </span>
          <span className="text-purple-100 hidden sm:inline">
            Activa las notificaciones diarias para recibir tus 5 minutos de reto espacial y no perder tu racha.
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={requestPermission}
          className="px-3.5 py-1.5 bg-amber-400 hover:bg-amber-300 text-indigo-950 font-black rounded-xl shadow-xs transition-transform hover:scale-105"
        >
          Activar Recordatorio
        </button>

        <button
          onClick={() => setIsVisible(false)}
          className="p-1 text-white/80 hover:text-white rounded-lg"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {toastMessage && (
        <div className="w-full bg-emerald-500 text-white font-bold p-2 rounded-xl text-center mt-1 flex items-center justify-center gap-1">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
