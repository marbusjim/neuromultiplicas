export type GameTab = 
  | 'map' 
  | 'learn' 
  | 'visual-matrix' 
  | 'cosmic-game' 
  | 'pythagoras' 
  | 'rhythm-songs' 
  | 'complex-board'
  | 'daily-challenge' 
  | 'parent-dashboard' 
  | 'rewards';

export interface Mascot {
  id: string;
  name: string;
  title: string;
  avatar: string;
  color: string;
  catchphrase: string;
  personality: string;
}

export interface TableItem {
  number: number;
  title: string;
  color: string;
  bgGradient: string;
  accentColor: string;
  badgeName: string;
  neuroTrick: {
    title: string;
    description: string;
    visualHint: string;
  };
  songLyric: {
    verse: string;
    rhyme: string;
    bpm: number;
  };
  items: {
    multiplier: number;
    result: number;
    visualGroup: string; // emoji or visual item e.g. "🍎"
    visualDescription: string;
  }[];
}

export interface TableMastery {
  tableNumber: number;
  stars: number; // 0 to 3
  accuracy: number; // 0 to 100%
  completedAttempts: number;
  averageTimeSeconds: number;
  weakMultipliers: number[]; // e.g. [7, 8]
  lastPracticed?: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'mastery' | 'streak' | 'speed' | 'neuro';
  unlocked: boolean;
  unlockedAt?: string;
}

export interface Accessory {
  id: string;
  name: string;
  icon: string;
  type: 'hat' | 'cape' | 'glasses' | 'badge';
  costGems: number;
  unlocked: boolean;
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  minutesPracticed: number;
  exercisesSolved: number;
  correctAnswers: number;
  tablesTouched: number[];
}

export interface UserProgress {
  playerName: string;
  selectedMascotId: string;
  equippedAccessory?: string;
  xp: number;
  level: number;
  stars: number;
  gems: number;
  streakDays: number;
  lastActiveDate: string;
  mastery: Record<number, TableMastery>;
  badges: Badge[];
  accessories: Accessory[];
  dailyHistory: DailyActivity[];
  parentPin: string; // default "1234"
  parentSettings: {
    dailyGoalMinutes: number;
    notificationsEnabled: boolean;
    notificationTime: string;
    soundEnabled: boolean;
    speechEnabled: boolean;
    neuroAssistanceLevel: 'high' | 'medium' | 'independent';
  };
}
