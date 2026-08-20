import { UserProgress, TableMastery, DailyActivity } from '../types';
import { INITIAL_BADGES, ACCESSORIES } from '../data/multiplicationData';

const STORAGE_KEY = 'neuromultiplicas_user_data_v1';

export const getInitialProgress = (): UserProgress => {
  const today = new Date().toISOString().split('T')[0];
  const initialMastery: Record<number, TableMastery> = {};

  for (let i = 1; i <= 12; i++) {
    initialMastery[i] = {
      tableNumber: i,
      stars: i === 1 ? 1 : 0,
      accuracy: i === 1 ? 100 : 0,
      completedAttempts: 0,
      averageTimeSeconds: 0,
      weakMultipliers: []
    };
  }

  return {
    playerName: 'Pequeño Explorador',
    selectedMascotId: 'niko',
    equippedAccessory: 'hat_cap',
    xp: 150,
    level: 1,
    stars: 3,
    gems: 25,
    streakDays: 1,
    lastActiveDate: today,
    mastery: initialMastery,
    badges: INITIAL_BADGES,
    accessories: ACCESSORIES,
    dailyHistory: [
      {
        date: today,
        minutesPracticed: 3,
        exercisesSolved: 12,
        correctAnswers: 11,
        tablesTouched: [1, 2]
      }
    ],
    parentPin: '1234',
    parentSettings: {
      dailyGoalMinutes: 10,
      notificationsEnabled: true,
      notificationTime: '18:00',
      soundEnabled: true,
      speechEnabled: true,
      neuroAssistanceLevel: 'high'
    }
  };
};

export const loadUserProgress = (): UserProgress => {
  if (typeof window === 'undefined') return getInitialProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialProgress();
    const parsed = JSON.parse(raw);
    return { ...getInitialProgress(), ...parsed };
  } catch {
    return getInitialProgress();
  }
};

export const saveUserProgress = (progress: UserProgress): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Error saving progress to localStorage', err);
  }
};

// Check and update streak
export const updateStreakAndDailyActivity = (
  progress: UserProgress,
  timeSpentSeconds: number,
  exercisesCount: number,
  correctCount: number,
  tableNum: number
): UserProgress => {
  const today = new Date().toISOString().split('T')[0];
  const lastActive = progress.lastActiveDate;
  let newStreak = progress.streakDays;

  if (lastActive !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (lastActive === yesterdayStr) {
      newStreak += 1;
    } else {
      newStreak = 1;
    }
  }

  // Update or create today's record in dailyHistory
  const dailyHistory = [...progress.dailyHistory];
  const todayIndex = dailyHistory.findIndex(h => h.date === today);

  const minutesToAdd = Math.ceil(timeSpentSeconds / 60);

  if (todayIndex >= 0) {
    const existing = dailyHistory[todayIndex];
    const updatedTables = Array.from(new Set([...existing.tablesTouched, tableNum]));
    dailyHistory[todayIndex] = {
      ...existing,
      minutesPracticed: existing.minutesPracticed + minutesToAdd,
      exercisesSolved: existing.exercisesSolved + exercisesCount,
      correctAnswers: existing.correctAnswers + correctCount,
      tablesTouched: updatedTables
    };
  } else {
    dailyHistory.push({
      date: today,
      minutesPracticed: Math.max(1, minutesToAdd),
      exercisesSolved: exercisesCount,
      correctAnswers: correctCount,
      tablesTouched: [tableNum]
    });
  }

  // Check badges for streak
  const updatedBadges = progress.badges.map(badge => {
    if (badge.id === 'streak_3_days' && newStreak >= 3) {
      return { ...badge, unlocked: true, unlockedAt: today };
    }
    return badge;
  });

  return {
    ...progress,
    streakDays: newStreak,
    lastActiveDate: today,
    dailyHistory,
    badges: updatedBadges
  };
};

// Calculate Level and XP gain
export const addXPAndStars = (
  progress: UserProgress,
  xpEarned: number,
  starsEarned: number = 0,
  gemsEarned: number = 0
): { progress: UserProgress; leveledUp: boolean } => {
  const newXp = progress.xp + xpEarned;
  const newLevel = Math.floor(newXp / 100) + 1;
  const leveledUp = newLevel > progress.level;

  return {
    progress: {
      ...progress,
      xp: newXp,
      level: newLevel,
      stars: progress.stars + starsEarned,
      gems: progress.gems + gemsEarned
    },
    leveledUp
  };
};
